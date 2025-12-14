import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
    // Icons are mocked with text for simplicity; you would use an icon library (e.g., react-icons) here.
    const { id, username, imageUrl, caption, likes, comments } = post;

    return (
        <div className="post-card">
            {/* Header */}
            <div className="post-header">
                <div className="post-avatar"></div>
                <Link to={`/profile/${username}`} className="post-username">
                    {username}
                </Link>
            </div>

            {/* Image */}
            <div className="post-image-container">
                <img src={imageUrl} alt={caption} />
            </div>

            {/* Actions */}
            <div className="post-actions">
                <span className="action-icon">❤️</span>
                <span className="action-icon">💬</span>
                <span className="action-icon">➡️</span>
            </div>

            {/* Footer */}
            <div className="post-footer">
                <p className="post-likes">
                    Liked by **{likes}** others
                </p>
                <p className="post-caption">
                    <Link to={`/profile/${username}`} className="post-username" style={{marginRight: '5px'}}>
                        {username}
                    </Link>
                    {caption}
                </p>
                <p style={{color: '#8e8e8e', marginTop: '5px', cursor: 'pointer'}}>
                    View all {comments} comments
                </p>
            </div>
        </div>
    );
};

export default PostCard;