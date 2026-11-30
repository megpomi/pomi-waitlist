import React from "react";

// The real causes screen, shown as it appears in the app.
// Served straight from the app, like the pomegranate mark, so it appears at once.
const causesScreen = "/pomi/tour/causes.png";

export default function CausesMock() {
  return (
    // Fills the frame edge to edge, the way the donations panel does.
    <div className="-m-4 sm:-m-5">
      <img
        src={causesScreen}
        alt="The Pomi causes screen: seven causes to choose from, including period poverty aid, fertility research, gynaecological cancer research, endometriosis research, PMOS research, trans aid and support for survivors of violence."
        className="block w-full"
      />
    </div>
  );
}