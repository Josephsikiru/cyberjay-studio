import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";

export const Background = () => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg,
          ${COLORS.background} 0%,
          #111827 100%)`,
      }}
    />
  );
};