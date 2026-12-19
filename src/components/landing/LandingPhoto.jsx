import React from "react";

// A full-bleed breath of the orchard between the numbers and the questions.
export default function LandingPhoto() {
  return (
    <figure className="relative">
      <img
        src="/landing/pomegranates.jpg"
        alt="Two ripe pomegranates hanging among glossy green leaves"
        loading="lazy"
        className="h-[260px] w-full object-cover sm:h-[380px] md:h-[440px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent"
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-6 px-5 text-center sm:bottom-8">
        <p className="font-heading text-[22px] italic leading-snug text-pomegranate-50 sm:text-[28px]">
          Every cycle, further good.
        </p>
      </figcaption>
    </figure>
  );
}