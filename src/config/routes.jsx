import React from "react";
import { HashRouter, Route, Routes as RouterRoutes } from "react-router-dom";
import App from "../app/App";

export default function Routes() {
  return (
    <HashRouter>
      <RouterRoutes>
        <Route path='/' element={<App />} />
      </RouterRoutes>
    </HashRouter>
  );
}
