import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Education from "./pages/Education";
import Experience from "./pages/Experience/Experience";
import ProblemSolving from "./pages/ProblemSolving/ProblemSolving";
import Contact from "./pages/Contact/Contact";
import Resume from "./pages/Resume/Resume";
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/education" element={<Education />} />

        <Route path="/experience" element={<Experience />} />

        <Route path="/problemsolving" element={<ProblemSolving />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/resume" element={<Resume />} />

        <Route
          path="/projects/banking-pipeline"
          element={<ProjectDetails />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;