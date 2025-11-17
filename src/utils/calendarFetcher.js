import { format, subWeeks, addWeeks, startOfWeek, endOfWeek } from "date-fns";

/**
 * Calendar Data Fetcher
 * 
 * Fetches calendar events from Microsoft Graph API for a given account
 */

const GRAPH_API_ENDPOINT = "https://graph.microsoft.com/v1.0/me/calendar/events";

/**
 * Fetch calendar events for a specific account
 * 
 * @param {string} accessToken - The access token for the account
 * @param {Date} startDate - Start date for the date range
 * @param {Date} endDate - End date for the date range
 * @param {string} accountId - Identifier for the account (e.g., "account1" or "account2")
 * @returns {Promise<Array>} Array of calendar events with account identifier
 */
export async function fetchCalendarEvents(accessToken, startDate, endDate, accountId) {
  if (!accessToken) {
    throw new Error("Access token is required");
  }

  // Format dates for Microsoft Graph API (ISO 8601 format)
  const startDateStr = format(startDate, "yyyy-MM-dd'T'00:00:00");
  const endDateStr = format(endDate, "yyyy-MM-dd'T'23:59:59");

  // Build query parameters
  const params = new URLSearchParams({
    $select: "subject,start,end,location,isAllDay,bodyPreview,id",
    $orderby: "start/dateTime",
    $top: "100",
    $filter: `start/dateTime ge '${startDateStr}' and end/dateTime le '${endDateStr}'`,
  });

  const url = `${GRAPH_API_ENDPOINT}?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Failed to fetch calendar events: ${response.status} ${response.statusText}. ${errorData.error?.message || ""}`
      );
    }

    const data = await response.json();
    
    // Transform events to include account identifier and normalize dates
    const events = (data.value || []).map((event) => ({
      id: event.id,
      title: event.subject || "No Title",
      start: new Date(event.start.dateTime || event.start.date),
      end: new Date(event.end.dateTime || event.end.date),
      location: event.location?.displayName || "",
      isAllDay: event.isAllDay || false,
      bodyPreview: event.bodyPreview || "",
      accountId: accountId, // Tag with account identifier
    }));

    return events;
  } catch (error) {
    console.error(`Error fetching calendar events for ${accountId}:`, error);
    throw error;
  }
}

/**
 * Fetch calendar events for both accounts
 * 
 * @param {string} account1Token - Access token for account 1
 * @param {string} account2Token - Access token for account 2
 * @param {Date} startDate - Start date for the date range
 * @param {Date} endDate - End date for the date range
 * @returns {Promise<Object>} Object with events from both accounts
 */
export async function fetchBothCalendars(account1Token, account2Token, startDate, endDate) {
  const promises = [];

  if (account1Token) {
    promises.push(
      fetchCalendarEvents(account1Token, startDate, endDate, "account1")
        .catch((error) => {
          console.error("Error fetching Account 1 calendar:", error);
          return [];
        })
    );
  } else {
    promises.push(Promise.resolve([]));
  }

  if (account2Token) {
    promises.push(
      fetchCalendarEvents(account2Token, startDate, endDate, "account2")
        .catch((error) => {
          console.error("Error fetching Account 2 calendar:", error);
          return [];
        })
    );
  } else {
    promises.push(Promise.resolve([]));
  }

  const [account1Events, account2Events] = await Promise.all(promises);

  return {
    account1Events,
    account2Events,
  };
}

/**
 * Get default date range (current week ± 2 weeks)
 */
export function getDefaultDateRange() {
  const today = new Date();
  const startDate = subWeeks(startOfWeek(today, { weekStartsOn: 1 }), 2);
  const endDate = addWeeks(endOfWeek(today, { weekStartsOn: 1 }), 2);
  
  return { startDate, endDate };
}

