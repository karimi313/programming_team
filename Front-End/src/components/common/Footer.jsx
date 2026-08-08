import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer 
      className="py-4 mt-5"
      style={{ 
        backgroundColor: 'var(--color-bg-footer)',
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-secondary)'
      }}
    >
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={4} className="text-center text-md-start">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--color-text)' }}>
              {t('appName') || 'تیم برنامه‌نویسی'}
            </h5>
            <p className="small mb-0" style={{ opacity: 0.7 }}>
              © {new Date().getFullYear()} {t('footer.rights') || 'تمامی حقوق محفوظ است'}
            </p>
          </Col>
          
          <Col md={4} className="text-center">
            <div className="d-flex justify-content-center gap-3">
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '36px', 
                  height: '36px',
                  backgroundColor: 'var(--color-bg-card)',
                  color: 'var(--color-text-secondary)',
                  transition: 'all 0.3s ease',
                  border: '1px solid var(--color-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#6366f1';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-card)';
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '36px', 
                  height: '36px',
                  backgroundColor: 'var(--color-bg-card)',
                  color: 'var(--color-text-secondary)',
                  transition: 'all 0.3s ease',
                  border: '1px solid var(--color-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#0a66c2';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-card)';
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '36px', 
                  height: '36px',
                  backgroundColor: 'var(--color-bg-card)',
                  color: 'var(--color-text-secondary)',
                  transition: 'all 0.3s ease',
                  border: '1px solid var(--color-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1da1f2';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-card)';
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a 
                href="mailto:support@example.com" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '36px', 
                  height: '36px',
                  backgroundColor: 'var(--color-bg-card)',
                  color: 'var(--color-text-secondary)',
                  transition: 'all 0.3s ease',
                  border: '1px solid var(--color-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#ea4335';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-card)';
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
          </Col>
          
          <Col md={4} className="text-center text-md-end">
            <span className="small" style={{ opacity: 0.6 }}>
              {t('footer.version') || 'نسخه ۱.۰.۰'}
            </span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;