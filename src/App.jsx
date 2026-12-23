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
import SportsPage from "./BeyondPages/SportsPage";
import EntertainmentPage from "./BeyondPages/EntertainmentPage";
import MusicPage from "./BeyondPages/MusicPage";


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
          <Route path="/beyond/sports" element={<SportsPage />} />
          <Route path="/beyond/entertainment" element={<EntertainmentPage />} />
          <Route path="/beyond/music" element={<MusicPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/FunProjects/donut" element={<DonutBlog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;