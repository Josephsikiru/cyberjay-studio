import { spring, useCurrentFrame } from "remotion";
import { COLORS } from "../brand/colors";

type Props = {
  text: string;
  size?: number;
};

export const Title: React.FC<Props> = ({
  text,
  size = 140,
}) => {
  const frame = useCurrentFrame();

  const scale = spring({
    fps: 30,
    frame,
    config: {
      damping: 12,
      stiffness: 120,
    },
  });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        color: COLORS.primary,
        fontSize: size,
        fontWeight: 900,
        fontFamily: "Arial",
        textAlign: "center",
        maxWidth: 900,
        lineHeight: 1.1,
        textShadow:
          "0 0 10px rgba(56,189,248,.5), 0 0 30px rgba(56,189,248,.3)",
      }}
    >
      {text}
    </div>
  );
};