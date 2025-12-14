import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth(); // Get the login function from context

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // --- MOCK LOGIN LOGIC ---
        if (username === 'test' && password === 'password') {
            const mockToken = 'mock-jwt-token-' + new Date().getTime();
            login(mockToken); 
            navigate('/', { replace: true });
        } else {
            setError('Invalid credentials. Use "test" and "password" to log in.');
        }
    };

    return (
        <div className="main-content">
            {/* Replaced style={styles.container} with className="login-container" */}
            <div className="login-container">
                {/* Replaced style={styles.logo} with className="login-logo" */}
                <h1 className="login-logo">Mini Insta</h1>
                
                {/* Replaced style={styles.form} with className="login-form" */}
                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        type="text"
                        placeholder="Username (use 'test')"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="login-input" // Replaced style={styles.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password (use 'password')"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-input" // Replaced style={styles.input}
                        required
                    />
                    {/* Replaced style={styles.error} with className="login-error" */}
                    {error && <p className="login-error">{error}</p>}
                    
                    {/* Replaced style={styles.button} with className="login-button" */}
                    <button type="submit" className="login-button">Log In</button>
                </form>
                
                {/* Replaced style={styles.signupText} and style={styles.link} */}
                <p className="login-signup-text">
                    Don't have an account? <Link to="/signup" className="login-link">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;