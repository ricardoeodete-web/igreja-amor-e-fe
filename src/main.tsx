import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { Theme } from "@astryxdesign/core/theme";
import { amorEFeTheme } from "./themes/amor-e-fe";
import "./themes/amor-e-fe.css";
import "./index.css";
import App from "./App.tsx";

document.documentElement.classList.add("js");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme theme={amorEFeTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
);
