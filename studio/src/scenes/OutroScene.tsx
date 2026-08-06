import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";
import { Title } from "../components/Title";
import { Subtitle } from "../components/Subtitle";

export const OutroScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <Title text="Follow CyberJay" size={90} />

      <Subtitle text="Cybersecurity Explained Simply" />

      <div
        style={{
          marginTop: 50,
          color: COLORS.primary,
          fontSize: 34,
          fontFamily: "Arial",
          fontWeight: "bold",
        }}
      >
        New cybersecurity tips every week
      </div>
    </AbsoluteFill>
  );
};