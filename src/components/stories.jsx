import './Stories.css'

const stories = [
  { id: 1, name: 'Sarah', emoji: '🏔️', bg: 'linear-gradient(160deg, #667eea, #764ba2)', avatar: 'S', avatarBg: 'linear-gradient(135deg, #f09433, #dc2743)' },
  { id: 2, name: 'Mike', emoji: '🏃', bg: 'linear-gradient(160deg, #f7971e, #ffd200)', avatar: 'M', avatarBg: 'linear-gradient(135deg, #43b89c, #27ae60)' },
  { id: 3, name: 'Amy', emoji: '🍝', bg: 'linear-gradient(160deg, #11998e, #38ef7d)', avatar: 'A', avatarBg: 'linear-gradient(135deg, #e96cff, #9b59b6)' },
  { id: 4, name: 'Ryan', emoji: '🎮', bg: 'linear-gradient(160deg, #e96cff, #4a00e0)', avatar: 'R', avatarBg: 'linear-gradient(135deg, #f09433, #e41e3f)' },
]

function Stories() {
  return (
    <div className="stories">
      {/* Add Story Card */}
      <div className="story-card add-story">
        <div className="add-story-top">
          <div className="add-story-avatar">J</div>
        </div>
        <div className="add-story-bottom">
          <div className="add-story-icon">+</div>
          <span>Create Story</span>
        </div>
      </div>

      {/* Story Cards */}
      {stories.map(story => (
        <div
          key={story.id}
          className="story-card"
          style={{ background: story.bg }}
        >
          <div
            className="story-avatar"
            style={{ background: story.avatarBg }}
          >
            {story.avatar}
          </div>
          <div className="story-emoji">{story.emoji}</div>
          <div className="story-name">{story.name}</div>
        </div>
      ))}
    </div>
  )
}

export default Stories