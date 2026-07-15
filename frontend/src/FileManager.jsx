import React, { useState } from 'react';
import { Upload, FolderPlus, List, UserCheck, CheckCircle, Folder as FolderIcon, FileText, Image as ImageIcon, File, Eye, Edit2, Trash2 } from 'lucide-react';
import ViewModal from './ViewModal';

const mockUsers = ['Admin User', 'Sarah Jenkins', 'New Guy', 'Mike Ross'];
const currentUser = 'Admin User'; // Simulating logged-in user

const FileManager = () => {
  const [activeTab, setActiveTab] = useState('all'); // 'add', 'all', 'mine'
  const [activeAction, setActiveAction] = useState('file'); // 'file' or 'folder'
  
  const [files, setFiles] = useState([
    {
      id: 1,
      name: 'Project Assets',
      type: 'Folder',
      size: '-',
      assignedTo: 'Admin User',
      date: '2026-07-14'
    },
    {
      id: 2,
      name: 'Q3_Financial_Report.pdf',
      type: 'PDF',
      size: '2.4 MB',
      assignedTo: 'Sarah Jenkins',
      date: '2026-07-12'
    },
    {
      id: 3,
      name: 'Client_Logo.png',
      type: 'Image',
      size: '850 KB',
      assignedTo: 'Admin User',
      date: '2026-07-13'
    }
  ]);

  const [successMessage, setSuccessMessage] = useState('');
  const [viewItem, setViewItem] = useState(null);

  const [form, setForm] = useState({
    name: '',
    assignedTo: mockUsers[0],
  });

  const [fileInput, setFileInput] = useState(null);

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileInput(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (activeAction === 'file' && !fileInput) {
      alert('Please select a file to upload.');
      return;
    }
    if (activeAction === 'folder' && !form.name) {
      alert('Please enter a folder name.');
      return;
    }

    let newItem;
    if (activeAction === 'folder') {
      newItem = {
        id: Date.now(),
        name: form.name,
        type: 'Folder',
        size: '-',
        assignedTo: form.assignedTo,
        date: new Date().toISOString().split('T')[0]
      };
    } else {
      // Determine dummy type based on extension
      const ext = fileInput.name.split('.').pop().toLowerCase();
      let type = 'File';
      if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext)) type = 'Image';
      else if (ext === 'pdf') type = 'PDF';
      else if (['doc', 'docx', 'txt'].includes(ext)) type = 'Document';
      else if (['xls', 'xlsx', 'csv'].includes(ext)) type = 'Spreadsheet';

      // Mock size
      const sizeMB = (fileInput.size / (1024 * 1024)).toFixed(2);
      const sizeStr = sizeMB > 1 ? `${sizeMB} MB` : `${(fileInput.size / 1024).toFixed(0)} KB`;

      let previewUrl = null;
      if (type === 'Image') {
        previewUrl = URL.createObjectURL(fileInput);
      }

      newItem = {
        id: Date.now(),
        name: fileInput.name,
        type: type,
        size: sizeStr,
        assignedTo: form.assignedTo,
        date: new Date().toISOString().split('T')[0],
        previewUrl: previewUrl
      };
    }

    setFiles(prev => [newItem, ...prev]);
    showSuccess(activeAction === 'folder' ? 'Folder created successfully!' : 'File uploaded successfully!');
    
    setForm({ name: '', assignedTo: mockUsers[0] });
    setFileInput(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setFiles(prev => prev.filter(f => f.id !== id));
    }
  };

  const handleEdit = (item) => {
    alert(`Editing ${item.type}: ${item.name}\n(Rename or change assignment form will open here)`);
  };

  const handleView = (item) => {
    setViewItem(item);
  };

  const getIconForType = (type) => {
    if (type === 'Folder') return <FolderIcon size={20} color="#eab308" />;
    if (type === 'PDF' || type === 'Document') return <FileText size={20} color="#ef4444" />;
    if (type === 'Image') return <ImageIcon size={20} color="#3b82f6" />;
    return <File size={20} color="#6b7280" />;
  };

  const renderTable = (data) => (
    <div className="data-table-container" style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #e5e7eb' }}>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase', width: '40%' }}>Name</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Size</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Type</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Date</th>
            <th style={{ padding: '14px 16px', textAlign: 'left', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Assigned To</th>
            <th style={{ padding: '14px 16px', textAlign: 'center', color: '#4b5563', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#6b7280' }}>No files or folders found.</td>
            </tr>
          ) : data.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s', ':hover': {background: '#f9fafb'} }}>
              <td style={{ padding: '14px 16px', color: '#1f2937', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '12px' }}>
                {getIconForType(item.type)}
                {item.name}
              </td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{item.size}</td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>
                <span style={{ fontSize: '12px', padding: '4px 10px', background: '#f3f4f6', color: '#374151', borderRadius: '12px', fontWeight: '600' }}>{item.type}</span>
              </td>
              <td style={{ padding: '14px 16px', color: '#4b5563' }}>{item.date}</td>
              <td style={{ padding: '14px 16px', color: '#4b5563', fontWeight: '500' }}>{item.assignedTo}</td>
              <td style={{ padding: '14px 16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button onClick={() => handleView(item)} style={{ background: '#e0e7ff', color: '#4338ca', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="View Details"><Eye size={16} /></button>
                <button onClick={() => handleEdit(item)} style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Edit"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(item.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="Delete"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="file-manager-page">
      <div style={{ display: 'flex', gap: '15px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px', marginBottom: '25px' }}>
        <button 
          onClick={() => setActiveTab('add')}
          style={{ padding: '12px 24px', background: activeTab === 'add' ? 'var(--primary)' : 'transparent', color: activeTab === 'add' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <Upload size={18} /> Upload / Create
        </button>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ padding: '12px 24px', background: activeTab === 'all' ? 'var(--primary)' : 'transparent', color: activeTab === 'all' ? 'white' : '#4b5563', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: '0.2s' }}
        >
          <List size={18} /> All Files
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
            <h2 style={{ marginBottom: '20px', color: '#1f2937' }}>Upload File or Create Folder</h2>
            
            {successMessage && (
              <div style={{ padding: '12px 20px', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '20px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} /> {successMessage}
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <button 
                type="button"
                onClick={() => setActiveAction('file')}
                style={{ flex: 1, padding: '12px', background: activeAction === 'file' ? '#e0e7ff' : '#f3f4f6', color: activeAction === 'file' ? '#4338ca' : '#4b5563', border: activeAction === 'file' ? '1px solid #c7d2fe' : '1px solid #e5e7eb', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: '0.2s' }}
              >
                <Upload size={18} /> Upload File
              </button>
              <button 
                type="button"
                onClick={() => setActiveAction('folder')}
                style={{ flex: 1, padding: '12px', background: activeAction === 'folder' ? '#fef3c7' : '#f3f4f6', color: activeAction === 'folder' ? '#d97706' : '#4b5563', border: activeAction === 'folder' ? '1px solid #fde68a' : '1px solid #e5e7eb', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: '0.2s' }}
              >
                <FolderPlus size={18} /> Create Folder
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {activeAction === 'folder' ? (
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Folder Name</label>
                  <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }} placeholder="Enter folder name" required />
                </div>
              ) : (
                <div style={{ padding: '30px 20px', border: '2px dashed #d1d5db', borderRadius: '8px', textAlign: 'center', background: '#f9fafb' }}>
                  <Upload size={32} color="#9ca3af" style={{ marginBottom: '10px' }} />
                  <p style={{ color: '#6b7280', marginBottom: '15px' }}>{fileInput ? fileInput.name : 'Drag & drop a file or browse'}</p>
                  <label style={{ background: 'var(--primary)', color: 'white', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', display: 'inline-block', fontWeight: '500' }}>
                    Select File
                    <input type="file" onChange={handleFileChange} style={{ display: 'none' }} />
                  </label>
                </div>
              )}

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>Assign Access To</label>
                <select value={form.assignedTo} onChange={e => setForm({...form, assignedTo: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' }}>
                  <option value="Everyone">Everyone</option>
                  {mockUsers.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>

              <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                <CheckCircle size={18} /> {activeAction === 'folder' ? 'Create Folder' : 'Upload File'}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'all' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>All Files & Folders ({files.length})</h2>
            {renderTable(files)}
          </div>
        )}

        {activeTab === 'mine' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>Assigned to Me ({files.filter(f => f.assignedTo === currentUser || f.assignedTo === 'Everyone').length})</h2>
            {renderTable(files.filter(f => f.assignedTo === currentUser || f.assignedTo === 'Everyone'))}
          </div>
        )}
      </div>

      <ViewModal 
        isOpen={!!viewItem} 
        onClose={() => setViewItem(null)} 
        title="File Details" 
        data={viewItem || {}} 
      />
    </div>
  );
};

export default FileManager;
