import { interpolate, useCurrentFrame } from "remotion";

export const useSlideUp = () => {
  const frame = useCurrentFrame();

  return interpolate(
    frame,
    [0, 25],
    [80, 0],
    {
      extrapolateRight: "clamp",
    }
  );
};