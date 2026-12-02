import React from "react";
import GlobalStyles from "@mui/material/GlobalStyles";

// Same rules as the old styles/app.css, but injected through MUI (emotion)
// so they always load together with the rest of the MUI styles on Netlify.
export default function GlobalCss() {
  return (
    <GlobalStyles
      styles={{
        ".paddingall": { padding: "10px" },
        ".pricetitle": { fontWeight: 600 },
        ".pricesubtitle": { fontSize: "16px" },
        ".iconstyle": {
          marginTop: "20px",
          marginLeft: "20px",
          color: "aliceblue",
        },
        ".iconstyleblack": { marginTop: "20px", marginLeft: "20px" },
        ".gradient": {
          background: "rgb(40, 34, 70)",
          backgroundImage:
            "linear-gradient(158deg, rgb(40, 34, 70) 0%, rgb(30, 47, 141) 100%)",
        },
        ".gradientlight": {
          background: "rgb(53, 138, 148)",
          backgroundImage:
            "linear-gradient(158deg, rgb(53, 138, 148) 0%, rgb(91, 180, 96) 100%)",
        },
        ".bgcolor": {
          minHeight: "100vh",
          background: "#eceff1",
          backgroundImage:
            "linear-gradient(158deg, rgb(244, 244, 244) 0%, rgb(233, 237, 254) 100%)",
        },
      }}
    />
  );
}
