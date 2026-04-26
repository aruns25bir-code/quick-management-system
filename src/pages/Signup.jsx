import { Link, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';

function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Package className="auth-logo" />
        <h1>Create Account</h1>
        <p>Sign up to get started</p>
        <form onSubmit={handleSignup}>
          <label>Name</label>
          <input type="text" placeholder="Enter your name" required />
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
          <label>Password</label>
          <input type="password" placeholder="Create a password" required />
          <button className="primary-btn" type="submit">Sign Up</button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;
