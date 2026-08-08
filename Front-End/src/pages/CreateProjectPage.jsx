import React, { useState } from 'react';
import { Container, Alert, Spinner, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProjectForm from '../components/projects/ProjectForm';
import { createProject } from '../services/projectService';

const CreateProjectPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      await createProject(data);
      navigate('/projects');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ایجاد پروژه');
      console.error('Create project error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <Card className="shadow-sm border-0">
        <Card.Body className="p-4">
          <h2 className="text-center mb-4">{t('project.create') || 'ایجاد پروژه جدید'}</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          {loading && (
            <div className="text-center my-3">
              <Spinner animation="border" variant="primary" />
            </div>
          )}
          <ProjectForm onSubmit={handleSubmit} loading={loading} />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CreateProjectPage;
