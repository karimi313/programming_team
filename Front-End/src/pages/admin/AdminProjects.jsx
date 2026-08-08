import React, { useState, useEffect } from 'react';
import { Table, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';
import api from '../../services/api';

const AdminProjects = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects', {
        params: { status: 'pending' }
      });
      setProjects(response.data.data || []);
    } catch (err) {
      setError('خطا در بارگذاری پروژه‌ها');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleApprove = async (id) => {
    try {
      await api.put(`/admin/projects/${id}/approve`);
      fetchProjects();
    } catch (err) {
      alert('خطا در تایید پروژه');
    }
  };

  const handleReject = async (id) => {
    try {
      await api.put(`/admin/projects/${id}/reject`);
      fetchProjects();
    } catch (err) {
      alert('خطا در رد پروژه');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('آیا از حذف این پروژه مطمئن هستید؟')) {
      try {
        await api.delete(`/projects/${id}`);
        fetchProjects();
      } catch (err) {
        alert('خطا در حذف پروژه');
      }
    }
  };

  if (loading) return <div className="text-center"><Spinner animation="border" variant="primary" /></div>;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <h3 className="mb-4">{t('admin.manageProjects') || 'مدیریت پروژه‌ها'}</h3>
      <p className="text-muted">{t('admin.pendingProjectsDesc') || 'پروژه‌های در انتظار تایید'}</p>

      {projects.length === 0 ? (
        <Alert variant="info">{t('admin.noPendingProjects') || 'هیچ پروژه‌ای در انتظار تایید نیست'}</Alert>
      ) : (
        <Table striped hover responsive className="mt-3">
          <thead>
            <tr>
              <th>{t('project.title') || 'عنوان'}</th>
              <th>{t('common.author') || 'نویسنده'}</th>
              <th>{t('common.technologies') || 'تکنولوژی‌ها'}</th>
              <th>{t('common.createdAt') || 'تاریخ ایجاد'}</th>
              <th>{t('common.actions') || 'عملیات'}</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project._id}>
                <td>
                  <span className="fw-bold">{project.title}</span>
                </td>
                <td>{project.author?.name || 'نامشخص'}</td>
                <td>
                  {(project.technologies || []).slice(0, 2).map((tech, idx) => (
                    <Badge key={idx} bg="secondary" className="me-1">{tech}</Badge>
                  ))}
                </td>
                <td>{new Date(project.createdAt).toLocaleDateString('fa-IR')}</td>
                <td>
                  <Button
                    size="sm"
                    variant="success"
                    className="me-1"
                    onClick={() => handleApprove(project._id)}
                  >
                    <FaCheck /> {t('common.approve') || 'تایید'}
                  </Button>
                  <Button
                    size="sm"
                    variant="warning"
                    className="me-1"
                    onClick={() => handleReject(project._id)}
                  >
                    <FaTimes /> {t('common.reject') || 'رد'}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(project._id)}
                  >
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default AdminProjects;