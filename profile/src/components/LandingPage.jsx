import '../styles/LandingPage.css';
import { ChevronDown, Menu, Code } from 'lucide-react';

export default function PortfolioHero() {
    const scrollToNext = () => {
        const nextSection = document.getElementById('next-section');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="portfolio-hero">
            {/* Animated background elements */}
            <div className="background-blobs">
                <div className="blob purple delay-0"></div>
                <div className="blob blue delay-2000"></div>
                <div className="blob pink delay-4000"></div>
            </div>

            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-content">
                    <div className="nav-links">
                        <a href="#projects">Projects</a>
                        <a href="#skills">Skills</a>
                        <a href="#contact">Contact</a>
                    </div>

                    <div className="menu-icon">
                        <Menu size={24} />
                    </div>
                </div>
            </nav>

            {/* Hero Content */}
            <div className="hero-content">
                <h1 className="hero-title">ABHAYJIT SINGH GULATI</h1>
                <p className="hero-subtitle">Enthusiastic Coder</p>

                <div className="hero-dots">
                    <div className="dot purple"></div>
                    <div className="dot pink delay-100"></div>
                    <div className="dot blue delay-200"></div>
                </div>

                <div className="hero-buttons">
                    <button className="btn-primary">View My Work</button>
                    {/* Scroll down arrow */}
                    <div className="scroll-indicator">
                        <button onClick={scrollToNext} className="scroll-btn">
                            <div className="icon-bounce">
                                <ChevronDown size={14} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
