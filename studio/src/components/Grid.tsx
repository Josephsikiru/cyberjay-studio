import { AbsoluteFill } from "remotion";

export const Grid = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `
          linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
      from={-9}
    />
  );
};
