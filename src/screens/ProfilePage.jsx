import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { user } = useAuth();
    
    // --- MOCK DATA ---
    const mockPosts = [
        { id: 1, img: 'https://picsum.photos/300/300?random=1', caption: 'First post mock data.' },
        { id: 2, img: 'https://picsum.photos/300/300?random=2', caption: 'Another great day!' },
        { id: 3, img: 'https://picsum.photos/300/300?random=3', caption: 'Exploring new places.' },
        { id: 4, img: 'https://picsum.photos/300/300?random=4', caption: 'Testing the grid.' },
        { id: 5, img: 'https://picsum.photos/300/300?random=5', caption: 'More content here.' },
    ];
    const mockStats = {
        posts: mockPosts.length,
        followers: 125,
        following: 89,
    };
    // -----------------

    return (
        <div className="main-content">
            <div className="profile-wrapper">
                
                {/* Profile Header and Stats */}
                <header className="profile-header">
                    <div className="profile-avatar">
                        {/* Placeholder for a user avatar */}
                    </div>
                    <div className="profile-info">
                        <h2 className="profile-username">{user?.username || 'Loading...'}</h2>
                        <div className="profile-stats">
                            <span><strong>{mockStats.posts}</strong> posts</span>
                            <span><strong>{mockStats.followers}</strong> followers</span>
                            <span><strong>{mockStats.following}</strong> following</span>
                        </div>
                        {/* Mock Follow Button (will be functional later) */}
                        <button className="profile-edit-button">Edit Profile</button>
                    </div>
                </header>

                {/* User Posts Grid */}
                <div className="post-grid">
                    {mockPosts.map(post => (
                        <div key={post.id} className="post-item">
                            <img src={post.img} alt={post.caption} className="post-image" />
                        </div>
                    ))}
                </div>
                
                {mockPosts.length === 0 && (
                    <div style={{ textAlign: 'center', marginTop: '50px' }}>
                        <p>No posts yet. <Link to="/create" className="login-link">Create one!</Link></p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;