import React from 'react';
import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaUser, FaSignOutAlt, FaMoon, FaSun, FaGlobe } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

const NavigationBar = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Navbar
      bg={darkMode ? 'dark' : 'light'}
      variant={darkMode ? 'dark' : 'light'}
      expand="lg"
      sticky="top"
      className="navbar-glass shadow-sm"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          {t('appName')}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-2">
            <Nav.Link as={Link} to="/">{t('nav.home')}</Nav.Link>
            <Nav.Link as={Link} to="/members">{t('nav.members')}</Nav.Link>
            <Nav.Link as={Link} to="/projects">{t('nav.projects')}</Nav.Link>
            <Nav.Link as={Link} to="/leaderboard">{t('nav.leaderboard')}</Nav.Link>
            {user && <Nav.Link as={Link} to="/chat">{t('nav.chat')}</Nav.Link>}
            {user && user.role === 'admin' && (
              <Nav.Link as={Link} to="/admin">{t('nav.admin')}</Nav.Link>
            )}

            <Button variant="outline-secondary" size="sm" onClick={toggleTheme} className="rounded-circle p-2">
              {darkMode ? <FaSun /> : <FaMoon />}
            </Button>

            <Button variant="outline-secondary" size="sm" onClick={toggleLanguage} className="rounded-pill px-3">
              <FaGlobe className="me-1" /> {language === 'fa' ? 'EN' : 'FA'}
            </Button>

            {user ? (
              <NavDropdown title={<FaUser className="fs-5" />} id="user-dropdown" align="end">
                <NavDropdown.Item as={Link} to="/profile">{t('nav.profile')}</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/projects/create">{t('nav.createProject')}</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>
                  <FaSignOutAlt className="me-2" /> {t('nav.logout')}
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">{t('nav.login')}</Nav.Link>
                <Nav.Link as={Link} to="/register">{t('nav.register')}</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;