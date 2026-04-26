import { Link, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Package className="auth-logo" />
        <h1>Welcome Back!</h1>
        <p>Login to your account</p>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />
          <button className="primary-btn" type="submit">Login</button>
        </form>
        <p className="auth-link">Don&apos;t have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}

export default Login;
