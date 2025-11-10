import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
// import { store } from './Components/Redux/Store'
import Context from "./Components/Context.jsx";
import { store } from './Components/Reduxx/store.js'

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Context>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Context>
  </Provider>
);
