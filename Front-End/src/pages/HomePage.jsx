import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaUsers, FaProjectDiagram, FaStar, FaCode, FaArrowRight } from 'react-icons/fa';
import { Container, Row, Col, Card, Spinner, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/projects/ProjectCard';
import MemberCard from '../components/member/MemberCard';
import { getProjects } from '../services/projectService';
import { getUsers } from '../services/userService';

const HomePage = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [stats, setStats] = useState({ projects: 0, members: 0, active: 0, rating: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, usersData] = await Promise.all([
          getProjects({ status: 'approved', limit: 4 }),
          getUsers(),
        ]);
        
        const projectsArray = Array.isArray(projectsData) ? projectsData : [];
        const usersArray = Array.isArray(usersData) ? usersData : [];
        
        setProjects(projectsArray.slice(0, 4));
        setMembers(usersArray.slice(0, 6));
        setStats({
          projects: projectsArray.length,
          members: usersArray.length,
          active: usersArray.filter((u) => u.isActive).length,
          rating: 4.8,
        });
      } catch (err) {
        setError(err.message || 'خطا در بارگذاری اطلاعات');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="text-center py-5">
        <p className="text-danger">{t('home.error') || 'خطا در بارگذاری اطلاعات'}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          تلاش مجدد
        </Button>
      </Container>
    );
  }

  // داده‌های آمار با آیکون‌ها و رنگ‌های مناسب
  const statItems = [
    { 
      icon: <FaProjectDiagram size={32} />, 
      label: t('home.totalProjects') || 'تعداد پروژه‌ها', 
      value: stats.projects, 
      color: '#6366f1',
      bgColor: 'rgba(99, 102, 241, 0.10)'
    },
    { 
      icon: <FaUsers size={32} />, 
      label: t('home.totalMembers') || 'تعداد اعضا', 
      value: stats.members, 
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.10)'
    },
    { 
      icon: <FaStar size={32} />, 
      label: t('home.activeMembers') || 'اعضای فعال', 
      value: stats.active, 
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.10)'
    },
    { 
      icon: <FaStar size={32} />, 
      label: t('home.averageRating') || 'میانگین امتیاز', 
      value: stats.rating, 
      color: '#3b82f6',
      bgColor: 'rgba(59, 130, 246, 0.10)'
    },
  ];

  return (
    <div className="home-page">
      {/* ===== Hero Section ===== */}
      <section className="hero-section text-center">
        <div className="floating-shapes">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <Container>
          <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown">
            {t('home.welcome') || 'به تیم برنامه‌نویسی خوش آمدید'}
          </h1>
          <p className="lead mb-4 animate__animated animate__fadeInUp" style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            {t('home.subtitle') || 'ما یک تیم حرفه‌ای از برنامه‌نویسان هستیم که پروژه‌های متنوعی را با استفاده از مدرن‌ترین تکنولوژی‌ها توسعه می‌دهیم.'}
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap animate__animated animate__fadeIn">
            <span className="badge bg-light text-dark p-3 rounded-pill shadow-sm">
              <FaCode className="me-2" /> React + Node.js
            </span>
            <span className="badge bg-light text-dark p-3 rounded-pill shadow-sm">
              <FaStar className="me-2" /> MERN Stack
            </span>
            <Button variant="light" className="rounded-pill px-4" as={Link} to="/projects">
              {t('home.seeProjects') || 'مشاهده پروژه‌ها'} <FaArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* ===== Statistics Cards ===== */}
      <Container className="py-4">
        <Row className="g-4">
          {statItems.map((item, idx) => (
            <Col md={3} sm={6} key={idx}>
              <Card 
                className="text-center shadow-sm h-100 border-0"
                style={{ 
                  borderRadius: '16px',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  background: 'var(--color-bg-card)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.10)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
                }}
              >
                <Card.Body>
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{ 
                      width: '64px', 
                      height: '64px', 
                      backgroundColor: item.bgColor,
                      color: item.color,
                      fontSize: '28px'
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3 className="fw-bold mb-1" style={{ fontSize: '2rem', color: 'var(--color-text)' }}>
                    {item.value}
                  </h3>
                  <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                    {item.label}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ===== Projects Preview ===== */}
      <section className="py-4">
        <Container>
          <h2 className="text-center mb-4">{t('home.latestProjects') || 'آخرین پروژه‌ها'}</h2>
          <Row className="justify-content-center g-4">
            {projects.length > 0 ? (
              projects.map((project) => (
                <Col key={project._id} md={6} lg={3}>
                  <ProjectCard project={project} />
                </Col>
              ))
            ) : (
              <Col className="text-center text-muted py-4">
                <p>هیچ پروژه‌ای یافت نشد</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>

      {/* ===== Members Preview ===== */}
      <section className="py-4" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <Container>
          <h2 className="text-center mb-4">{t('home.activeMembers') || 'اعضای فعال'}</h2>
          <Row className="justify-content-center g-4">
            {members.length > 0 ? (
              members.map((member) => (
                <Col key={member._id} md={4} lg={2}>
                  <MemberCard member={member} />
                </Col>
              ))
            ) : (
              <Col className="text-center text-muted py-4">
                <p>هیچ عضوی یافت نشد</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default HomePage;