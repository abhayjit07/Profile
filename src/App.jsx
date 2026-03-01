import React, { useEffect } from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";



import HomePage from "./home";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import FunProjects from "./pages/FunProjects";
import DonutBlog from "./FunProjects/DonutBlog/donut";


function App() {

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/funprojects" element={<FunProjects />} />
          <Route path="/FunProjects/donut" element={<DonutBlog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;