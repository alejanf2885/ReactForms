import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import Router from "./Router";
import MenuRutas from "./components/menu";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <MenuRutas />
    <hr />
    <Router />
    <hr />
    <h2>Pie de pagina</h2>
  </React.StrictMode>
);

reportWebVitals();
