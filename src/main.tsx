import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Handle GitHub Pages 404 redirect
(function() {
  const queryParams = new URLSearchParams(window.location.search);
  const redirectPath = queryParams.get('p');
  if (redirectPath) {
    // Get the base path (e.g., /portfolio/)
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    const basePath = '/' + (pathSegments[0] || '') + '/';
    const newPath = basePath + redirectPath.replace(/~and~/g, '&');
    window.history.replaceState(null, '', newPath + window.location.hash);
  }
})();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
