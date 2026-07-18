import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import App from "./App";

import ChatProvider from "./providers/ChatProvider";
import "highlight.js/styles/github-dark.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ChatProvider>
      <App />
    </ChatProvider>
  </React.StrictMode>
);