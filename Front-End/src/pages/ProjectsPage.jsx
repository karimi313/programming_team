import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Form } from 'react-bootstrap';
import ProjectCard from '../components/projects/ProjectCard';
import { getProjects } from '../services/projectService';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects({ status: 'approved' });
        setProjects(data || []);
      } catch (err) {
        setError('خطا در بارگذاری پروژه‌ها');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filtered = projects.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">پروژه‌ها</h2>
      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder="جستجوی پروژه..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form>
      {loading && <div className="text-center"><Spinner animation="border" variant="primary" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        <Row className="g-4">
          {filtered.map((p) => (
            <Col key={p._id} md={6} lg={4}>
              <ProjectCard project={p} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default ProjectsPage;
