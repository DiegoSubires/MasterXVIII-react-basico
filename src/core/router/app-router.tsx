import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { switchRoutes } from "./routes";
import { LoginPage } from "@/pages/login";
import { ListPage } from "@/pages/list";
import { DetailPage } from "@/pages/detail";

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path={switchRoutes.root} element={<LoginPage />} />
        <Route path={switchRoutes.list} element={<ListPage />} />
        <Route path={switchRoutes.detail} element={<DetailPage />} />
        <Route path="*" element={<Navigate to={switchRoutes.root} />} />
      </Routes>
    </Router>
  );
};
