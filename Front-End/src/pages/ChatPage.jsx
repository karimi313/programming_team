import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import ChatRoom from '../components/chat/ChatRoom';

const ChatPage = () => {
  const [room, setRoom] = useState('general');
  const [inputRoom, setInputRoom] = useState('general');

  const joinRoom = () => {
    if (inputRoom.trim()) setRoom(inputRoom.trim());
  };

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">چت تیمی</h2>
      <Row className="mb-3">
        <Col md={6} className="mx-auto">
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              placeholder="نام اتاق"
              value={inputRoom}
              onChange={(e) => setInputRoom(e.target.value)}
            />
            <Button variant="primary" onClick={joinRoom}>ورود</Button>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={8} className="mx-auto">
          <ChatRoom roomId={room} />
        </Col>
      </Row>
    </Container>
  );
};

export default ChatPage;
