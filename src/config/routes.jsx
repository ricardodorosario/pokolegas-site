import React from "react";
import { HashRouter, Route, Routes as RouterRoutes } from "react-router-dom";
import App from "../app/App";
import Unsubscribe from "../app/Unsubscribe";

export default function Routes() {
  return (
    <HashRouter>
      <RouterRoutes>
        <Route path='/' element={<App />} />
        <Route path='/descadastrar' element={<Unsubscribe />} />
      </RouterRoutes>
    </HashRouter>
  );
}
