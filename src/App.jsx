import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";



import LandingPage from "./pages/LandingPage";
import FunProjects from "./pages/FunProjects";
import DonutBlog from "./FunProjects/DonutBlog/donut";
import ExperiencePage from "./pages/ExperiencePage";
import EducationPage from "./pages/Education";
import ContactPage from "./pages/ContactPage";
import BeyondPage from "./pages/BeyondPage";


function App() {

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projects" element={<ExperiencePage />} />
          <Route path="/funprojects" element={<FunProjects />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/beyond" element={<BeyondPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/FunProjects/donut" element={<DonutBlog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;