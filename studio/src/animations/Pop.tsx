import { interpolate, spring, useCurrentFrame } from "remotion";

export const usePop = () => {
  const frame = useCurrentFrame();

  return spring({
    frame,
    fps: 30,
    config: {
      damping: 12,
      stiffness: 120,
    },
  });
};