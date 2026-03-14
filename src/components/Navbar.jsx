import SearchIcon from '@mui/icons-material/Search'
import HomeIcon from '@mui/icons-material/Home'
import PeopleIcon from '@mui/icons-material/People'
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo'
import StorefrontIcon from '@mui/icons-material/Storefront'
import MenuIcon from '@mui/icons-material/Menu'
import AddIcon from '@mui/icons-material/Add'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ChatIcon from '@mui/icons-material/Chat'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import './Navbar.css'

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar__left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
          alt="Facebook"
        />
        <div className="navbar__search">
          <SearchIcon fontSize="small" />
          <input placeholder="Search Facebook" type="text" />
        </div>
      </div>

      <div className="navbar__center">
        <div className="navbar__centerItem active">
          <HomeIcon fontSize="large" />
        </div>
        <div className="navbar__centerItem">
          <PeopleIcon fontSize="large" />
        </div>
        <div className="navbar__centerItem">
          <OndemandVideoIcon fontSize="large" />
        </div>
        <div className="navbar__centerItem">
          <StorefrontIcon fontSize="large" />
        </div>
        <div className="navbar__centerItem">
          <MenuIcon fontSize="large" />
        </div>
      </div>

      <div className="navbar__right">
        <div className="nav__profile">
          <AccountCircleIcon />
          <span>You</span>
        </div>
        <div className="navbar__iconBtn"><AddIcon /></div>
        <div className="navbar__iconBtn"><ChatIcon /></div>
        <div className="navbar__iconBtn"><NotificationsIcon /></div>
      </div>
    </div>
  )
}

export default Navbar