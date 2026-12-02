import React from "react";
import Navbar from "@/components/Navbar";
import GlobalCss from "@/components/GlobalCss";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <GlobalCss />
      <Navbar />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
