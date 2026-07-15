import React, { useState } from 'react';
import AddLeads from './AddLeads';
import AllLeads from './AllLeads';
import { UserPlus, Users } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const AdminLeads = () => {
  const [activePage, setActivePage] = useState('add'); // 'add' or 'all'
  const [leads, setLeads] = useState([]);
  const navigate = useNavigate();

  const addLeads = (newLeads) => {
    setLeads(prev => [...newLeads, ...prev]);
  };

  const handleConvert = (id) => {
    if (window.confirm("Are you sure you want to convert this lead to a client?")) {
      setLeads(prev => {
        const updated = prev.map(lead => lead.id === id ? { ...lead, status: 'Converted' } : lead);
        const convertedLead = updated.find(l => l.id === id);
        if (convertedLead) {
          const existingClients = JSON.parse(localStorage.getItem('crm_clients') || '[]');
          if (!existingClients.find(c => c.id === id)) {
             const newClient = {
               id: convertedLead.id,
               name: convertedLead.name,
               phone: convertedLead.phone,
               email: '',
               location: convertedLead.location,
               source: 'Lead Conversion',
               date: new Date().toISOString().split('T')[0]
             };
             localStorage.setItem('crm_clients', JSON.stringify([newClient, ...existingClients]));
          }
        }
        return updated;
      });
      navigate('/clients');
    }
  };

  return (
    <div className="admin-leads-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActivePage('add')}
          style={{
            padding: '12px 24px', 
            background: activePage === 'add' ? 'var(--primary)' : 'transparent', 
            color: activePage === 'add' ? 'white' : '#4b5563', 
            border: 'none', 
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: '0.2s'
          }}
        >
          <UserPlus size={18} /> Add Leads
        </button>
        <button 
          onClick={() => setActivePage('all')}
          style={{
            padding: '12px 24px', 
            background: activePage === 'all' ? 'var(--primary)' : 'transparent', 
            color: activePage === 'all' ? 'white' : '#4b5563', 
            border: 'none', 
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: '0.2s'
          }}
        >
          <Users size={18} /> All Leads
        </button>
      </div>

      <div className="page-content">
        {activePage === 'add' ? (
          <AddLeads addLeads={addLeads} />
        ) : (
          <AllLeads leads={leads} handleConvert={handleConvert} />
        )}
      </div>
    </div>
  );
};

export default AdminLeads;
