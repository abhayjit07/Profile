import '../styles/ProjectsPage.css';

const projects = [
  {
    title: 'Drug Interaction Detection',
    description: 'This project focuses on the prediction of Drug-Drug Interactions and recommends safer alternative drug combinations. It addresses the need for automated DDI detection due to the complexity and sheer volume of biomedical data and proposes a solution integrating transformer-based and traditional ML models with ensemble learning.',
    tags: ['BioBERT', 'NLP', 'Biomedical'],
    link: 'https://github.com/abhayjit07/Drug-Drug-Interaction-and-Alternate-Recommendation-System'
  },
  {
    title: 'Folder-Management-Autonomous-Builders-Hack',
    description: 'CNN-based deep learning model to detect pneumonia from chest X-rays with high accuracy.',
    tags: ['CNN', 'PyTorch', 'Medical Imaging'],
    link: 'https://github.com/abhayjit07/Folder-Management-Autonomous-Builders-Hack'
  },
  {
    title: 'Patient Dashboard',
    description: 'A React-based dashboard with alerts, appointments, and medication management features.',
    tags: ['React', 'Firestore', 'Flask'],
    link: 'https://github.com/yourusername/patient-dashboard'
  },
  {
    title: 'Alternative Drug Recommender',
    description: 'Used ChemBERTa embeddings to suggest semantically similar but non-interacting drug alternatives.',
    tags: ['FAISS', 'ChemBERTa', 'DrugBank'],
    link: 'https://github.com/yourusername/drug-recommender'
  },
];

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1>Projects</h1>
        <p>A showcase of research and development projects I’ve worked on.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <h2>{project.title}</h2>
            <p className="description">{project.description}</p>
            <div className="tags">
              {project.tags.map((tag, i) => (
                <span className="tag" key={i}>{tag}</span>
              ))}
            </div>
            <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
