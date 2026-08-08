import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { FaUser } from 'react-icons/fa';

const MemberCard = ({ member }) => {
  const [imgError, setImgError] = useState(false);
  const baseUrl = import.meta.env.VITE_APP_API_URL?.replace('/api', '') || '';

  const avatarUrl = member.avatar && member.avatar !== 'default-avatar.png'
    ? baseUrl + member.avatar
    : null;

  return (
    <Card className="card-hover text-center h-100 shadow-sm">
      <Card.Body>
        <div className="mb-2">
          {avatarUrl && !imgError ? (
            <img
              src={avatarUrl}
              alt={member.name}
              width="60"
              height="60"
              className="rounded-circle"
              style={{ objectFit: 'cover' }}
              onError={() => setImgError(true)}
            />
          ) : (
            <FaUser size={60} className="text-secondary" />
          )}
        </div>
        <Card.Title className="fs-6">{member.name}</Card.Title>
        <div className="mb-1">
          {member.skills?.slice(0, 2).map((skill, idx) => (
            <Badge key={idx} bg="secondary" className="me-1">{skill}</Badge>
          ))}
        </div>
        <small className="text-muted">{member.experienceLevel}</small>
        <div className="mt-2">
          <Badge bg="primary">{member.projectsCount || 0} پروژه</Badge>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MemberCard;