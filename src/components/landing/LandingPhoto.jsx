import React from "react";

// A full-bleed breath of the orchard between the numbers and the questions.
export default function LandingPhoto() {
  return (
    <img
      src="/landing/pomegranates.png"
      alt="Two ripe pomegranates hanging among glossy green leaves"
      loading="lazy"
      className="h-[240px] w-full object-cover sm:h-[380px] md:h-[440px]"
    />
  );
}