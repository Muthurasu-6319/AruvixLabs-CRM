import React, { useState } from 'react';
import { Ticket, Search, Filter, Plus, MessageCircle, Clock, AlertCircle, CheckCircle2, ChevronRight, User, MoreVertical } from 'lucide-react';
import ViewModal from './ViewModal';

const initialTickets = [
  {
    id: 'TCK-1042',
    subject: 'Cannot access the latest project files',
    client: 'TechCorp Solutions',
    status: 'Open',
    priority: 'High',
    date: '2026-07-15T09:30:00',
    messages: [
      { sender: 'Client', text: 'Hi, I am unable to view the files uploaded yesterday in the File Manager.', time: '09:30 AM' }
    ]
  },
  {
    id: 'TCK-1041',
    subject: 'Invoice #204 Payment failure',
    client: 'StartupInc',
    status: 'In Progress',
    priority: 'Medium',
    date: '2026-07-14T14:15:00',
    messages: [
      { sender: 'Client', text: 'The payment link seems to be broken.', time: '02:15 PM' },
      { sender: 'Admin User', text: 'We are looking into this right away.', time: '02:30 PM' }
    ]
  },
  {
    id: 'TCK-1040',
    subject: 'Requesting new feature for dashboard',
    client: 'LocalBiz',
    status: 'Resolved',
    priority: 'Low',
    date: '2026-07-10T11:00:00',
    messages: [
      { sender: 'Client', text: 'Can we add a pie chart for our sales?', time: '11:00 AM' },
      { sender: 'Admin User', text: 'Yes, this has been deployed in the latest update.', time: '10:00 AM (Next Day)' }
    ]
  }
];

const SupportTickets = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [activeTab, setActiveTab] = useState('All'); // All, Open, In Progress, Resolved
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState('');

  const filteredTickets = activeTab === 'All' ? tickets : tickets.filter(t => t.status === activeTab);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return { bg: '#fee2e2', text: '#dc2626' };
      case 'Medium': return { bg: '#fef3c7', text: '#d97706' };
      case 'Low': return { bg: '#e0e7ff', text: '#4338ca' };
      default: return { bg: '#f3f4f6', text: '#4b5563' };
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Open': return <AlertCircle size={16} color="#dc2626" />;
      case 'In Progress': return <Clock size={16} color="#d97706" />;
      case 'Resolved': return <CheckCircle2 size={16} color="#10b981" />;
      default: return null;
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        const updatedTicket = {
          ...t,
          messages: [...t.messages, { sender: 'Admin User', text: replyText, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]
        };
        setSelectedTicket(updatedTicket);
        return updatedTicket;
      }
      return t;
    });
    setTickets(updatedTickets);
    setReplyText('');
  };

  return (
    <div className="support-tickets-page" style={{ display: 'flex', gap: '20px', height: 'calc(100vh - 100px)' }}>
      
      {/* Left List Panel */}
      <div style={{ flex: '1', background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Header & Tabs */}
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ color: '#1f2937', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Ticket size={24} color="var(--primary)" /> Support Tickets
            </h2>
            <button style={{ padding: '8px 16px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
              <Plus size={16} /> New Ticket
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
            {['All', 'Open', 'In Progress', 'Resolved'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  background: activeTab === tab ? '#1f2937' : '#f3f4f6',
                  color: activeTab === tab ? 'white' : '#4b5563',
                  transition: '0.2s'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div style={{ flex: '1', overflowY: 'auto' }}>
          {filteredTickets.map(ticket => (
            <div 
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              style={{ 
                padding: '15px 20px', 
                borderBottom: '1px solid #f3f4f6', 
                cursor: 'pointer', 
                background: selectedTicket?.id === ticket.id ? '#f8fafc' : 'white',
                borderLeft: selectedTicket?.id === ticket.id ? '4px solid var(--primary)' : '4px solid transparent',
                transition: '0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280' }}>{ticket.id}</span>
                <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '12px', fontWeight: '600', background: getPriorityColor(ticket.priority).bg, color: getPriorityColor(ticket.priority).text }}>
                  {ticket.priority}
                </span>
              </div>
              <h4 style={{ margin: '0 0 8px 0', color: '#1f2937', fontSize: '15px' }}>{ticket.subject}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span style={{ color: '#4b5563', display: 'flex', alignItems: 'center', gap: '4px' }}><User size={14}/> {ticket.client}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                  {getStatusIcon(ticket.status)} {ticket.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Details Panel */}
      {selectedTicket ? (
        <div style={{ flex: '2', background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Details Header */}
          <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>{selectedTicket.id}</span>
                <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '12px', fontWeight: '600', background: '#f3f4f6', color: '#374151', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {getStatusIcon(selectedTicket.status)} {selectedTicket.status}
                </span>
              </div>
              <h2 style={{ margin: '0 0 10px 0', color: '#1f2937' }}>{selectedTicket.subject}</h2>
              <p style={{ margin: 0, color: '#4b5563', fontSize: '14px' }}>Requested by: <strong>{selectedTicket.client}</strong></p>
            </div>
            <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#6b7280' }}><MoreVertical size={20}/></button>
          </div>

          {/* Chat / Messages Area */}
          <div style={{ flex: '1', overflowY: 'auto', padding: '20px', background: '#f9fafb', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {selectedTicket.messages.map((msg, idx) => (
              <div key={idx} style={{ alignSelf: msg.sender === 'Admin User' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px', textAlign: msg.sender === 'Admin User' ? 'right' : 'left', fontWeight: '500' }}>
                  {msg.sender} • {msg.time}
                </div>
                <div style={{ 
                  background: msg.sender === 'Admin User' ? 'var(--primary)' : 'white', 
                  color: msg.sender === 'Admin User' ? 'white' : '#1f2937', 
                  padding: '12px 16px', 
                  borderRadius: '12px',
                  border: msg.sender === 'Admin User' ? 'none' : '1px solid #e5e7eb',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Reply Input Area */}
          <div style={{ padding: '20px', borderTop: '1px solid #e5e7eb', background: 'white' }}>
            <form onSubmit={handleSendReply} style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply here..." 
                style={{ flex: '1', padding: '12px 16px', borderRadius: '8px', border: '1px solid #d1d5db', outline: 'none' }} 
              />
              <button type="submit" disabled={!replyText.trim()} style={{ background: replyText.trim() ? 'var(--primary)' : '#9ca3af', color: 'white', border: 'none', padding: '0 20px', borderRadius: '8px', fontWeight: '600', cursor: replyText.trim() ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MessageCircle size={18} /> Reply
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div style={{ flex: '2', background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>
          <MessageCircle size={64} style={{ marginBottom: '20px', opacity: 0.5 }} />
          <h3>Select a ticket to view details</h3>
        </div>
      )}
    </div>
  );
};

export default SupportTickets;
