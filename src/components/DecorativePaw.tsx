import bluePaw from "../assets/transparent_paw_prints/paw_blue_transparent.png";
import lavenderPaw from "../assets/transparent_paw_prints/paw_lavender_transparent.png";
import pinkPaw from "../assets/transparent_paw_prints/paw_pink_transparent.png";
import type { CSSProperties } from "react";

const pawAssets = {
  blue: bluePaw,
  lavender: lavenderPaw,
  pink: pinkPaw,
};

type DecorativePawProps = {
  className?: string;
  opacity?: number;
  rotation?: number;
  size?: number;
  variant?: keyof typeof pawAssets;
};

export function DecorativePaw({
  className = "",
  opacity = 0.22,
  rotation = 0,
  size = 180,
  variant = "lavender",
}: DecorativePawProps) {
  return (
    <img
      aria-hidden="true"
      className={`decorative-paw ${className}`}
      src={pawAssets[variant]}
      style={{
        "--paw-opacity": opacity,
        "--paw-rotation": `${rotation}deg`,
        "--paw-size": `${size}px`,
      } as CSSProperties}
      alt=""
      draggable={false}
    />
  );
}
