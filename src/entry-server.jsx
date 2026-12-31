import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import CaseStudyPage from "./case-studies/CaseStudyPage.jsx";

export { caseStudies } from "./case-studies/data.js";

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
