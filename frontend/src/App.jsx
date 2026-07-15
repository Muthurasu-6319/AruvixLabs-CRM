import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Landing from './Landing';
import Login from './Login';
import { LayoutDashboard, User, Mail, Briefcase, ClipboardCheck, Folder, Calendar, Users, Archive, FileText, Files, UserPlus, Clock, UserCheck, FileSpreadsheet, CalendarOff, CalendarDays, BarChart2, BarChart, PieChart, MessageSquare, Ticket, Settings, ChevronRight } from 'lucide-react';
import AdminLeads from './AdminLeads';
import Projects from './Projects';
import Tasks from './Tasks';
import FileManager from './FileManager';
import CalendarApp from './CalendarApp';
import Meetings from './Meetings';
import Accounting from './Accounting';
import Invoices from './Invoices';
import SettingsPage from './SettingsPage';
import Quotations from './Quotations';
import UserNotes from './UserNotes';
import Clients from './Clients';
import ClientReports from './ClientReports';
import TeamChat from './TeamChat';
import SupportTickets from './SupportTickets';
import './index.css';

// Mock Data
const mockCustomers = [
  { id: 1, customer_id: 'CUST001', name: 'John Doe', phone: '+1234567890', car_model: 'Tesla Model 3', status: 'Pending' },
  { id: 2, customer_id: 'CUST002', name: 'Jane Smith', phone: '+1987654321', car_model: 'Toyota Camry', status: 'Interested' },
  { id: 3, customer_id: 'CUST003', name: 'Alice Johnson', phone: '+1122334455', car_model: 'Honda Civic', status: 'Converted' },
];

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div style={{width: 32, height: 32, background: 'var(--primary)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{color: 'white', fontSize: 16}}>A</span>
        </div>
        AruvixLabs
      </div>
      <ul className="nav-links" style={{ overflowY: 'auto', paddingBottom: '20px' }}>
        <li><Link to="/" className={`nav-link ${isActive('/')}`}><LayoutDashboard size={20} /> Dashboard</Link></li>
        <li><Link to="/profile" className={`nav-link ${isActive('/profile')}`}><User size={20} /> My Profile</Link></li>
        <li><Link to="/mail" className={`nav-link ${isActive('/mail')}`} style={{ justifyContent: 'space-between' }}><div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Mail size={20} /> Mail Box</div> <ChevronRight size={16} /></Link></li>
        <li><Link to="/projects" className={`nav-link ${isActive('/projects')}`}><Briefcase size={20} /> Projects</Link></li>
        <li><Link to="/tasks" className={`nav-link ${isActive('/tasks')}`}><ClipboardCheck size={20} /> Tasks</Link></li>
        <li><Link to="/files" className={`nav-link ${isActive('/files')}`}><Folder size={20} /> File Manager</Link></li>
        <li><Link to="/calendar" className={`nav-link ${isActive('/calendar')}`}><Calendar size={20} /> Calendar</Link></li>
        <li><Link to="/meetings" className={`nav-link ${isActive('/meetings')}`}><Users size={20} /> Meetings</Link></li>
        <li><Link to="/accounting" className={`nav-link ${isActive('/accounting')}`}><Archive size={20} /> Accounting</Link></li>
        <li><Link to="/invoices" className={`nav-link ${isActive('/invoices')}`}><FileText size={20} /> Invoices</Link></li>
        <li><Link to="/quotes" className={`nav-link ${isActive('/quotes')}`}><Files size={20} /> Quotes</Link></li>
        <li><Link to="/leads" className={`nav-link ${isActive('/leads')}`}><UserPlus size={20} /> Leads</Link></li>
        <li><Link to="/staff-attendance" className={`nav-link ${isActive('/staff-attendance')}`}><Clock size={20} /> Staff Attendance</Link></li>
        <li><Link to="/my-attendance" className={`nav-link ${isActive('/my-attendance')}`}><UserCheck size={20} /> My Attendance</Link></li>
        <li><Link to="/user-notes" className={`nav-link ${isActive('/user-notes')}`}><FileSpreadsheet size={20} /> User Notes</Link></li>
        <li><Link to="/user-management" className={`nav-link ${isActive('/user-management')}`}><Users size={20} /> User Management</Link></li>
        <li><Link to="/clients" className={`nav-link ${isActive('/clients')}`}><Users size={20} /> Clients / Customers</Link></li>
        <li><Link to="/my-leave" className={`nav-link ${isActive('/my-leave')}`}><CalendarOff size={20} /> My Leave Requests</Link></li>
        <li><Link to="/leave-management" className={`nav-link ${isActive('/leave-management')}`}><CalendarDays size={20} /> Leave Management</Link></li>
        <li><Link to="/my-reports" className={`nav-link ${isActive('/my-reports')}`}><BarChart2 size={20} /> My Reports</Link></li>
        <li><Link to="/staff-reports" className={`nav-link ${isActive('/staff-reports')}`}><BarChart size={20} /> Staff Reports</Link></li>
        <li><Link to="/client-reports" className={`nav-link ${isActive('/client-reports')}`}><PieChart size={20} /> Client Reports</Link></li>
        <li><Link to="/team-chat" className={`nav-link ${isActive('/team-chat')}`}><MessageSquare size={20} /> Team Chat</Link></li>
        <li><Link to="/support" className={`nav-link ${isActive('/support')}`}><Ticket size={20} /> Support Ticket</Link></li>
        <li style={{marginTop: '20px'}}><Link to="/settings" className={`nav-link ${isActive('/settings')}`}><Settings size={20} /> Settings</Link></li>
      </ul>
    </aside>
  );
};

