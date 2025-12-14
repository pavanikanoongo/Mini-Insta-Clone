import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignupPage = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        // --- MOCK SIGNUP LOGIC ---
        // In a real app, this is where you'd call the Spring Boot API /signup endpoint
        
        console.log('Mock Signup Data:', { username, email, password });

        // Simulate a successful response after a brief delay
        setTimeout(() => {
            setSuccess(true);
            // Optional: You can automatically redirect to the login page here
            // navigate('/login', { replace: true });
        }, 1000); 
        // --- END MOCK LOGIC ---
    };

    return (
        // Uses the global layout class to center content
        <div className="main-content">
            {/* Reuses the styling established for the login form */}
            <div className="login-container"> 
                <h1 className="login-logo">Mini Insta</h1>
                
                {success ? (
                    // Display success message after form submission
                    <div style={{ padding: '20px' }}>
                        <h2>Account Created!</h2>
                        <p style={{ marginTop: '10px' }}>
                           You can now <Link to="/login" className="login-link">log in</Link>.
                        </p>
                    </div>
                ) : (
                    // Display the actual signup form
                    <form onSubmit={handleSubmit} className="login-form">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="login-input"
                            required
                        />
                         <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="login-input"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="login-input"
                            required
                        />
                        {error && <p className="login-error">{error}</p>}
                        
                        <button type="submit" className="login-button">Sign Up</button>
                    </form>
                )}
                
                {/* Link to Login */}
                <p className="login-signup-text">
                    Already have an account? <Link to="/login" className="login-link">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;