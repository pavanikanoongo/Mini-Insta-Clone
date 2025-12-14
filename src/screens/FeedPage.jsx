import React from 'react';
import { useAuth } from '../context/AuthContext'; 
import PostCard from '../components/PostCard'; // <<< Import PostCard

const FeedPage = () => {
  const { user, isAuthenticated } = useAuth(); 
  
  // --- MOCK FEED DATA ---
  const mockFeedData = [
    { 
        id: 1, 
        username: 'explorer_gal', 
        imageUrl: 'https://picsum.photos/600/600?random=11', 
        caption: 'Sunset hikes are the best way to end the week. Absolutely stunning views today!', 
        likes: 45, 
        comments: 12 
    },
    { 
        id: 2, 
        username: 'foodie_chris', 
        imageUrl: 'https://picsum.photos/600/600?random=22', 
        caption: 'Homemade pasta perfection. Trying out a new pesto recipe!', 
        likes: 120, 
        comments: 35 
    },
    { 
        id: 3, 
        username: 'mock_user', // This is the logged-in user's mock post
        imageUrl: 'https://picsum.photos/600/600?random=33', 
        caption: 'Just testing out this new Mini Insta app! Looks pretty cool.', 
        likes: 5, 
        comments: 2 
    },
  ];

  return (
    <div className="main-content">
      <div className="feed-content-box">
        
        {/* Render the list of posts using the PostCard component */}
        {mockFeedData.map(post => (
            <PostCard key={post.id} post={post} />
        ))}

        {/* Placeholder text for context */}
        <p style={{textAlign: 'center', color: '#8e8e8e', marginTop: '30px'}}>
            --- End of Mock Feed ---
        </p>
        
      </div>
    </div>
  );
};

export default FeedPage;