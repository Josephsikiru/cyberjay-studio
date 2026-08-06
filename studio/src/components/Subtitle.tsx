import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../brand/colors";

type Props = {
  text: string;
};

export const Subtitle: React.FC<Props> = ({ text }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        marginTop: 20,
        opacity,
        color: COLORS.gray,
        fontSize: 40,
        fontFamily: "Arial",
        letterSpacing: 1,
      }}
    >
      {text}
    </div>
  );
};