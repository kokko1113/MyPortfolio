import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './components/home/home'
import { Activity } from './components/activity/activity'
import { About } from './components/about/about'
import { Works } from './components/works/works'
import { useState } from 'react'
import { WorkDetail } from './components/workDetail/workDetail'

function App() {
  const [menuActive, setMenuActive] = useState(false)
  const toHome = () => {
    const a = document.createElement("a")
    a.href = "/"
    a.click()
  }

  const toggleActive = () => {
    setMenuActive(!menuActive)
  }

  return (
    <>
      <BrowserRouter>
        <div className="body">

          <div className={`menu-btn ${menuActive ? 'is-active-line' : ''}`} onClick={() => toggleActive()}>
            <div className="menu-line"></div>
            <div className="menu-line"></div>
            <div className="menu-line"></div>
          </div>

          <header className={menuActive ? 'is-active' : ''}>
            <img className='logo' src="./images/logo.png" alt="" onClick={() => toHome()} />

            <nav>
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/activity">Activity</a>
              <a href="/works">Works</a>
            </nav>

            <Routes>
              <Route path='/' element={<img className='gif' src="./images/activity.gif" alt="" />} />
              <Route path='/about' element={<img className='gif' src="./images/activity.gif" alt="" />} />
              <Route path='/activity' element={<img className='gif' src="./images/activity.gif" alt="" />} />
              <Route path='/works' element={<img className='gif' src="./images/work.gif" alt="" />}/>
            </Routes>

            <p className='footer'>©2025 Ishikawa_Koto.</p>
          </header>

          <div className="content">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/activity' element={<Activity />} />
              <Route path='/works' element={<Works />} />
              <Route path='/works/:name' element={<WorkDetail />} />
            </Routes>
          </div>

        </div>
      </BrowserRouter>
    </>
  )
}

export default App
