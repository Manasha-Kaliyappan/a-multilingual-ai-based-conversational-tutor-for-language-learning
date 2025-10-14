import React, { useState } from 'react';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
navigate('/dashboard', { replace: true });
    } catch (error) {
      alert(error.message);
    }
  };

  // const handleForgotPassword = async () => {
  //   if (!email) {
  //     alert('Please enter your email first');
  //     return;
  //   }
  //   try {
  //     await sendPasswordResetEmail(auth, email);
  //     alert('Password reset email sent! Check your inbox.');
  //   } catch (error) {
  //     alert(error.message);
  //   }
  // };
  const handleForgotPassword = async () => {
  if (!email) {
    setToast({ show: true, message: 'Please enter your email first', type: 'error' });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    setToast({ show: true, message: 'Password reset email sent!', type: 'success' });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  } catch (error) {
    setToast({ show: true, message: error.message, type: 'error' });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  }
};

  return (
    <div className="login-wrapper">
      {toast.show && (
  <div className={`toast ${toast.type}`}>
    <div className="toast-inner">
      <span className="tick">✔</span>
      <span className="toast-message">{toast.message}</span>
    </div>
  </div>
)}


      {/* LEFT SIDE */}
      <div className="logo-container">
  <img src="images/TalkTide logo.png" alt="TalkTide Logo" className="logo-img" />
  <span className="logo-text">TalkTide</span>
</div>

      <div className="login-left">
        <img 
          src="images/Person.png" 
          alt="Learn Languages" 
          className="login-left-img" 
        />
        <h1 className="animated-text">Speak. Connect. Explore.</h1>
        <p className="sub-text">
          Join thousands of learners. Practice languages, unlock opportunities, and discover new cultures.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        <button onClick={handleForgotPassword} className="forgot-btn">
          Forgot Password?
        </button>

        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
