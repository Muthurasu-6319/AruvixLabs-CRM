import React, { useState, useEffect, useRef } from 'react';
import { Hash, User, Send, Search, MoreVertical, Phone, Video } from 'lucide-react';

const currentUser = "Admin"; // Hardcoded current user

const mockUsers = ["Sarah Jenkins", "Mike Ross", "Tom Hanks", "Jane Smith"];
const mockChannels = ["general", "engineering", "sales", "marketing"];

const initialMessages = {
  "general": [
    { id: 1, sender: "Sarah Jenkins", text: "Good morning everyone!", time: "09:00 AM" },
    { id: 2, sender: "Admin", text: "Morning Sarah. Are we still on for the 10 AM sync?", time: "09:05 AM" },
    { id: 3, sender: "Mike Ross", text: "I'll be there. Just finishing up some reports.", time: "09:10 AM" }
  ],
  "engineering": [
    { id: 1, sender: "Tom Hanks", text: "The new API endpoints are deployed to staging.", time: "Yesterday" },
    { id: 2, sender: "Admin", text: "Great. I will run the tests today.", time: "Yesterday" }
  ],
  "Sarah Jenkins": [
    { id: 1, sender: "Sarah Jenkins", text: "Hey Admin, did you review the client report?", time: "10:30 AM" },
  ]
};

const TeamChat = () => {
  const [activeChat, setActiveChat] = useState({ type: 'channel', id: 'general' });
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('crm_chat_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('crm_chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    // Scroll to bottom when active chat changes or new message arrives
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat, messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const chatKey = activeChat.id;
    const newMessage = {
      id: Date.now(),
      sender: currentUser,
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => ({
      ...prev,
      [chatKey]: [...(prev[chatKey] || []), newMessage]
    }));
    
    setInputText("");
  };

  const currentChatMessages = messages[activeChat.id] || [];

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 120px)', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <div style={{ width: '280px', borderRight: '1px solid #e5e7eb', background: '#f9fafb', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '15px' }}>Messages</h2>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '10px', top: '10px' }} />
            <input type="text" placeholder="Search..." style={{ width: '100%', padding: '8px 10px 8px 32px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', fontSize: '13px' }} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '15px 0' }}>
          {/* Channels */}
          <div style={{ padding: '0 20px', marginBottom: '10px', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Channels</div>
          {mockChannels.map(channel => (
            <div 
              key={channel}
              onClick={() => setActiveChat({ type: 'channel', id: channel })}
              style={{ 
                padding: '10px 20px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                cursor: 'pointer',
                background: activeChat.id === channel ? '#e0e7ff' : 'transparent',
                color: activeChat.id === channel ? '#4338ca' : '#4b5563',
                fontWeight: activeChat.id === channel ? '600' : '500',
                transition: '0.2s'
              }}
            >
              <Hash size={18} /> {channel}
            </div>
          ))}

          {/* Direct Messages */}
          <div style={{ padding: '0 20px', marginTop: '25px', marginBottom: '10px', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Direct Messages</div>
          {mockUsers.map(user => (
            <div 
              key={user}
              onClick={() => setActiveChat({ type: 'user', id: user })}
              style={{ 
                padding: '10px 20px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                cursor: 'pointer',
                background: activeChat.id === user ? '#e0e7ff' : 'transparent',
                color: activeChat.id === user ? '#4338ca' : '#4b5563',
                fontWeight: activeChat.id === user ? '600' : '500',
                transition: '0.2s'
              }}
            >
              <div style={{ position: 'relative' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={16} color="white" />
                </div>
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', border: '1.5px solid white' }}></div>
              </div>
              {user}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#ffffff' }}>
        
        {/* Chat Header */}
        <div style={{ height: '70px', borderBottom: '1px solid #e5e7eb', padding: '0 25px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {activeChat.type === 'channel' ? (
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Hash size={20} color="#4b5563" />
              </div>
            ) : (
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                {activeChat.id.charAt(0)}
              </div>
            )}
            <div>
              <h3 style={{ fontSize: '16px', color: '#1f2937' }}>
                {activeChat.type === 'channel' ? `#${activeChat.id}` : activeChat.id}
              </h3>
              <p style={{ fontSize: '12px', color: '#6b7280' }}>
                {activeChat.type === 'channel' ? 'Company Group Chat' : 'Online'}
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', color: '#6b7280' }}>
            <Phone size={20} style={{ cursor: 'pointer' }} />
            <Video size={20} style={{ cursor: 'pointer' }} />
            <MoreVertical size={20} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        {/* Messages List */}
        <div style={{ flex: 1, padding: '25px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', background: '#f9fafb' }}>
          {currentChatMessages.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#9ca3af', marginTop: 'auto', marginBottom: 'auto' }}>
              No messages yet. Start the conversation!
            </div>
          ) : (
            currentChatMessages.map((msg, index) => {
              const isMe = msg.sender === currentUser;
              // Check if previous message is from same sender to group them
              const showAvatar = index === 0 || currentChatMessages[index - 1].sender !== msg.sender;
              
              return (
                <div key={msg.id} style={{ display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row', gap: '12px', alignItems: 'flex-end' }}>
                  
                  {!isMe && (
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: showAvatar ? 1 : 0 }}>
                      <User size={16} color="white" />
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start', maxWidth: '65%' }}>
                    {showAvatar && !isMe && <span style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', marginLeft: '4px' }}>{msg.sender}</span>}
                    
                    <div style={{ 
                      padding: '12px 16px', 
                      background: isMe ? 'var(--primary)' : 'white', 
                      color: isMe ? 'white' : '#1f2937', 
                      borderRadius: '16px',
                      borderBottomRightRadius: isMe ? '4px' : '16px',
                      borderBottomLeftRadius: !isMe ? '4px' : '16px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      border: isMe ? 'none' : '1px solid #e5e7eb',
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}>
                      {msg.text}
                    </div>
                    
                    <span style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>{msg.time}</span>
                  </div>

                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: '20px', borderTop: '1px solid #e5e7eb', background: 'white' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder={activeChat.type === 'channel' ? `Message #${activeChat.id}...` : `Message ${activeChat.id}...`}
              style={{ flex: 1, padding: '14px 20px', borderRadius: '24px', border: '1px solid #d1d5db', outline: 'none', background: '#f3f4f6' }}
            />
            <button 
              type="submit" 
              disabled={!inputText.trim()}
              style={{ width: '48px', height: '48px', borderRadius: '50%', background: inputText.trim() ? 'var(--primary)' : '#d1d5db', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: inputText.trim() ? 'pointer' : 'not-allowed', transition: '0.2s' }}
            >
              <Send size={20} style={{ marginLeft: '4px' }} />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default TeamChat;
