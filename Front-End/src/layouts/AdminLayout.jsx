import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FaChartBar, FaUsers, FaProjectDiagram, FaCog, FaHome } from 'react-icons/fa';
import Navbar from '../components/common/Navbar';

const AdminLayout = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    { path: '/admin', label: t('admin.dashboard') || 'داشبورد', icon: <FaChartBar /> },
    { path: '/admin/users', label: t('admin.users') || 'کاربران', icon: <FaUsers /> },
    { path: '/admin/projects', label: t('admin.projects') || 'پروژه‌ها', icon: <FaProjectDiagram /> },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <Navbar />
      <Container fluid className="mt-3">
        <Row>
          {/* Sidebar */}
          <Col md={2} className="d-none d-md-block bg-light p-3 vh-100 position-sticky top-0" style={{ overflowY: 'auto' }}>
            <h6 className="text-muted text-uppercase mb-3 small">
              {t('admin.panel') || 'پنل مدیریت'}
            </h6>
            <Nav className="flex-column gap-1">
              {navItems.map((item, index) => (
                <Nav.Link
                  key={index}
                  as={Link}
                  to={item.path}
                  className={`d-flex align-items-center gap-2 rounded-3 px-3 py-2 ${
                    isActive(item.path) ? 'bg-primary text-white' : 'text-dark'
                  }`}
                  style={{
                    transition: 'all 0.2s ease',
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Nav.Link>
              ))}
              <Nav.Link
                as={Link}
                to="/"
                className="d-flex align-items-center gap-2 rounded-3 px-3 py-2 text-dark mt-3"
                style={{ transition: 'all 0.2s ease' }}
              >
                <FaHome />
                <span>{t('common.home') || 'خانه'}</span>
              </Nav.Link>
            </Nav>
          </Col>

          {/* Main Content */}
          <Col md={10} className="px-3">
            <div className="bg-white p-4 rounded-3 shadow-sm" style={{ minHeight: 'calc(100vh - 120px)' }}>
              <Outlet />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AdminLayout;