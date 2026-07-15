import React, { useState } from 'react';
import { PlusCircle, List, CheckCircle, FileText, Plus, Trash2, Eye, Edit2 } from 'lucide-react';
import ViewModal from './ViewModal';

const mockClients = ['TechCorp (Alice Johnson)', 'StartupInc (Bob Smith)', 'LocalBiz (Charlie Brown)'];

const Quotations = () => {
  const [activeTab, setActiveTab] = useState('add');
  const [quotations, setQuotations] = useState([
    {
      id: 1,
      quoteNo: 'QT-2026-001',
      client: 'MegaCorp (Jane Doe)',
      items: [{ name: 'Custom CRM Development', count: 1, amount: 5000 }, { name: 'Cloud Server Setup', count: 1, amount: 800 }],
      totalAmount: 5800,
      validity: '2026-08-15',
      notes: 'This quotation is valid for 30 days.',
      date: '2026-07-10',
      status: 'Sent'
    }
  ]);

  const [viewQuote, setViewQuote] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [form, setForm] = useState({
    client: mockClients[0],
    items: [{ name: '', count: 1, amount: 0 }],
    validity: '',
    notes: ''
  });

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...form.items];
    newItems[index][field] = value;
    setForm({ ...form, items: newItems });
  };

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { name: '', count: 1, amount: 0 }] });
  };

  const removeItem = (index) => {
    if (form.items.length === 1) return;
    const newItems = form.items.filter((_, i) => i !== index);
    setForm({ ...form, items: newItems });
  };

  const calculateTotal = () => {
    return form.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = calculateTotal();

    const newQuote = {
      id: Date.now(),
      quoteNo: `QT-2026-${String(quotations.length + 1).padStart(3, '0')}`,
      client: form.client,
      items: form.items,
      totalAmount: total,
      validity: form.validity,
      notes: form.notes,
      date: new Date().toISOString().split('T')[0],
      status: 'Draft'
    };

    setQuotations(prev => [newQuote, ...prev]);
    showSuccess('Quotation generated successfully!');
    setForm({
      client: mockClients[0],
      items: [{ name: '', count: 1, amount: 0 }],
      validity: '',
      notes: ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this quotation?')) {
      setQuotations(prev => prev.filter(q => q.id !== id));
    }
  };

  const handleEdit = (q) => {
    alert(`Editing Quotation: ${q.quoteNo}\n(Full edit form will open here)`);
  };

  const handleView = (q) => {
    const itemsText = q.items.map(item => `${item.count}x ${item.name} (₹${item.amount})`).join('\n');
    setViewQuote({
      QuoteNo: q.quoteNo,
      Client: q.client,
      Date: q.date,
      Validity: q.validity,
      Status: q.status,
      TotalAmount: `₹${q.totalAmount}`,
      Items: itemsText,
      Notes: q.notes
    });
  };

  const renderTable = (data) => (
    <div className="data-table-container" style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #e5e7eb' }}>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Quote No</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Client</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Amount</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Validity</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Status</th>
            <th style={{ padding: '14px 16px', textAlign: 'center', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#6b7280' }}>No quotations found.</td>
            </tr>
          ) : data.map(q => (
            <tr key={q.id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s', ':hover': {background: '#f9fafb'} }}>
              <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '600' }}>{q.quoteNo}</td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{q.client}</td>
              <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '600' }}>₹{q.totalAmount}</td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{q.validity}</td>
              <td style={{ padding: '14px 16px' }}>
                <span style={{ fontSize: '12px', padding: '4px 10px', background: q.status === 'Accepted' ? '#d1fae5' : q.status === 'Draft' ? '#f3f4f6' : '#eff6ff', color: q.status === 'Accepted' ? '#065f46' : q.status === 'Draft' ? '#374151' : '#1d4ed8', borderRadius: '12px', fontWeight: '600' }}>{q.status}</span>
              </td>
              <td style={{ padding: '14px 16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button onClick={() => handleView(q)} style={{ background: '#e0e7ff', color: '#4338ca', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="View"><Eye size={16} /></button>
                <button onClick={() => handleEdit(q)} style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Edit"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(q.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Delete"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="quotations-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActiveTab('add')}
          style={{ padding: '12px 24px', background: activeTab === 'add' ? 'var(--primary)' : 'transparent', color: activeTab === 'add' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <PlusCircle size={18} /> Create Quotation
        </button>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ padding: '12px 24px', background: activeTab === 'all' ? 'var(--primary)' : 'transparent', color: activeTab === 'all' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <List size={18} /> All Quotations
        </button>
      </div>

      <div className="page-content">
        {activeTab === 'add' && (
          <div style={{ maxWidth: '800px', background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
            <h2 style={{ marginBottom: '20px', color: '#1f2937', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FileText size={24} color="var(--primary)" /> Generate New Quotation
            </h2>
            
            {successMessage && (
              <div style={{ padding: '12px 20px', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '20px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} /> {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Client</label>
                  <select value={form.client} onChange={e => setForm({...form, client: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}>
                    {mockClients.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Valid Until</label>
                  <input type="date" value={form.validity} onChange={e => setForm({...form, validity: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} required />
                </div>
              </div>

              {/* Items Section */}
              <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                <label style={{ display: 'block', marginBottom: '15px', fontSize: '15px', fontWeight: '600', color: '#1f2937' }}>Quotation Items</label>
                
                {form.items.map((item, index) => (
                  <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'flex-start' }}>
                    <div style={{ flex: 2 }}>
                      <input type="text" value={item.name} onChange={e => handleItemChange(index, 'name', e.target.value)} placeholder="Item Description" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} required />
                    </div>
                    <div style={{ flex: 1 }}>
                      <input type="number" min="1" value={item.count} onChange={e => handleItemChange(index, 'count', e.target.value)} placeholder="Qty/Count" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} required />
                    </div>
                    <div style={{ flex: 1 }}>
                      <input type="number" step="0.01" value={item.amount} onChange={e => handleItemChange(index, 'amount', e.target.value)} placeholder="Total Amount" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} required />
                    </div>
                    <button type="button" onClick={() => removeItem(index)} disabled={form.items.length === 1} style={{ padding: '10px', background: form.items.length === 1 ? '#f3f4f6' : '#fee2e2', color: form.items.length === 1 ? '#9ca3af' : '#dc2626', border: 'none', borderRadius: '6px', cursor: form.items.length === 1 ? 'not-allowed' : 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                  <button type="button" onClick={addItem} style={{ background: '#e0e7ff', color: '#4338ca', padding: '8px 16px', borderRadius: '6px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                    <Plus size={16} /> Add Item
                  </button>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                    Total Est: ₹{calculateTotal().toFixed(2)}
                  </div>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Extra Notes / Remarks</label>
                <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', minHeight: '80px' }} placeholder="Looking forward to working with you..."></textarea>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '14px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
                  <FileText size={18} /> Save Quotation
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'all' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>All Quotations ({quotations.length})</h2>
            {renderTable(quotations)}
          </div>
        )}
      </div>

      <ViewModal 
        isOpen={!!viewQuote} 
        onClose={() => setViewQuote(null)} 
        title="Quotation Details" 
        data={viewQuote || {}} 
      />
    </div>
  );
};

export default Quotations;
