import React, { useState } from 'react';
import { PlusCircle, List, UserCheck, CheckCircle, Calendar as CalendarIcon, Eye, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import ViewModal from './ViewModal';

const mockUsers = ['Admin User', 'Sarah Jenkins', 'New Guy', 'Mike Ross'];
const currentUser = 'Admin User'; // Simulating logged-in user

const CalendarApp = () => {
  const [activeTab, setActiveTab] = useState('calendar'); // 'calendar', 'all', 'mine'
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Team Standup',
      description: 'Daily morning standup meeting.',
      date: new Date().toISOString().split('T')[0],
      assignedTo: 'Everyone'
    },
    {
      id: 2,
      title: 'Client Discovery Call',
      description: 'Initial meeting with TechCorp.',
      date: '2026-07-20',
      assignedTo: 'Admin User'
    }
  ]);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewEvent, setViewEvent] = useState(null);
  
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignedTo: mockUsers[0],
  });

  const [successMessage, setSuccessMessage] = useState('');

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Calendar logic
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const handleDateClick = (day) => {
    const formattedDate = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(formattedDate);
    setForm({ ...form, title: '', description: '' });
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!selectedDate) return;
    
    const newEvent = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      date: selectedDate,
      assignedTo: form.assignedTo
    };
    
    setEvents(prev => [newEvent, ...prev]);
    showSuccess('Event added successfully!');
    setForm({ title: '', description: '', assignedTo: mockUsers[0] });
    setSelectedDate(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(prev => prev.filter(ev => ev.id !== id));
    }
  };

  const handleEdit = (ev) => {
    alert(`Editing Event: ${ev.title}\n(Full edit form will open here)`);
  };

  const handleView = (ev) => {
    setViewEvent(ev);
  };

  const renderTable = (data) => (
    <div className="data-table-container" style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #e5e7eb' }}>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Event Title</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Date</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Assigned To</th>
            <th style={{ padding: '14px 16px', textAlign: 'center', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#6b7280' }}>No events found.</td>
            </tr>
          ) : data.map(ev => (
            <tr key={ev.id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s', ':hover': {background: '#f9fafb'} }}>
              <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '500' }}>
                <div>{ev.title}</div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>{ev.description}</div>
              </td>
              <td style={{ padding: '14px 16px', color: '#4b5563', fontWeight: '500' }}>{ev.date}</td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{ev.assignedTo}</td>
              <td style={{ padding: '14px 16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button onClick={() => handleView(ev)} style={{ background: '#e0e7ff', color: '#4338ca', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="View Details"><Eye size={16} /></button>
                <button onClick={() => handleEdit(ev)} style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Edit"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(ev.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Delete"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="calendar-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActiveTab('calendar')}
          style={{ padding: '12px 24px', background: activeTab === 'calendar' ? 'var(--primary)' : 'transparent', color: activeTab === 'calendar' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <CalendarIcon size={18} /> Calendar View
        </button>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ padding: '12px 24px', background: activeTab === 'all' ? 'var(--primary)' : 'transparent', color: activeTab === 'all' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <List size={18} /> All Events
        </button>
        <button 
          onClick={() => setActiveTab('mine')}
          style={{ padding: '12px 24px', background: activeTab === 'mine' ? 'var(--primary)' : 'transparent', color: activeTab === 'mine' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <UserCheck size={18} /> Assigned to me
        </button>
      </div>

      <div className="page-content">
        {activeTab === 'calendar' && (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            
            {/* Left Side: Calendar Grid */}
            <div style={{ flex: '1', background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <button onClick={prevMonth} style={{ background: '#f3f4f6', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}><ChevronLeft size={20} /></button>
                <h3 style={{ fontSize: '18px', color: '#1f2937' }}>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h3>
                <button onClick={nextMonth} style={{ background: '#f3f4f6', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}><ChevronRight size={20} /></button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', textAlign: 'center', marginBottom: '10px' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} style={{ fontWeight: '600', color: '#6b7280', fontSize: '14px' }}>{d}</div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} style={{ padding: '15px', background: 'transparent' }}></div>
                ))}
                
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const formattedDate = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const dayEvents = events.filter(e => e.date === formattedDate);
                  const isSelected = selectedDate === formattedDate;

                  return (
                    <div 
                      key={day} 
                      onClick={() => handleDateClick(day)}
                      style={{ 
                        padding: '10px', 
                        minHeight: '80px', 
                        background: isSelected ? '#e0e7ff' : '#f9fafb', 
                        border: isSelected ? '2px solid #6366f1' : '1px solid #e5e7eb', 
                        borderRadius: '8px', 
                        cursor: 'pointer',
                        transition: '0.2s',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <span style={{ fontWeight: '600', color: isSelected ? '#4338ca' : '#374151', alignSelf: 'flex-end', marginBottom: '5px' }}>{day}</span>
                      {dayEvents.map((ev, idx) => (
                        <div key={idx} style={{ background: '#3b82f6', color: 'white', fontSize: '10px', padding: '2px 4px', borderRadius: '4px', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Add Form when Date is selected */}
            <div style={{ width: '350px', background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', position: 'sticky', top: '20px' }}>
              <h3 style={{ marginBottom: '15px', color: '#1f2937' }}>
                {selectedDate ? `Add Event on ${selectedDate}` : 'Select a date to add an event'}
              </h3>
              
              {successMessage && (
                <div style={{ padding: '10px', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '15px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                  <CheckCircle size={16} /> {successMessage}
                </div>
              )}

              {selectedDate ? (
                <form onSubmit={handleAddEvent} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500', color: '#374151' }}>Event Title</label>
                    <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} placeholder="E.g. Meeting with Client" required />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500', color: '#374151' }}>Description</label>
                    <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', minHeight: '60px' }} placeholder="Notes..." required></textarea>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500', color: '#374151' }}>Assign To</label>
                    <select value={form.assignedTo} onChange={e => setForm({...form, assignedTo: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}>
                      <option value="Everyone">Everyone</option>
                      {mockUsers.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    <PlusCircle size={18} /> Save Event
                  </button>
                  <button type="button" onClick={() => setSelectedDate(null)} style={{ background: '#f3f4f6', color: '#4b5563', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer' }}>
                    Cancel
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
                  <CalendarIcon size={48} style={{ marginBottom: '15px', opacity: 0.5 }} />
                  <p>Click any day on the calendar to schedule an event or task.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {activeTab === 'all' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>All Calendar Events ({events.length})</h2>
            {renderTable(events)}
          </div>
        )}

        {activeTab === 'mine' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>My Events ({events.filter(e => e.assignedTo === currentUser || e.assignedTo === 'Everyone').length})</h2>
            {renderTable(events.filter(e => e.assignedTo === currentUser || e.assignedTo === 'Everyone'))}
          </div>
        )}
      </div>

      <ViewModal 
        isOpen={!!viewEvent} 
        onClose={() => setViewEvent(null)} 
        title="Event Details" 
        data={viewEvent || {}} 
      />
    </div>
  );
};

export default CalendarApp;
