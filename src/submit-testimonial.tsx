import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SubmitTestimonialPage } from "./pages/SubmitTestimonialPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SubmitTestimonialPage />
  </StrictMode>,
);
