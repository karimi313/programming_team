import React, { useState, useRef, useEffect } from 'react';
import { Button, Card, Form, InputGroup, Spinner, Badge } from 'react-bootstrap';
import { FaRobot, FaTimes, FaUser } from 'react-icons/fa';
import {FiSend} from 'react-icons/fi'
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../contexts/LanguageContext';
import api from '../../services/api';
import './ChatbotWidget.css';

const ChatbotWidget = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { text: t('chatbot.welcome'), sender: 'bot', timestamp: new Date() },
      ]);
    }
  }, [isOpen, t, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getChatbotResponse = async (message) => {
    try {
      const response = await api.post('/chatbot', { message, lang: language });
      return response.data.response;
    } catch (error) {
      console.error('Chatbot error:', error);
      return t('chatbot.error');
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [
      ...prev,
      { text: userMessage, sender: 'user', timestamp: new Date() },
    ]);
    setInput('');
    setLoading(true);

    try {
      const response = await getChatbotResponse(userMessage);
      setMessages((prev) => [
        ...prev,
        { text: response, sender: 'bot', timestamp: new Date() },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { text: t('chatbot.error'), sender: 'bot', timestamp: new Date() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <Button
        className="chatbot-toggle pulse-glow"
        onClick={() => setIsOpen(true)}
        aria-label="Open Chatbot"
      >
        <FaRobot size={24} />
        <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle rounded-pill">
          1
        </Badge>
      </Button>
    );
  }

  return (
    <Card className="chatbot-widget shadow-lg">
      {/* Header */}
      <Card.Header className="d-flex justify-content-between align-items-center bg-primary text-white border-0">
        <div className="d-flex align-items-center gap-2">
          <FaRobot size={20} />
          <span className="fw-bold">{t('chatbot.title')}</span>
          <Badge bg="success" pill className="ms-2">
            {t('common.online') || 'آنلاین'}
          </Badge>
        </div>
        <div className="d-flex gap-1">
          <Button
            variant="link"
            className="text-white p-0"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            <FaTimes style={{ transform: isMinimized ? 'rotate(45deg)' : 'none' }} />
          </Button>
          <Button
            variant="link"
            className="text-white p-0"
            onClick={() => setIsOpen(false)}
          >
            <FaTimes />
          </Button>
        </div>
      </Card.Header>

      {/* Body */}
      {!isMinimized && (
        <>
          <Card.Body className="chatbot-messages" style={{ overflowY: 'auto', maxHeight: '350px' }}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`d-flex mb-2 ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div
                  className={`p-2 rounded-3 ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-light text-dark'
                  }`}
                  style={{ maxWidth: '80%', wordBreak: 'break-word' }}
                >
                  <div className="d-flex align-items-center gap-1">
                    {msg.sender === 'bot' && <FaRobot size={12} />}
                    <span>{msg.text}</span>
                  </div>
                  <div className="text-end">
                    <small className="opacity-50" style={{ fontSize: '0.65rem' }}>
                      {formatTime(msg.timestamp || new Date())}
                    </small>
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="d-flex justify-content-start mb-2">
                <div className="p-2 rounded-3 bg-light text-dark">
                  <Spinner animation="grow" size="sm" className="me-1" />
                  <Spinner animation="grow" size="sm" className="me-1" />
                  <Spinner animation="grow" size="sm" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </Card.Body>

          {/* Footer */}
          <Card.Footer className="border-0 bg-transparent p-2">
            <InputGroup>
              <Form.Control
                type="text"
                placeholder={t('chatbot.placeholder')}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="rounded-pill border-0 shadow-sm"
                disabled={loading}
              />
              <Button
                variant="primary"
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="rounded-pill"
              >
                {loading ? <Spinner animation="border" size="sm" /> : <FiSend />}
              </Button>
            </InputGroup>
          </Card.Footer>
        </>
      )}
    </Card>
  );
};

export default ChatbotWidget;