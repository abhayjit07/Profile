
import '../styles/LandingPage.css'; 
import { ChevronDown, Menu } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

export default function LandingPage() {
    const scrollToNextSection = () => {
        const nextSection = document.querySelector('#projects, .projects-section, [data-section="projects"]') || 
                           document.querySelector('section:nth-of-type(2)') ||
                           document.querySelector('.projects-carousel-page');
        
        if (nextSection) {
            nextSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            // Fallback: scroll down by viewport height
            window.scrollBy({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        }
    };

    const downloadResume = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf'; // Place your resume.pdf in the public folder
        link.download = 'Abhayjit_Singh_Gulati_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Option 2: If you want to open resume in new tab instead
        // window.open('/resume.pdf', '_blank');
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
                        <a href="#skills">Experience</a>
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
                
                <TypeAnimation
                    sequence={[
                        'Code Whisperer', 2000,
                        'ML Enthusiast', 2000,
                        'Open Source Contributor', 2000,
                    ]}
                    wrapper="p"
                    className="hero-subtitle"
                    speed={20}
                    repeat={Infinity}
                    cursor={false}
                />

                <div className="hero-dots">
                    <div className="dot purple"></div>
                    <div className="dot pink delay-100"></div>
                    <div className="dot blue delay-200"></div>
                </div>

                <div className="hero-buttons">
                    <button className="btn-primary" onClick={downloadResume}>
                        Download Resume
                    </button>
                    {/* Scroll down arrow */}
                    <div className="scroll-indicator">
                        <button className="scroll-btn" onClick={scrollToNextSection}>
                            <div className="icon-bounce">
                                <ChevronDown size={14} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                /* Hide any remaining cursor elements */
                .hero-subtitle .react-type-animation-cursor {
                    display: none !important;
                }
                
                .hero-subtitle::after {
                    display: none !important;
                }
                
                /* Prevent layout shift when text disappears */
                .hero-subtitle {
                    position: relative;
                    min-height: 1.5em; /* Reserve space for text */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                /* Alternative approach - use invisible placeholder */
                .hero-subtitle::before {
                    content: "Open Source Contributor"; /* Longest text as placeholder */
                    visibility: hidden;
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 100%;
                    pointer-events: none;
                    z-index: -1;
                }
            `}</style>
        </div>
    );
}