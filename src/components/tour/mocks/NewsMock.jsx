import React from "react";

// The real In the News screen, shown as it appears in the app: the top of the
// digest, then a further story below it, read as one continuous page.
// Served straight from the app, like the pomegranate mark, so they appear at once.
const newsTop = "/pomi/tour/news-top.png";
const newsStory = "/pomi/tour/news-story.png";

export default function NewsMock() {
  return (
    <div className="-m-4 overflow-hidden sm:-m-5">
      <img
        src={newsTop}
        alt="The Pomi In the News screen: the digest's introduction, then stories from ovarian and cervical cancer research, each labelled with its cause and linking out to its source."
        className="block w-full"
      />
      <img
        src={newsStory}
        alt="A further story in the Pomi digest, on endometriosis research, linking out to its source."
        className="block w-full"
      />
    </div>
  );
}