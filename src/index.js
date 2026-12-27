import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import "./Tab.css";
import "./responsive.css";
import "./home.css";

AOS.init({
  duration: 900,
});
const spaRedirect = sessionStorage.getItem('spa-redirect');
if (spaRedirect) { sessionStorage.removeItem('spa-redirect'); window.history.replaceState(null, '', spaRedirect); }
ReactDOM.render(
  <>
    <App />
  </>,
  document.querySelector("#root")
);
