import './header.css'

export const Header = () => {
    return (
        <header>
            <img className='logo' src="./images/logo.png" alt="" />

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
                <Route path='/works' element={<img className='gif' src="./images/work.gif" alt="" />} />
            </Routes>

            <p className='footer'>©2025 Ishikawa_Koto.</p>
        </header>
    )
}