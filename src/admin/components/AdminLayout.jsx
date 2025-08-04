import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import '../admin-styles.css';

function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Fermer le dropdown quand on clique à l'extérieur
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    // Logique de déconnexion
    localStorage.removeItem('adminToken');
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const menuItems = [
    { icon: 'fa-tachometer-alt', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: 'fa-plane', label: 'Voyages', path: '/admin/voyages' },
    { icon: 'fa-hotel', label: 'Hébergements', path: '/admin/hebergements' },
    { icon: 'fa-calendar-check', label: 'Réservations', path: '/admin/reservations' },
    { icon: 'fa-users', label: 'Clients', path: '/admin/clients' },
    { icon: 'fa-star', label: 'Avis', path: '/admin/avis' },
    { icon: 'fa-chart-bar', label: 'Statistiques', path: '/admin/statistiques' }
  ];

  return (
    <div className="admin-wrapper">
      {/* Sidebar */}
      <nav className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="d-flex align-items-center justify-content-center">
            <div className="text-center">
              <i className="fa fa-plane text-warning fs-2 mb-2"></i>
              {!sidebarCollapsed && (
                <>
                  <h4 className="text-white mb-0 fw-bold">Tourist Travel</h4>
                  <small className="text-light opacity-75">Dashboard Admin</small>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="sidebar-menu">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <i className={`fa ${item.icon} me-3`}></i>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <div className={`admin-content ${sidebarCollapsed ? 'expanded' : ''}`}>
        {/* Top Navigation */}
        <nav className="admin-topbar">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <button
                className="btn btn-link text-primary p-0 me-3 border-0"
                onClick={toggleSidebar}
                type="button"
                title={sidebarCollapsed ? 'Développer la sidebar' : 'Réduire la sidebar'}
              >
                <i className="fa fa-bars fs-5"></i>
              </button>
              <h5 className="mb-0 text-dark">Administration Tourist Travel</h5>
            </div>

            <div className="d-flex align-items-center">
              <div className="dropdown" ref={dropdownRef}>
                <button
                  className="btn btn-link dropdown-toggle text-dark border-0"
                  type="button"
                  onClick={toggleDropdown}
                >
                  <i className="fa fa-user-circle me-2"></i>
                  <span className="d-none d-md-inline">Administrateur</span>
                </button>
                <ul className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`} style={{ display: dropdownOpen ? 'block' : 'none' }}>
                  <li><Link className="dropdown-item" to="/admin/profile">
                    <i className="fa fa-user me-2"></i>
                    Mon Profil
                  </Link></li>
                  <li><Link className="dropdown-item" to="/admin/parametres">
                    <i className="fa fa-cog me-2"></i>
                    Paramètres
                  </Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button 
                    className="dropdown-item text-danger" 
                    onClick={handleLogout} 
                    type="button"
                  >
                    <i className="fa fa-sign-out-alt me-2"></i>
                    Déconnexion
                  </button></li>
                </ul>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <div className="admin-page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
