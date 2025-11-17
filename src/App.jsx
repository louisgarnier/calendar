import React, { useState } from "react";
import AuthPanel from "./components/AuthPanel";
import CalendarView from "./components/CalendarView";

function App() {
  const [authChanged, setAuthChanged] = useState(0);

  const handleAuthChange = () => {
    // Trigger re-render of calendar when auth status changes
    setAuthChanged((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dual Outlook Calendar Viewer
          </h1>
          <p className="text-gray-600 mt-2">
            View and compare calendars from two separate Outlook accounts
          </p>
        </header>

        <AuthPanel onAuthChange={handleAuthChange} />

        <CalendarView key={authChanged} />
      </div>
    </div>
  );
}

export default App;

