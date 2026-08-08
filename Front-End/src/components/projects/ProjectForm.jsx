import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const ProjectForm = ({ initialData, onSubmit, isEditing, loading = false }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: [],
    githubLink: '',
    demoLink: '',
  });
  const [techInput, setTechInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        technologies: initialData.technologies || [],
        githubLink: initialData.githubLink || '',
        demoLink: initialData.demoLink || '',
      });
      setTechInput((initialData.technologies || []).join(', '));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTechChange = (e) => {
    const value = e.target.value;
    setTechInput(value);
    const techs = value.split(',').map((s) => s.trim()).filter(Boolean);
    setFormData((prev) => ({ ...prev, technologies: techs }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // اعتبارسنجی
    if (!formData.title.trim()) {
      setError('عنوان پروژه الزامی است');
      return;
    }
    if (!formData.description.trim()) {
      setError('توضیحات پروژه الزامی است');
      return;
    }
    if (!formData.technologies.length) {
      setError('حداقل یک تکنولوژی انتخاب کنید');
      return;
    }

    onSubmit(formData);
  };

  return (
    <Form onSubmit={handleSubmit} className="project-form">
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>{t('project.title') || 'عنوان پروژه'}</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="عنوان پروژه را وارد کنید"
              required
              disabled={loading}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>{t('project.technologies') || 'تکنولوژی‌ها'}</Form.Label>
            <Form.Control
              type="text"
              name="technologies"
              value={techInput}
              onChange={handleTechChange}
              placeholder="React, Node.js, MongoDB"
              disabled={loading}
            />
            <Form.Text className="text-muted">
              تکنولوژی‌ها را با کاما جدا کنید
            </Form.Text>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>{t('project.description') || 'توضیحات'}</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="توضیحات کامل پروژه را وارد کنید"
          required
          disabled={loading}
        />
      </Form.Group>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>{t('project.githubLink') || 'لینک GitHub'}</Form.Label>
            <Form.Control
              type="url"
              name="githubLink"
              value={formData.githubLink}
              onChange={handleChange}
              placeholder="https://github.com/..."
              disabled={loading}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>{t('project.demoLink') || 'لینک دمو'}</Form.Label>
            <Form.Control
              type="url"
              name="demoLink"
              value={formData.demoLink}
              onChange={handleChange}
              placeholder="https://demo.example.com"
              disabled={loading}
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex gap-2">
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
          className="px-4"
        >
          {loading ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              {t('common.saving') || 'در حال ذخیره...'}
            </>
          ) : (
            isEditing ? (t('common.update') || 'به‌روزرسانی') : (t('common.create') || 'ایجاد')
          )}
        </Button>
        <Button
          type="reset"
          variant="outline-secondary"
          onClick={() => {
            setFormData({
              title: '',
              description: '',
              technologies: [],
              githubLink: '',
              demoLink: '',
            });
            setTechInput('');
          }}
          disabled={loading}
        >
          {t('common.reset') || 'بازنشانی'}
        </Button>
      </div>
    </Form>
  );
};

export default ProjectForm;