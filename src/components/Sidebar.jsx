import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Boxes, Contact, Home, Info, LogOut, PackagePlus, Package } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
  { to: '/inventory', label: 'Inventory', icon: <Boxes size={18} /> },
  { to: '/add-item', label: 'Add Item', icon: <PackagePlus size={18} /> },
  { to: '/reports', label: 'Reports', icon: <BarChart3 size={18} /> },
  { to: '/about', label: 'About', icon: <Info size={18} /> },
  { to: '/contact', label: 'Contact', icon: <Contact size={18} /> }
];

function Sidebar() {
  const navigate = useNavigate();
  return (
    <aside className="sidebar">
      <div className="brand">
        <Package className="brand-icon" />
        <span>Quick Inventory</span>
      </div>

      <nav className="menu">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button className="logout-btn" onClick={() => navigate('/login')}>
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
}

export default Sidebar;
