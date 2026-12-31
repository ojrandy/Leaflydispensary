"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

/** A scrolling line of notices. It stops on hover, with the button, or for reduced motion. */
export function NoticeBar({ notices }: { notices: string[] }) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex items-center bg-accent text-accent-foreground">
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none"
          style={playing ? undefined : { animationPlayState: "paused" }}
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={`flex shrink-0 gap-12 py-1.5 pr-12 text-xs font-semibold whitespace-nowrap motion-reduce:w-full motion-reduce:flex-col motion-reduce:gap-1 motion-reduce:px-4 motion-reduce:whitespace-normal ${copy ? "motion-reduce:hidden" : ""}`}
            >
              {notices.map((notice) => (
                <li key={notice}>{notice}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? "Pause notices" : "Play notices"}
        className="grid size-8 shrink-0 place-items-center motion-reduce:hidden"
      >
        {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
      </button>
    </div>
  );
}
