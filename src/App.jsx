import React, { useEffect } from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";



import HomePage from "./home";
import FunProjects from "./pages/FunProjects";
import DonutBlog from "./FunProjects/DonutBlog/donut";
import ExperiencePage from "./pages/ExperiencePage";
import EducationPage from "./pages/Education";
import ContactPage from "./pages/ContactPage";


function App() {

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ExperiencePage />} />
          <Route path="/funprojects" element={<FunProjects />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/FunProjects/donut" element={<DonutBlog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;