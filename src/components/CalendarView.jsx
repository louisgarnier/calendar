import React, { useState, useMemo } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { getAccount1Token, getAccount2Token } from "../utils/authManager";
import { fetchBothCalendars, getDefaultDateRange } from "../utils/calendarFetcher";
import { mergeCalendars, getEventColor } from "../utils/calendarMerger";
import { format, addWeeks, subWeeks, startOfWeek, endOfWeek } from "date-fns";

const localizer = momentLocalizer(moment);

export default function CalendarView() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState("week");

  // Calculate date range based on current view
  const dateRange = useMemo(() => {
    if (view === "month") {
      const start = startOfWeek(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1), {
        weekStartsOn: 1,
      });
      const end = endOfWeek(
        new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0),
        { weekStartsOn: 1 }
      );
      return { startDate: start, endDate: end };
    } else {
      // For week and day views, use current week ± 2 weeks
      return getDefaultDateRange();
    }
  }, [currentDate, view]);

  const loadCalendarEvents = async () => {
    setLoading(true);
    setError(null);

    try {
      const account1Token = await getAccount1Token();
      const account2Token = await getAccount2Token();

      if (!account1Token && !account2Token) {
        setError("Please sign in to at least one account");
        setLoading(false);
        return;
      }

      const { account1Events, account2Events } = await fetchBothCalendars(
        account1Token,
        account2Token,
        dateRange.startDate,
        dateRange.endDate
      );

      const mergedEvents = mergeCalendars(account1Events, account2Events);
      setEvents(mergedEvents);
    } catch (err) {
      setError(err.message || "Failed to load calendar events");
      console.error("Error loading calendar:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load events when component mounts or when date range changes
  React.useEffect(() => {
    loadCalendarEvents();
  }, [dateRange.startDate, dateRange.endDate]);

  // Event style getter for color coding
  const eventStyleGetter = (event) => {
    const backgroundColor = getEventColor(event.accountId);
    const style = {
      backgroundColor: backgroundColor,
      borderRadius: "5px",
      opacity: 0.8,
      color: "white",
      border: "0px",
      display: "block",
    };
    return {
      style: style,
    };
  };

  const handleNavigate = (newDate) => {
    setCurrentDate(newDate);
  };

  const handleViewChange = (newView) => {
    setView(newView);
  };

  const navigateToPrevious = () => {
    if (view === "month") {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    } else if (view === "week") {
      setCurrentDate(subWeeks(currentDate, 1));
    } else {
      setCurrentDate(subWeeks(currentDate, 1));
    }
  };

  const navigateToNext = () => {
    if (view === "month") {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    } else if (view === "week") {
      setCurrentDate(addWeeks(currentDate, 1));
    } else {
      setCurrentDate(addWeeks(currentDate, 1));
    }
  };

  const navigateToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl font-semibold">Calendar View</h2>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={navigateToPrevious}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            ← Previous
          </button>
          <button
            onClick={navigateToToday}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Today
          </button>
          <button
            onClick={navigateToNext}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => handleViewChange("month")}
          className={`px-4 py-2 rounded transition ${
            view === "month"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Month
        </button>
        <button
          onClick={() => handleViewChange("week")}
          className={`px-4 py-2 rounded transition ${
            view === "week"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Week
        </button>
        <button
          onClick={() => handleViewChange("day")}
          className={`px-4 py-2 rounded transition ${
            view === "day"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Day
        </button>
        <button
          onClick={loadCalendarEvents}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition disabled:opacity-50 ml-auto"
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {loading && events.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading calendar events...</p>
        </div>
      ) : (
        <div style={{ height: "600px" }}>
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: "100%" }}
            view={view}
            onView={handleViewChange}
            date={currentDate}
            onNavigate={handleNavigate}
            eventPropGetter={eventStyleGetter}
            defaultView="week"
            views={["month", "week", "day"]}
          />
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex gap-4 items-center text-sm">
        <span className="font-semibold">Legend:</span>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Account 1</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Account 2</span>
        </div>
      </div>
    </div>
  );
}

