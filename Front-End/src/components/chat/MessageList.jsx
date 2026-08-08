import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages, currentUser }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div>
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`d-flex mb-2 ${msg.sender?._id === currentUser?._id ? 'justify-content-end' : 'justify-content-start'}`}
        >
          <div
            className={`p-2 rounded-3 ${
              msg.sender?._id === currentUser?._id ? 'bg-primary text-white' : 'bg-light'
            }`}
            style={{ maxWidth: '70%' }}
          >
            <small className="fw-bold">{msg.sender?.name}</small>
            <div>{msg.content}</div>
            <small className="text-muted">{new Date(msg.createdAt).toLocaleTimeString()}</small>
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;
