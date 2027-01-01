import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import AboutPage from "./about/AboutPage.jsx";
import CaseStudyPage from "./case-studies/CaseStudyPage.jsx";

export { about } from "./about/data.js";
export { caseStudies } from "./case-studies/data.js";
export { profile, socialLinks } from "./data/content.js";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

export function renderCaseStudy(study) {
  return renderToStaticMarkup(<CaseStudyPage study={study} />);
}

export function renderAbout() {
  return renderToStaticMarkup(<AboutPage />);
}
