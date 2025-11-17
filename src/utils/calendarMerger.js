/**
 * Calendar Merger
 * 
 * Combines events from both calendars into a single sorted list
 */

/**
 * Merge calendar events from both accounts
 * 
 * @param {Array} account1Events - Events from account 1
 * @param {Array} account2Events - Events from account 2
 * @returns {Array} Merged and sorted array of events
 */
export function mergeCalendars(account1Events, account2Events) {
  // Combine both arrays
  const allEvents = [...account1Events, ...account2Events];

  // Sort by start date/time
  const sortedEvents = allEvents.sort((a, b) => {
    const dateA = new Date(a.start);
    const dateB = new Date(b.start);
    return dateA - dateB;
  });

  return sortedEvents;
}

/**
 * Get color for an event based on account ID
 * 
 * @param {string} accountId - Account identifier ("account1" or "account2")
 * @returns {string} Color code for the event
 */
export function getEventColor(accountId) {
  if (accountId === "account1") {
    return "#3b82f6"; // Blue
  } else if (accountId === "account2") {
    return "#10b981"; // Green
  }
  return "#6b7280"; // Gray (fallback)
}

