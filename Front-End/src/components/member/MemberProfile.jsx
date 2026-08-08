import React, { useState } from 'react';
import { Card, Badge, Row, Col, Button, Form, Alert } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaCode, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const MemberProfile = ({ user, isOwnProfile = false, onUpdate, loading = false }) => {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    skills: user?.skills || [],
    experienceLevel: user?.experienceLevel || 'Junior',
  });
  const [error, setError] = useState('');

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e) => {
    const value = e.target.value;
    const skills = value.split(',').map((s) => s.trim()).filter(Boolean);
    setEditData((prev) => ({ ...prev, skills }));
  };

  const handleSave = async () => {
    setError('');
    if (!editData.name.trim()) {
      setError('نام الزامی است');
      return;
    }
    try {
      await onUpdate(editData);
      setIsEditing(false);
    } catch (err) {
      setError(err.message || 'خطا در به‌روزرسانی');
    }
  };

  if (!user) {
    return <Alert variant="warning">کاربری یافت نشد</Alert>;
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        <Row>
          <Col md={3} className="text-center">
            <div className="mb-3">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="rounded-circle"
                  width="150"
                  height="150"
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <FaUser size={150} className="text-secondary" />
              )}
            </div>
            <h4 className="mb-1">{user.name}</h4>
            <Badge bg={user.isActive ? 'success' : 'secondary'} className="mb-2">
              {user.isActive ? (t('common.active') || 'فعال') : (t('common.inactive') || 'غیرفعال')}
            </Badge>
            {isOwnProfile && !isEditing && (
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="d-block mx-auto mt-2"
              >
                <FaEdit className="me-1" /> {t('common.edit') || 'ویرایش'}
              </Button>
            )}
          </Col>

          <Col md={9}>
            {isEditing ? (
              // حالت ویرایش
              <>
                <Form.Group className="mb-3">
                  <Form.Label>{t('auth.name') || 'نام'}</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleEditChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('common.bio') || 'بیوگرافی'}</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="bio"
                    value={editData.bio}
                    onChange={handleEditChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('common.skills') || 'مهارت‌ها'}</Form.Label>
                  <Form.Control
                    type="text"
                    name="skills"
                    value={editData.skills.join(', ')}
                    onChange={handleSkillsChange}
                    placeholder="React, Node.js, MongoDB"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('common.experience') || 'سطح تجربه'}</Form.Label>
                  <Form.Select
                    name="experienceLevel"
                    value={editData.experienceLevel}
                    onChange={handleEditChange}
                  >
                    <option value="Junior">Junior</option>
                    <option value="Mid-Level">Mid-Level</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                  </Form.Select>
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={loading}
                  >
                    <FaSave className="me-1" /> {t('common.save') || 'ذخیره'}
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => {
                      setIsEditing(false);
                      setEditData({
                        name: user.name,
                        bio: user.bio || '',
                        skills: user.skills || [],
                        experienceLevel: user.experienceLevel || 'Junior',
                      });
                    }}
                  >
                    <FaTimes className="me-1" /> {t('common.cancel') || 'انصراف'}
                  </Button>
                </div>
              </>
            ) : (
              // حالت نمایش
              <>
                <p><FaEnvelope className="me-2" /> {user.email}</p>
                <p><FaCode className="me-2" /> {t('common.experience') || 'سطح تجربه'}: {user.experienceLevel}</p>
                <p>{t('common.projects') || 'تعداد پروژه‌ها'}: {user.projectsCount || 0}</p>
                <p>{t('common.rating') || 'امتیاز'}: {user.rating || 0}</p>

                {user.bio && (
                  <div className="mt-2">
                    <strong>{t('common.bio') || 'بیوگرافی'}:</strong>
                    <p className="mt-1">{user.bio}</p>
                  </div>
                )}

                <div className="mt-2">
                  <strong>{t('common.skills') || 'مهارت‌ها'}:</strong>
                  <div className="mt-1">
                    {(user.skills || []).map((skill, idx) => (
                      <Badge key={idx} bg="primary" className="me-1 mb-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default MemberProfile;