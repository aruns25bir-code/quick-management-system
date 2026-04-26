import { Menu, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <Menu size={27} />
        <h2>Quick Inventory Management System</h2>
      </div>
    </header>
  );
}

export default Navbar;
