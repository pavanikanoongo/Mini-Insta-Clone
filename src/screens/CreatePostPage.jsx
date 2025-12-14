import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; 

const CreatePostPage = () => {
    const [imageUrl, setImageUrl] = useState('');
    const [caption, setCaption] = useState('');
    const [isPosting, setIsPosting] = useState(false);
    const [message, setMessage] = useState('');
    
    const { user } = useAuth(); // Get user info for context

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsPosting(true);
        setMessage('');

        console.log(`User ${user.username} submitting new post:`, { imageUrl, caption });

        // --- MOCK API CALL SIMULATION ---
        setTimeout(() => {
            setIsPosting(false);
            setMessage('Post successfully created! (Mock)');
            // Clear the form after submission
            setImageUrl('');
            setCaption('');
        }, 1500);
        // --- END MOCK API CALL ---
    };

    return (
        <div className="main-content">
            <div className="login-container" style={{ maxWidth: '500px', padding: '30px' }}>
                <h2 className="login-logo" style={{ fontSize: '30px' }}>Create New Post</h2>
                
                {message && <p style={{ color: 'green', marginBottom: '15px' }}>{message}</p>}

                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        type="url"
                        placeholder="Image URL (e.g., https://picsum.photos/400/300)"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className="login-input"
                        required
                    />
                    <textarea
                        placeholder="Caption..."
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        className="login-input"
                        rows="3"
                        required
                    />
                    
                    <button type="submit" className="login-button" disabled={isPosting}>
                        {isPosting ? 'Posting...' : 'Share Post'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePostPage;