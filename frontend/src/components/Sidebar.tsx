import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  userName?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ userName = 'Ayush Dhanesha' }) => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Nexus', path: '/nexus' },
    { name: 'Intake', path: '/intake' },
    {
      name: 'Services',
      submenu: [
        { name: 'Pre-active', path: '/services/pre-active' },
        { name: 'Active', path: '/services/active' },
        { name: 'Blocked', path: '/services/blocked' },
        { name: 'Closed', path: '/services/closed' },
      ],
    },
    {
      name: 'Invoices',
      submenu: [
        { name: 'Proforma Invoices', path: '/invoices/proforma' },
        { name: 'Final Invoices', path: '/invoices/final' },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-64 bg-slate-950 h-screen text-white flex flex-col border-r border-slate-800">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-indigo-500">Vault</h1>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-sm font-semibold text-white">{userName.split(' ').map(n => n[0]).join('')}</span>
          </div>
          <span className="text-sm font-medium text-slate-200">{userName}</span>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        {menuItems.map((item, index) => (
          <div key={index} className="mb-2">
            {item.path ? (
              <Link
                to={item.path}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive(item.path) 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ) : (
              <div className="w-full text-left px-4 py-2 rounded-lg text-slate-500 font-semibold text-xs uppercase tracking-wider mt-4 mb-2">
                {item.name}
              </div>
            )}
            
            {item.submenu && (
              <div className="ml-4 mt-1 space-y-1 border-l border-slate-800 pl-2">
                {item.submenu.map((subitem, subindex) => (
                  <Link
                    key={subindex}
                    to={subitem.path}
                    className={`block w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${
                      isActive(subitem.path) 
                        ? 'text-indigo-400 font-medium bg-indigo-500/10' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {subitem.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
