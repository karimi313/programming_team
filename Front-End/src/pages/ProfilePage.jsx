import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Alert, Button } from 'react-bootstrap';
import useAuth from '../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import { FaUser, FaEnvelope, FaCode, FaEdit } from 'react-icons/fa';
import MemberProfile from '../components/member/MemberProfile';
import api from '../services/api';

const ProfilePage = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile');
        setProfile(response.data.data);
      } catch (err) {
        setError('خطا در دریافت اطلاعات پروفایل');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async (data) => {
    try {
      const response = await api.put('/auth/profile', data);
      setProfile(response.data.data);
      return response.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'خطا در به‌روزرسانی');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">{t('nav.profile') || 'پروفایل کاربری'}</h2>
      <Row className="justify-content-center">
        <Col md={8}>
          <MemberProfile 
            user={profile || user} 
            isOwnProfile={true}
            onUpdate={handleUpdate}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;