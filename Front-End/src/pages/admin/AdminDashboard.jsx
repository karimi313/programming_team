import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FaUsers, FaProjectDiagram, FaClock, FaCheckCircle } from 'react-icons/fa';
import api from '../../services/api';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/stats');
        setStats(response.data.data);
      } catch (err) {
        setError('خطا در دریافت آمار');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  const statItems = [
    {
      icon: <FaUsers size={32} />,
      label: t('admin.totalUsers') || 'کل کاربران',
      value: stats?.totalUsers || 0,
      color: 'primary',
    },
    {
      icon: <FaProjectDiagram size={32} />,
      label: t('admin.totalProjects') || 'کل پروژه‌ها',
      value: stats?.totalProjects || 0,
      color: 'success',
    },
    {
      icon: <FaClock size={32} />,
      label: t('admin.pendingProjects') || 'پروژه‌های در انتظار',
      value: stats?.pendingProjects || 0,
      color: 'warning',
    },
    {
      icon: <FaCheckCircle size={32} />,
      label: t('admin.approvedProjects') || 'پروژه‌های تاییدشده',
      value: stats?.approvedProjects || 0,
      color: 'info',
    },
  ];

  return (
    <div>
      <h3 className="mb-4">{t('admin.dashboard') || 'داشبورد ادمین'}</h3>
      <Row className="g-4">
        {statItems.map((item, index) => (
          <Col key={index} md={6} lg={3}>
            <Card className="text-center shadow-sm border-0 h-100">
              <Card.Body>
                <div className={`text-${item.color} mb-2`}>{item.icon}</div>
                <h5 className="text-muted small">{item.label}</h5>
                <h3 className="fw-bold">{item.value}</h3>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default AdminDashboard;
