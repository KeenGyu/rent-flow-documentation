import { useRef } from "react";
import { VIDEOS } from "./videos";

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A walkthrough from public/videos, with buttons that jump to each part. */
export default function Video({ id }) {
  const { title, length, tall, parts } = VIDEOS[id];
  const player = useRef(null);
  const jump = (seconds) => {
    player.current.currentTime = seconds;
    player.current.play();
    player.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <section className={`video${tall ? " tall" : ""}`} aria-label={title}>
      {/* No sound: the steps are written on the picture */}
      <video ref={player} controls playsInline preload="none" poster={`/videos/${id}.webp`}
        width={tall ? 1080 : 1920} height={tall ? 1920 : 1080} aria-label={title}>
        <source src={`/videos/${id}.mp4`} type="video/mp4" />
        Your browser cannot play this video. <a href={`/videos/${id}.mp4`}>Download it</a> instead.
      </video>
      <div>
        <h2>{title}</h2>
        <p>{clock(length)} minutes, no sound. The steps are written on the screen, and all names and amounts are samples.</p>
        <ul>
          {parts.map(([at, label]) => (
            <li key={label}><button type="button" onClick={() => jump(at)}><span>{clock(at)}</span>{label}</button></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
