
import './App.css';
import LandingPage from './components/LandingPage';
import ProjectsPage from './components/ProjectPage';

function HomePage() {
 
  return (
    <div className="home-container">
        <LandingPage />  
        <ProjectsPage />
    </div>
  );
}

export default HomePage;