const Header = () => (
  <header className="header">
    <h2>Welcome back, Admin</h2>
    <div className="user-profile">
      <div style={{width: 32, height: 32, borderRadius: '50%', background: '#3b82f6'}}></div>
      <span>Admin User</span>
    </div>
  </header>
);

const Dashboard = () => (
  <div>
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Total Customers</span>
        <span className="stat-value">1,245</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pending Leads</span>
        <span className="stat-value">432</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Interested</span>
        <span className="stat-value">89</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Converted</span>
        <span className="stat-value">34</span>
      </div>
    </div>
    
    <h3>Recent Leads</h3>
    <br/>
    <div className="data-table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Car Model</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {mockCustomers.map(c => (
            <tr key={c.id}>
              <td>{c.customer_id}</td>
              <td>{c.name}</td>
              <td>{c.phone}</td>
              <td>{c.car_model}</td>
              <td>
                <span className={`badge ${c.status.toLowerCase()}`}>{c.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const DummyPage = ({ title, columns, data, stats }) => (
  <div>
    <h2 style={{ marginBottom: '24px' }}>{title}</h2>
    {stats && (
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <span className="stat-label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
          </div>
        ))}
      </div>
    )}
    {data && columns && (
      <div className="data-table-container">
        <table>
          <thead>
            <tr>
              {columns.map((c, i) => <th key={i}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => {
                  let badgeClass = "";
                  if (typeof cell === 'string') {
                    const lower = cell.toLowerCase();
                    if (['active', 'approved', 'paid', 'converted', 'completed', 'delivered'].includes(lower)) badgeClass = "badge converted";
                    else if (['pending', 'in progress', 'scheduled', 'unread', 'open'].includes(lower)) badgeClass = "badge pending";
                    else if (['overdue', 'rejected', 'cancelled', 'late', 'absent'].includes(lower)) badgeClass = "badge"; // using default badge with no bg, or we could just render text
                  }
                  return (
                    <td key={j}>
                      {badgeClass ? <span className={badgeClass}>{cell}</span> : cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

const pageConfigs = {
  profile: {
    title: "My Profile",
    stats: [{label: "Role", value: "Administrator"}, {label: "Department", value: "Management"}, {label: "Joined", value: "Jan 2024"}],
    columns: ["Field", "Information"],
    data: [["Full Name", "Admin User"], ["Email", "admin@aruvixlabs.com"], ["Phone", "+1 234 567 890"], ["Location", "New York, USA"]]
  },
  mail: {
    title: "Mail Box",
    stats: [{label: "Unread", value: "12"}, {label: "Drafts", value: "3"}, {label: "Sent", value: "845"}],
    columns: ["Sender", "Subject", "Date", "Status"],
    data: [
      ["John Doe", "Project Update", "Oct 24", "New"],
      ["Jane Smith", "Invoice #1024", "Oct 23", "Read"],
      ["System", "Weekly Report", "Oct 22", "Read"]
    ]
  },
  projects: {
    // This is replaced by the custom Projects component
  },
  tasks: {
    // This is replaced by the custom Tasks component
  },
  files: {
    // This is replaced by the custom FileManager component
  },
  calendar: {
    // This is replaced by the custom CalendarApp component
  },
  invoices: {
    title: "Invoices",
    stats: [{label: "Total Unpaid", value: "$14,500"}, {label: "Overdue", value: "$2,100"}, {label: "Drafts", value: "4"}],
    columns: ["Invoice #", "Client", "Amount", "Status"],
    data: [
      ["INV-2024-001", "TechCorp", "$5,000", "Paid"],
      ["INV-2024-002", "StartupInc", "$2,100", "Overdue"],
      ["INV-2024-003", "LocalBiz", "$3,500", "Pending"]
    ]
  },
  "staff-attendance": {
    title: "Staff Attendance",
    stats: [{label: "Present", value: "42"}, {label: "Absent", value: "3"}, {label: "On Leave", value: "5"}],
    columns: ["Employee", "Date", "Check In", "Check Out", "Status"],
    data: [
      ["Sarah Jenkins", "Today", "08:55 AM", "N/A", "Present"],
      ["Mike Ross", "Today", "09:15 AM", "N/A", "Late"],
      ["Tom Hanks", "Today", "N/A", "N/A", "Absent"]
    ]
  },
  "my-attendance": {
    title: "My Attendance",
    stats: [{label: "Present Days", value: "18"}, {label: "Late Days", value: "1"}, {label: "Working Hours", value: "142 hrs"}],
    columns: ["Date", "Check In", "Check Out", "Total Hours"],
    data: [
      ["Oct 24", "09:00 AM", "06:05 PM", "9h 5m"],
      ["Oct 23", "08:55 AM", "06:00 PM", "9h 5m"],
      ["Oct 22", "09:15 AM", "06:30 PM", "9h 15m"]
    ]
  },
  "my-attendance": {
    title: "User Management",
    stats: [{label: "Total Users", value: "50"}, {label: "Active", value: "48"}, {label: "Pending", value: "2"}],
    columns: ["Name", "Role", "Email", "Status"],
    data: [
      ["Admin User", "Admin", "admin@aruvix.com", "Active"],
      ["Sarah Jenkins", "Manager", "sarah@aruvix.com", "Active"],
      ["New Guy", "Employee", "new@aruvix.com", "Pending"]
    ]
  },
  "my-leave": {
    title: "My Leave Requests",
    stats: [{label: "Available Leaves", value: "12"}, {label: "Taken", value: "8"}, {label: "Pending Approval", value: "1"}],
    columns: ["Leave Type", "From Date", "To Date", "Status"],
    data: [
      ["Sick Leave", "Oct 10", "Oct 11", "Approved"],
      ["Vacation", "Dec 20", "Dec 25", "Pending"],
      ["Casual Leave", "Aug 05", "Aug 05", "Approved"]
    ]
  },
  "leave-management": {
    title: "Leave Management",
    stats: [{label: "Pending Requests", value: "4"}, {label: "Approved Today", value: "1"}, {label: "Staff on Leave", value: "2"}],
    columns: ["Employee", "Leave Type", "Duration", "Status"],
    data: [
      ["Mike Ross", "Sick Leave", "1 Day", "Pending"],
      ["Sarah Jenkins", "Vacation", "5 Days", "Approved"],
      ["Tom Hanks", "Casual Leave", "2 Days", "Rejected"]
    ]
  },
  "my-reports": {
    title: "My Reports",
    stats: [{label: "Generated", value: "15"}, {label: "Scheduled", value: "2"}],
    columns: ["Report Name", "Date Generated", "Format", "Action"],
    data: [
      ["Monthly Sales Performance", "Oct 01", "PDF", "Download"],
      ["Q3 Personal KPIs", "Oct 05", "Excel", "Download"]
    ]
  },
  "staff-reports": {
    title: "Staff Reports",
    stats: [{label: "Total Staff", value: "50"}, {label: "Reports Viewed", value: "120"}],
    columns: ["Report Name", "Department", "Date", "Action"],
    data: [
      ["Engineering Productivity", "Development", "Oct 24", "View"],
      ["Sales Target Achievement", "Sales", "Oct 23", "View"]
    ]
  },
  "staff-reports": {
    title: "Team Chat",
    stats: [{label: "Active Channels", value: "5"}, {label: "Online Members", value: "12"}, {label: "Unread", value: "3"}],
    columns: ["Channel / User", "Last Message", "Time", "Status"],
    data: [
      ["#general", "Don't forget the meeting at 2!", "10:30 AM", "Unread"],
      ["#engineering", "Deployment successful", "Yesterday", "Read"],
      ["Sarah Jenkins", "Can you send me the files?", "09:15 AM", "Unread"]
    ]
  },
  settings: {
    title: "Settings",
    stats: [{label: "System Version", value: "v2.4.1"}, {label: "Last Backup", value: "Today, 02:00 AM"}],
    columns: ["Setting Group", "Description", "Status"],
    data: [
      ["General Preferences", "Timezone, Language, Currency", "Configured"],
      ["Notifications", "Email and Push notification rules", "Active"],
      ["Security", "2FA, Password policies, API Keys", "Strict"]
    ]
  }
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Header />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/leads" element={<AdminLeads />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/files" element={<FileManager />} />
              <Route path="/calendar" element={<CalendarApp />} />
              <Route path="/meetings" element={<Meetings />} />
              <Route path="/accounting" element={<Accounting />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/quotes" element={<Quotations />} />
              <Route path="/user-notes" element={<UserNotes />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/client-reports" element={<ClientReports />} />
              <Route path="/team-chat" element={<TeamChat />} />
              <Route path="/support" element={<SupportTickets />} />
              <Route path="/settings" element={<SettingsPage />} />
              {Object.keys(pageConfigs).filter(p => !['projects', 'tasks', 'files', 'calendar', 'meetings', 'accounting', 'invoices', 'quotes', 'user-notes', 'clients', 'client-reports', 'team-chat', 'settings'].includes(p)).map(path => (
                <Route key={path} path={`/${path}`} element={<DummyPage {...pageConfigs[path]} />} />
              ))}
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
