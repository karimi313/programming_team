import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Spinner, Alert, Image } from 'react-bootstrap';
import { FaGithub, FaExternalLinkAlt, FaUser, FaEye } from 'react-icons/fa';
import { getProjectById } from '../services/projectService';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const baseUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || '';

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch (err) {
        setError('خطا در دریافت اطلاعات پروژه');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!project) return <Alert variant="warning">پروژه یافت نشد</Alert>;

  const imageUrl = project.thumbnail && project.thumbnail !== 'default-project.png'
    ? baseUrl + project.thumbnail
    : null;

  return (
    <Container className="py-4">
      <Row>
        <Col md={8} className="mx-auto">
          <Card className="shadow-sm border-0">
            {/* تصویر */}
            {imageUrl ? (
              <Card.Img
                variant="top"
                src={imageUrl}
                alt={project.title}
                style={{ height: '350px', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            ) : (
              <div
                className="d-flex align-items-center justify-content-center bg-light"
                style={{ height: '250px', color: '#adb5bd' }}
              >
                <span>تصویر پروژه</span>
              </div>
            )}

            <Card.Body>
              <h2 className="fw-bold">{project.title}</h2>
              <div className="mb-3">
                {project.technologies?.map((tech, idx) => (
                  <Badge key={idx} bg="primary" className="me-1">{tech}</Badge>
                ))}
              </div>
              <p>{project.description}</p>
              <div className="d-flex gap-4 mt-3 text-muted small">
                <span><FaUser className="me-1" /> نویسنده: {project.author?.name}</span>
                <span><FaEye className="me-1" /> {project.views} بازدید</span>
                <span>⭐ {project.rating || 0}</span>
              </div>
              <div className="d-flex gap-3 mt-3">
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-dark">
                    <FaGithub className="me-2" /> GitHub
                  </a>
                )}
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noreferrer" className="btn btn-success">
                    <FaExternalLinkAlt className="me-2" /> دمو
                  </a>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProjectDetailPage;