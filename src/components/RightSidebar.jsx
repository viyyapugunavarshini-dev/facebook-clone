import './RightSidebar.css'

const contacts = [
  { id: 1, name: 'Sarah Martinez', avatar: 'S', bg: 'linear-gradient(135deg, #f09433, #dc2743)', online: true },
  { id: 2, name: 'Mike Thompson', avatar: 'M', bg: 'linear-gradient(135deg, #43b89c, #27ae60)', online: true },
  { id: 3, name: 'Amy Kim', avatar: 'A', bg: 'linear-gradient(135deg, #e96cff, #9b59b6)', online: false },
  { id: 4, name: 'Ryan Lee', avatar: 'R', bg: 'linear-gradient(135deg, #667eea, #764ba2)', online: true },
  { id: 5, name: 'Chris Johnson', avatar: 'C', bg: 'linear-gradient(135deg, #f7971e, #ffd200)', online: false },
  { id: 6, name: 'Laura Smith', avatar: 'L', bg: 'linear-gradient(135deg, #11998e, #38ef7d)', online: true },
]

function RightSidebar() {
  return (
    <aside className="right-sidebar">

      {/* Sponsored */}
      <div className="section-title">Sponsored</div>
      <div className="sponsored">
        <div className="sponsored-img">☕</div>
        <div className="sponsored-info">
          <div className="sponsored-name">Morning Blend Coffee</div>
          <div className="sponsored-domain">morningblend.com</div>
          <div className="sponsored-desc">Premium coffee delivered to your door. First bag free!</div>
        </div>
      </div>

      <div className="divider" />

      {/* Birthday */}
      <div className="birthday">
        <span className="birthday-icon">🎂</span>
        <span><strong>Ryan Lee</strong> and <strong>2 others</strong> have birthdays today.</span>
      </div>

      <div className="divider" />

      {/* Contacts */}
      <div className="section-title">
        Contacts
        <div className="section-icons">
          <button>🔍</button>
          <button>⋯</button>
        </div>
      </div>

      {contacts.map(contact => (
        <div key={contact.id} className="contact-item">
          <div className="contact-avatar-wrap">
            <div
              className="contact-avatar"
              style={{ background: contact.bg }}
            >
              {contact.avatar}
            </div>
            {contact.online && <div className="online-dot" />}
          </div>
          <span>{contact.name}</span>
        </div>
      ))}

    </aside>
  )
}

export default RightSidebar