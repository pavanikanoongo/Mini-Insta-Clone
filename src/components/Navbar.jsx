import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); 
        navigate('/login', { replace: true });
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                {/* Reusing login-logo class for consistency, linking to feed */}
                <Link to="/" className="navbar-logo">Mini Insta</Link>
            </div>
            
            <div className="navbar-right">
                {isAuthenticated ? (
                    <>
                        {/* Link to Create Post Page */}
                        <Link to="/create" className="navbar-link">Create</Link>
                        
                        {/* Link to Profile Page */}
                        <Link to={`/profile/${user?.username}`} className="navbar-link">
                            Profile
                        </Link>
                        
                        {/* Welcome text */}
                        <span className="navbar-welcome">
                            Welcome, {user?.username}
                        </span>
                        
                        {/* Logout Button */}
                        <button onClick={handleLogout} className="navbar-logout-button">
                            Logout
                        </button>
                    </>
                ) : (
                    // Show a link to login/signup if not authenticated
                    <>
                        <Link to="/login" className="navbar-link">Login</Link>
                        <Link to="/signup" className="navbar-link">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;