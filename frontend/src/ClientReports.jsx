import React, { useState, useEffect } from 'react';
import { FileText, PlusCircle, List, CheckCircle, ExternalLink, Trash2, Eye, Filter } from 'lucide-react';
import ViewModal from './ViewModal';

const ClientReports = () => {
  const [activeTab, setActiveTab] = useState('add');
  const [clients, setClients] = useState([]);
  const [reports, setReports] = useState([]);
  
  // Form State
  const [form, setForm] = useState({
    client: '',
    title: '',
    category: 'Monthly Performance',
    fileUrl: '',
    notes: ''
  });

  const [filterClient, setFilterClient] = useState('All');
  const [successMessage, setSuccessMessage] = useState('');
  const [viewReport, setViewReport] = useState(null);

  const categories = ['Monthly Performance', 'Project Status', 'Financial Summary', 'Engagement Metrics', 'Other'];

  useEffect(() => {
    // Load clients for the dropdown
    const savedClients = localStorage.getItem('crm_clients');
    if (savedClients) {
      const parsed = JSON.parse(savedClients);
      setClients(parsed);
      if (parsed.length > 0 && !form.client) {
        setForm(prev => ({ ...prev, client: parsed[0].name }));
      }
    }
    
    // Load existing reports
    const savedReports = localStorage.getItem('crm_client_reports');
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('crm_client_reports', JSON.stringify(reports));
  }, [reports]);

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.client) return alert('Please select a client.');

    const newReport = {
      id: Date.now(),
      ...form,
      date: new Date().toISOString().split('T')[0],
      status: 'Delivered'
    };

    setReports(prev => [newReport, ...prev]);
    showSuccess('Client Report generated successfully!');
    setForm(prev => ({ ...prev, title: '', fileUrl: '', notes: '' }));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this report?')) {
      setReports(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleView = (r) => {
    setViewReport({
      'Report Title': r.title,
      'Client': r.client,
      'Category': r.category,
      'Date Generated': r.date,
      'Status': r.status,
      'File Link': r.fileUrl,
      'Additional Notes': r.notes
    });
  };

  const filteredReports = filterClient === 'All' 
    ? reports 
    : reports.filter(r => r.client === filterClient);

  return (
    <div className="client-reports-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActiveTab('add')}
          style={{ padding: '12px 24px', background: activeTab === 'add' ? 'var(--primary)' : 'transparent', color: activeTab === 'add' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <PlusCircle size={18} /> Generate Report
        </button>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ padding: '12px 24px', background: activeTab === 'all' ? 'var(--primary)' : 'transparent', color: activeTab === 'all' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <List size={18} /> View Reports
        </button>
      </div>

      <div className="page-content">
        {successMessage && (
          <div style={{ padding: '12px 20px', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '20px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle size={18} /> {successMessage}
          </div>
        )}

        {activeTab === 'add' && (
          <div style={{ maxWidth: '600px', background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
            <h2 style={{ marginBottom: '20px', color: '#1f2937', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FileText size={24} color="var(--primary)" /> Generate Client Report
            </h2>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Select Client</label>
                <select 
                  value={form.client} 
                  onChange={e => setForm({...form, client: e.target.value})} 
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}
                  required
                >
                  <option value="" disabled>-- Select Client --</option>
                  {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
                {clients.length === 0 && <p style={{fontSize: '12px', color: '#dc2626', marginTop: '5px'}}>No clients available. Please add a client first.</p>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Report Title</label>
                <input 
                  type="text" 
                  value={form.title} 
                  onChange={e => setForm({...form, title: e.target.value})} 
                  placeholder="e.g. Q3 SEO Performance"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} 
                  required 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Category</label>
                <select 
                  value={form.category} 
                  onChange={e => setForm({...form, category: e.target.value})} 
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>File URL (PDF/Excel Link)</label>
                <input 
                  type="url" 
                  value={form.fileUrl} 
                  onChange={e => setForm({...form, fileUrl: e.target.value})} 
                  placeholder="https://docs.google.com/..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} 
                  required 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Notes (Optional)</label>
                <textarea 
                  value={form.notes} 
                  onChange={e => setForm({...form, notes: e.target.value})} 
                  placeholder="Summary of the report findings..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', minHeight: '80px' }}
                ></textarea>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '14px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
                  <FileText size={18} /> Save & Generate Report
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'all' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: 'var(--text-dark)' }}>Client Reports Directory</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '5px 15px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                <Filter size={18} color="#6b7280" />
                <span style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>Filter by Client:</span>
                <select 
                  value={filterClient} 
                  onChange={e => setFilterClient(e.target.value)} 
                  style={{ padding: '6px', border: 'none', outline: 'none', background: 'transparent', fontWeight: '600', color: 'var(--primary)' }}
                >
                  <option value="All">Show All Clients</option>
                  {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
            </div>

            <div className="data-table-container" style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #e5e7eb' }}>
                    <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Report Title</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Client</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Category</th>
                    <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Date Generated</th>
                    <th style={{ padding: '14px 16px', textAlign: 'center', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: '#6b7280' }}>
                        No reports found for the selected filter.
                      </td>
                    </tr>
                  ) : filteredReports.map(r => (
                    <tr key={r.id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s', ':hover': {background: '#f9fafb'} }}>
                      <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '600' }}>{r.title}</td>
                      <td style={{ padding: '14px 16px', color: '#4b5563', fontWeight: '500' }}>{r.client}</td>
                      <td style={{ padding: '14px 16px', color: '#6b7280' }}>
                        <span style={{ padding: '4px 8px', background: '#e0e7ff', color: '#4338ca', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>{r.category}</span>
                      </td>
                      <td style={{ padding: '14px 16px', color: '#4b5563' }}>{r.date}</td>
                      <td style={{ padding: '14px 16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                        <button onClick={() => handleView(r)} style={{ background: '#f3f4f6', color: '#374151', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="View Details"><Eye size={16} /></button>
                        <a href={r.fileUrl} target="_blank" rel="noopener noreferrer" style={{ background: '#d1fae5', color: '#059669', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Open Report Link"><ExternalLink size={16} /></a>
                        <button onClick={() => handleDelete(r.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Delete"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ViewModal 
        isOpen={!!viewReport} 
        onClose={() => setViewReport(null)} 
        title="Report Information" 
        data={viewReport || {}} 
      />
    </div>
  );
};

export default ClientReports;
