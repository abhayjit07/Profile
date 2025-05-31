import React from 'react';
import '../styles/ExperiencePage.css';
import samsotechLogo from '../assets/samsotech.png';
import paypalLogo from '../assets/paypal.png';
import insyncaiLogo from '../assets/react.svg';

const experiences = [
  {
    company: 'Samsotech',
    role: 'Frontend Developer',
    period: 'September 2024 – December 2024',
    logo: samsotechLogo,
    description: [
      'Developing an Omnichannel Ordering System, enabling hotel guests to order items to rooms from multiple outlets.',
      'Partnering with Samsotech International to build and deliver the product for their UAE-based operations.',
      'Building the front end using React and the back end with C#.'
    ],
    tech: ['React', 'Git',]
  },
  {
    company: 'PayPal',
    role: 'Software Engineering Intern',
    period: 'May 2024 – July 2024',
    logo: paypalLogo,
    description: [
      'Developed a chatbot to help employees identify similar issues, leading to a 30% decrease in issue resolution time.',
      'Improved the chatbot’s performance by integrating context-aware capabilities of PayPal’s internal Large Language Model, reducing hallucinations and delivering more accurate solutions.',
      'Worked as a full-stack developer, building the UI using React and implementing REST-based APIs using Java.'
    ],
    tech: ['React', 'Python', 'Java', 'GenAI']
  },
  {
    company: 'InSyncAI',
    role: 'Intern',
    period: 'June 2023 – Feb 2023',
    logo: insyncaiLogo,
    description: [
      'Fine-tuned transformer models on domain-specific datasets for semantic similarity and question answering.',
      'Evaluated BERT and RoBERTa performance for retrieval-based QA pipelines.',
      'Implemented sentence-level embeddings using SentenceTransformers and integrated with Flask backend.'
    ],
    tech: ['Python', 'HuggingFace Transformers', 'Flask', 'BERT', 'FAISS']
  }
];

function ExperiencePage() {
  return (
    <div className="experience-page">
      <div className="experience-header">
        <h1>Experience</h1>
        <p>Where I’ve applied my skills to real-world challenges</p>
      </div>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-icon">
              <img src={exp.logo} alt={`${exp.company} logo`} />
            </div>
            <div className="timeline-content">
              <h2>{exp.role}</h2>
              <h3>{exp.company}</h3>
              <span className="period">{exp.period}</span>
              <ul className="exp-description">
                {exp.description.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
              <div className="tech-stack">
                {exp.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExperiencePage;
