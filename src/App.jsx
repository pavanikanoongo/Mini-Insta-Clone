import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import FeedPage from './screens/FeedPage'; 
import LoginPage from './screens/LoginPage';
import SignupPage from './screens/SignUpPage'; 
import Navbar from './components/Navbar';
import CreatePostPage from './screens/CreatePostPage';
import ProfilePage from './screens/ProfilePage';

const ProtectedRoute = ({ children }) => {
    // Get authentication state from the context
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        // Display a simple loading state while checking the user session/token
        return <div style={{padding: '20px', textAlign: 'center'}}>Checking session...</div>;
    }

    if (!isAuthenticated) {
        // If not authenticated (no token), redirect the user to the login page
        // 'replace' prevents the user from going back to the protected page via browser history
        return <Navigate to="/login" replace />; 
    }
    
    // If authenticated, render the children components (the actual page content)
    return children;
};


function App() {
    return (
        // 1. Wrap the entire application with the router
        <Router>
            {/* 2. Wrap all routes with the AuthProvider to make auth state available */}
            <AuthProvider>
                <div className="app-container">
                  <Navbar />
                    <Routes>
                        
                        {/* 3. Public Routes: Accessible to everyone (Login/Signup) */}
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />

                        {/* 4. Protected Routes: Use the ProtectedRoute wrapper */}
                        <Route 
                            path="/" 
                            element={
                                <ProtectedRoute>
                                    <FeedPage />
                                </ProtectedRoute>
                            } 
                        />
                        <Route 
                            path="/create" 
                            element={
                                <ProtectedRoute>
                                    <CreatePostPage />
                                </ProtectedRoute>
                            } 
                        />

                        <Route // <<< ADDED PROFILE PAGE ROUTE
                            path="/profile/:username" 
                            element={
                                <ProtectedRoute>
                                    <ProfilePage />
                                </ProtectedRoute>
                            } 
                        />
                        {/* 5. Fallback Route: Redirects any unknown paths to the main feed */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;