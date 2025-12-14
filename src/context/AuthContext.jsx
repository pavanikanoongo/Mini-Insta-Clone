import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Create the Context object
export const AuthContext = createContext(null);

// Custom hook for easy access to auth context
export const useAuth = () => {
    // We use a custom hook to provide a cleaner way to consume the context.
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

// 2. The Provider Component
export const AuthProvider = ({ children }) => {
    // State to hold the JWT token (persisted in localStorage)
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(null); // Placeholder for user object (username, id)
    const [isLoading, setIsLoading] = useState(true);

    // Placeholder function to simulate successful login
    const login = (jwtToken) => {
        // 1. Store the token in local storage for persistence
        localStorage.setItem('token', jwtToken);
        // 2. Update the state
        setToken(jwtToken);
        // 3. Mock user data (In a real app, you'd decode the JWT or fetch user details)
        setUser({ id: 101, username: 'mock_user' }); 
        
        // Log to confirm action
        console.log('User logged in successfully!');
    };

    const logout = () => {
        // 1. Remove token from storage
        localStorage.removeItem('token');
        // 2. Clear state
        setToken(null);
        setUser(null);
        
        // Log to confirm action
        console.log('User logged out.');
    };
    
    // Effect runs on mount and whenever the token changes
    useEffect(() => {
        // In a real app, this is where you'd validate the token with the backend.
        if (token) {
            // If a token exists, assume user is logged in for now
            setUser({ id: 101, username: 'mock_user' }); 
        } else {
            setUser(null);
        }
        setIsLoading(false); // Finished checking session
    }, [token]);

    // The value exposed to consumers
    const value = {
        token,
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!token, // Convenience boolean
    };

    return (
        <AuthContext.Provider value={value}>
            {/* If the session is loading, we can show a full-screen spinner */}
            {isLoading ? <div>Loading session...</div> : children} 
        </AuthContext.Provider>
    );
};