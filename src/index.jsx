import React from "react";
import { createRoot } from "react-dom/client";
import "./style/app.css";
import Routes from "./config/routes";
import { Provider } from "react-redux";
import { applyMiddleware, legacy_createStore as createStore } from "redux";
import reducer from "./config/reducer";
import { thunk } from "redux-thunk";

const store = applyMiddleware(thunk)(createStore)(reducer);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Routes />
  </Provider>
);
