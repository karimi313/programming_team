import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaImage } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const baseUrl = import.meta.env.VITE_APP_API_URL?.replace('/api', '') || '';

  const getImageUrl = () => {
    if (!project.thumbnail || project.thumbnail === 'default-project.png') {
      return null;
    }
    return baseUrl + project.thumbnail;
  };

  const imageUrl = getImageUrl();

  return (
    <Card className="card-hover h-100 shadow-sm">
      {/* بخش تصویر */}
      <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="d-flex align-items-center justify-content-center bg-light"
            style={{ height: '100%', color: '#adb5bd' }}
          >
            <FaImage size={48} />
            <span className="ms-2">تصویر پروژه</span>
          </div>
        )}
      </div>

      <Card.Body>
        <Card.Title className="fw-bold">{project.title}</Card.Title>
        <Card.Text className="text-muted small">{project.description?.slice(0, 80)}...</Card.Text>
        <div className="mb-2">
          {project.technologies?.slice(0, 3).map((tech, idx) => (
            <Badge key={idx} bg="primary" className="me-1 mb-1">{tech}</Badge>
          ))}
        </div>
        <div className="d-flex gap-2 mt-2">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-dark">
              <FaGithub size={20} />
            </a>
          )}
          {project.demoLink && (
            <a href={project.demoLink} target="_blank" rel="noreferrer" className="text-dark">
              <FaExternalLinkAlt size={18} />
            </a>
          )}
        </div>
        <Link to={`/projects/${project._id}`} className="stretched-link" />
      </Card.Body>
    </Card>
  );
};

export default ProjectCard;