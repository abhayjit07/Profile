import React from 'react';
import '../styles/ExperiencePage.css';
import samsotechLogo from '../assets/react.svg';
import paypalLogo from '../assets/react.svg';
import insyncaiLogo from '../assets/react.svg';

const experiences = [
  {
    company: 'Samsotech',
    role: 'AI Research Intern',
    period: 'May 2024 – July 2024',
    logo: samsotechLogo,
    description: [
      'Developed a deep learning model for facial recognition and document verification using CNNs and OpenCV.',
      'Worked on automating passport scanning and identity validation using OCR and custom vision pipelines.',
      'Enhanced accuracy of identity matching by integrating heuristic filters and data preprocessing techniques.'
    ],
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Tesseract OCR']
  },
  {
    company: 'PayPal',
    role: 'Software Engineering Intern – ML Platform',
    period: 'July 2023 – Sept 2023',
    logo: paypalLogo,
    description: [
      'Built data ingestion pipelines for large-scale ML experiments across fraud detection systems.',
      'Contributed to model deployment workflows on PayPal’s internal MLOps infrastructure.',
      'Improved model training performance by optimizing feature transformation modules.'
    ],
    tech: ['Scala', 'Apache Spark', 'Kubernetes', 'MLflow']
  },
  {
    company: 'InSyncAI',
    role: 'NLP Research Intern',
    period: 'Dec 2022 – Feb 2023',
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
