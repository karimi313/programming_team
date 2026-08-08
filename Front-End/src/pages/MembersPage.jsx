import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import MemberCard from '../components/member/MemberCard';
import { getUsers } from '../services/userService';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await getUsers();
        setMembers(data || []);
      } catch (err) {
        setError('خطا در بارگذاری اعضا');
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;
  if (error) return <Alert variant="danger" className="text-center">{error}</Alert>;

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">اعضای تیم</h2>
      <Row className="g-4">
        {members.map((member) => (
          <Col key={member._id} md={4} lg={3}>
            <MemberCard member={member} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MembersPage;
