import Stories from './Stories'
import Post from './Post'
import './Feed.css'

const posts = [
  {
    id: 1,
    name: 'Sarah Martinez',
    time: '2h · 🌐',
    avatar: 'S',
    color: 'linear-gradient(135deg, #f09433, #dc2743)',
    text: 'Just got back from an amazing hike in the mountains! The views were absolutely breathtaking 🏔️✨ Sometimes you just need to disconnect from the world and reconnect with nature!',
    emoji: '🏔️',
    bg: 'linear-gradient(160deg, #11998e, #38ef7d, #667eea)',
    likes: 243,
    comments: 48,
    shares: 12,
  },
  {
    id: 2,
    name: 'Mike Thompson',
    time: '5h · 🔒',
    avatar: 'M',
    color: 'linear-gradient(135deg, #43b89c, #27ae60)',
    text: 'Finally finished my first marathon! 🏃‍♂️🎉 6 months of training, early mornings, and sore legs — all worth it! 26.2 miles done!',
    emoji: null,
    bg: null,
    likes: 1200,
    comments: 317,
    shares: 89,
  },
  {
    id: 3,
    name: 'Amy Kim',
    time: 'Yesterday · 🌐',
    avatar: 'A',
    color: 'linear-gradient(135deg, #e96cff, #9b59b6)',
    text: 'Weekend cooking session with the family 🍳❤️ Made homemade pasta from scratch for the first time and it turned out amazing!',
    emoji: '🍝',
    bg: 'linear-gradient(135deg, #f09433, #e6683c)',
    likes: 567,
    comments: 92,
    shares: 34,
  },
]

function Feed() {
  return (
    <main className="feed">
      <Stories />
      <div className="post-box card">
        <div className="post-box-top">
          <div className="post-box-avatar">J</div>
          <input
            type="text"
            placeholder="What's on your mind, John?"
            className="post-box-input"
          />
        </div>
        <div className="post-box-actions">
          <div className="post-action">🎥 Live video</div>
          <div className="post-action">🖼️ Photo/video</div>
          <div className="post-action">😊 Feeling</div>
        </div>
      </div>

      {posts.map(post => (
        <Post key={post.id} post={post} />
      ))}
    </main>
  )
}

export default Feed