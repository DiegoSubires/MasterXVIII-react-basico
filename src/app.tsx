import React from "react";
import { AppRouter } from "@/core/router/app-router";
import { OrgProvider } from "@/core/org-context";

export const App = () => {
  return (
    <OrgProvider>
      <AppRouter />
    </OrgProvider>
  );
};
