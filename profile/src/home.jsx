
import './App.css';
import LandingPage from './components/LandingPage';
import ProjectsPage from './components/ProjectPage';
import ExperiencePage from './components/ExperiencePage';

function HomePage() {
 
  return (
    <div className="home-container">
        <LandingPage />  
        <ProjectsPage />
        <ExperiencePage />
    </div>
  );
}

export default HomePage;