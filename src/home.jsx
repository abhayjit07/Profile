
import './App.css';
import LandingPage from './components/LandingPage';
import ProjectsPage from './components/ProjectPage';
import ExperiencePage from './components/ExperiencePage';
import ContactPage from './components/ContactPage';

function HomePage() {
 
  return (
    <div className="home-container">
        <LandingPage />  
        <ProjectsPage />
        <ExperiencePage />
        <ContactPage />
    </div>
  );
}

export default HomePage;