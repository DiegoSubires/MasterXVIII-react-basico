import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";
import "@/core/styles/main.scss";

const container = document.getElementById("root");

if (!container) {
  throw new Error("No se ha encontrado el elemento root");
}

const root = createRoot(container);

root.render(<App />);
