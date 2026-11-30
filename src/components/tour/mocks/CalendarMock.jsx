import React from "react";

// The real Calendar screen, shown as it appears in the app.
// Served straight from the app, like the pomegranate mark, so it appears at once.
const calendarScreen = "/pomi/tour/calendar.png";

export default function CalendarMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={calendarScreen}
        alt="The Pomi Calendar screen: November laid out by month, with period days marked, the fertile window shaded, the expected ovulation day ringed, and a link to log historical periods."
        className="block w-full"
      />
    </div>
  );
}