import React from "react";

// The real hormone-journey setup screen, shown as it appears in the app.
// Served straight from the app, like the pomegranate mark, so it appears at once.
const journeyScreen = "/pomi/tour/journey.png";

export default function JourneyMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={journeyScreen}
        alt="The Pomi hormone journey screen: the journeys you can track, with menstrual cycles, trying for a baby and mental wellbeing available and the rest marked coming soon."
        className="block w-full"
      />
    </div>
  );
}