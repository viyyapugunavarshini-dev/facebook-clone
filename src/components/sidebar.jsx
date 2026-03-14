import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-link">
        <div className="sidebar-avatar">J</div>
        <span>John Doe</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon yellow">👥</div>
        <span>Friends</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon purple">🕐</div>
        <span>Memories</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon blue">🔖</div>
        <span>Saved</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon blue">👥</div>
        <span>Groups</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon red">📺</div>
        <span>Video</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon green">🏪</div>
        <span>Marketplace</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon yellow">🎮</div>
        <span>Gaming</span>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-section-title">Your Shortcuts</div>
      <div className="sidebar-link">
        <div className="sidebar-icon blue">👨‍💻</div>
        <span>Developers Group</span>
      </div>
      <div className="sidebar-link">
        <div className="sidebar-icon purple">🎵</div>
        <span>Indie Music Lovers</span>
      </div>
    </aside>
  )
}

export default Sidebar