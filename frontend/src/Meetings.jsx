import React, { useState } from 'react';
import { PlusCircle, List, UserCheck, CheckCircle, Video, Eye, Edit2, Trash2 } from 'lucide-react';
import ViewModal from './ViewModal';

const mockUsers = ['Admin User', 'Sarah Jenkins', 'New Guy', 'Mike Ross'];
const currentUser = 'Admin User'; // Simulating logged-in user

const Meetings = () => {
  const [activeTab, setActiveTab] = useState('add'); // 'add', 'all', 'mine'
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: 'Product Launch Prep',
      description: 'Final review of marketing materials.',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      dateTime: '2026-07-25T10:00',
      assignedTo: 'Everyone'
    },
    {
      id: 2,
      title: 'Q3 Review',
      description: 'Quarterly financial and performance review.',
      meetingLink: 'https://zoom.us/j/123456789',
      dateTime: '2026-07-28T14:00',
      assignedTo: 'Admin User'
    }
  ]);

  const [successMessage, setSuccessMessage] = useState('');
  const [viewMeeting, setViewMeeting] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    meetingLink: '',
    dateTime: '',
    assignedTo: mockUsers[0],
  });

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMeeting = {
      id: Date.now(),
      ...form
    };
    setMeetings(prev => [newMeeting, ...prev]);
    showSuccess('Meeting scheduled successfully!');
    setForm({
      title: '',
      description: '',
      meetingLink: '',
      dateTime: '',
      assignedTo: mockUsers[0],
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to cancel this meeting?')) {
      setMeetings(prev => prev.filter(m => m.id !== id));
    }
  };

  const handleEdit = (meeting) => {
    alert(`Editing Meeting: ${meeting.title}\n(Full edit form will open here)`);
  };

  const handleView = (meeting) => {
    setViewMeeting({
      ...meeting,
      dateTime: new Date(meeting.dateTime).toLocaleString()
    });
  };

  const renderTable = (data) => (
    <div className="data-table-container" style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #e5e7eb' }}>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Meeting Title</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Date & Time</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Link</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Assigned To</th>
            <th style={{ padding: '14px 16px', textAlign: 'center', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ padding: '30px', textAlign: 'center', color: '#6b7280' }}>No meetings found.</td>
            </tr>
          ) : data.map(m => (
            <tr key={m.id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s', ':hover': {background: '#f9fafb'} }}>
              <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '500' }}>
                <div>{m.title}</div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>{m.description}</div>
              </td>
              <td style={{ padding: '14px 16px', color: '#4b5563', fontWeight: '500' }}>{new Date(m.dateTime).toLocaleString()}</td>
              <td style={{ padding: '14px 16px', color: '#3b82f6' }}>
                <a href={m.meetingLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: '#3b82f6', fontWeight: '500', background: '#eff6ff', padding: '6px 10px', borderRadius: '6px' }}>
                  <Video size={14} /> Join
                </a>
              </td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{m.assignedTo}</td>
              <td style={{ padding: '14px 16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button onClick={() => handleView(m)} style={{ background: '#e0e7ff', color: '#4338ca', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="View Details"><Eye size={16} /></button>
                <button onClick={() => handleEdit(m)} style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Edit"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(m.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Cancel"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="meetings-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActiveTab('add')}
          style={{ padding: '12px 24px', background: activeTab === 'add' ? 'var(--primary)' : 'transparent', color: activeTab === 'add' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <PlusCircle size={18} /> Schedule Meeting
        </button>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ padding: '12px 24px', background: activeTab === 'all' ? 'var(--primary)' : 'transparent', color: activeTab === 'all' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <List size={18} /> All Meetings
        </button>
        <button 
          onClick={() => setActiveTab('mine')}
          style={{ padding: '12px 24px', background: activeTab === 'mine' ? 'var(--primary)' : 'transparent', color: activeTab === 'mine' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <UserCheck size={18} /> Assigned to me
        </button>
      </div>

      <div className="page-content">
        {activeTab === 'add' && (
          <div style={{ maxWidth: '600px', background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
            <h2 style={{ marginBottom: '20px', color: '#1f2937' }}>Schedule a Meeting</h2>
            
            {successMessage && (
              <div style={{ padding: '12px 20px', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '20px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} /> {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Meeting Title</label>
                <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} placeholder="Enter title" required />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', minHeight: '80px' }} placeholder="Agenda or notes..." required></textarea>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Meeting Link</label>
                <input type="url" value={form.meetingLink} onChange={e => setForm({...form, meetingLink: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} placeholder="e.g. Google Meet or Zoom URL" required />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Date & Time</label>
                <input type="datetime-local" value={form.dateTime} onChange={e => setForm({...form, dateTime: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} required />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Assign Access To</label>
                <select value={form.assignedTo} onChange={e => setForm({...form, assignedTo: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}>
                  <option value="Everyone">Everyone</option>
                  {mockUsers.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
                  <CheckCircle size={18} /> Schedule
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'all' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>All Meetings ({meetings.length})</h2>
            {renderTable(meetings)}
          </div>
        )}

        {activeTab === 'mine' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>My Meetings ({meetings.filter(m => m.assignedTo === currentUser || m.assignedTo === 'Everyone').length})</h2>
            {renderTable(meetings.filter(m => m.assignedTo === currentUser || m.assignedTo === 'Everyone'))}
          </div>
        )}
      </div>

      <ViewModal 
        isOpen={!!viewMeeting} 
        onClose={() => setViewMeeting(null)} 
        title="Meeting Details" 
        data={viewMeeting || {}} 
      />
    </div>
  );
};

export default Meetings;
