import { AbsoluteFill } from "remotion";
import { COLORS } from "./brand/colors";
import { Grid } from "./components/Grid";
import { Title } from "./components/Title";
import { Subtitle } from "./components/Subtitle";

export const CyberJayIntro = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Grid />
      <div
        style={{
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Title text="CyberJay" />
        <Subtitle text="Cybersecurity Explained Simply" />
      </div>
    </AbsoluteFill>
  );
};
