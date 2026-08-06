import { interpolate, useCurrentFrame } from "remotion";

export const useFadeIn = (
  start = 0,
  duration = 20
) => {
  const frame = useCurrentFrame();

  return interpolate(
    frame,
    [start, start + duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
};