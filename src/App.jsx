import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import RightSidebar from './components/RightSidebar'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="layout">
        <Sidebar />
        <Feed />
        <RightSidebar />
      </div>
    </div>
  )
}

export default App