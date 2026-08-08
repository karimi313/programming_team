import React, { useState, useEffect, useRef } from 'react';
import { Form, Button, InputGroup, Card } from 'react-bootstrap';
import { AiOutlineSend } from 'react-icons/ai';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../contexts/AuthContext';
import MessageList from './MessageList';

const ChatRoom = ({ roomId }) => {
  const { user } = useAuth();
  const { socket, isConnected } = useSocket(import.meta.REACT_APP_SOCKET_URL);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    socket.emit('join-room', roomId);

    socket.on('room-history', (history) => {
      setMessages(history || []);
    });

    socket.on('new-message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.emit('leave-room', roomId);
      socket.off('room-history');
      socket.off('new-message');
    };
  }, [socket, roomId]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    socket.emit('send-message', { room: roomId, content: input });
    setInput('');
  };

  const handleTyping = (e) => {
    setInput(e.target.value);
    if (!typing) {
      setTyping(true);
      socket.emit('typing', { room: roomId, isTyping: true });
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      setTyping(false);
      socket.emit('typing', { room: roomId, isTyping: false });
    }, 1000);
  };

  return (
    <Card className="shadow-sm">
      <Card.Body style={{ height: '400px', overflowY: 'auto' }}>
        <MessageList messages={messages} currentUser={user} />
      </Card.Body>
      <Card.Footer>
        <Form onSubmit={sendMessage}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="پیام خود را بنویسید..."
              value={input}
              onChange={handleTyping}
              disabled={!isConnected}
            />
            <Button type="submit" variant="primary" disabled={!isConnected}>
              <AiOutlineSend />
            </Button>
          </InputGroup>
        </Form>
      </Card.Footer>
    </Card>
  );
};

export default ChatRoom;
