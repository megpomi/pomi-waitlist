import React from "react";

// The real Today screen, shown as it appears in the app.
// Served straight from the app, like the pomegranate mark, so it appears at once.
const todayScreen = "/pomi/tour/today.png";

export default function TodayMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={todayScreen}
        alt="The Pomi Today screen: day of the cycle, phase, next period and fertile window, with the day's log and journal prompt."
        className="block w-full"
      />
    </div>
  );
}