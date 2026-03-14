import { useState } from 'react'
import './Post.css'

function Post({ post }) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes)

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setLiked(!liked)
  }

  return (
    <div className="card post">
      {/* Header */}
      <div className="post-header">
        <div
          className="post-avatar"
          style={{ background: post.color }}
        >
          {post.avatar}
        </div>
        <div className="post-meta">
          <div className="post-author">{post.name}</div>
          <div className="post-time">{post.time}</div>
        </div>
        <button className="post-menu">···</button>
      </div>

      {/* Text */}
      <div className="post-text">{post.text}</div>

      {/* Image */}
      {post.bg && (
        <div
          className="post-image"
          style={{ background: post.bg }}
        >
          <span>{post.emoji}</span>
        </div>
      )}

      {/* Reactions */}
      <div className="post-reactions">
        <div className="reaction-left">
          <span>👍❤️😮</span>
          <span>{likes.toLocaleString()}</span>
        </div>
        <div className="reaction-right">
          <span>{post.comments} comments</span>
          <span>{post.shares} shares</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="post-actions">
        <button
          className={`post-btn ${liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          👍 {liked ? 'Liked' : 'Like'}
        </button>
        <button className="post-btn">💬 Comment</button>
        <button className="post-btn">↗️ Share</button>
      </div>

      {/* Comment Box */}
      <div className="post-comment-box">
        <div className="comment-avatar">J</div>
        <input
          type="text"
          placeholder="Write a comment..."
          className="comment-input"
        />
      </div>
    </div>
  )
}

export default Post