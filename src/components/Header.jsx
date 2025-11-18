// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../hooks/useAuth'

// export default function Header() {
//   const { user, isAuthenticated, logout, userHasRole } = useAuth()
//   const nav = useNavigate()

//   const handleLogout = () => {
//     logout()
//     nav('/')
//   }

//   return (
//     <header className="header">
//       <div className="container nav">
//         <Link to="/" style={{ fontWeight: '700', marginRight: 20 }}>Airline</Link>
//         <Link to="/flights">Flights</Link>
//         {isAuthenticated && <Link to="/bookings">My Bookings</Link>}
//         {isAuthenticated && userHasRole('ROLE_ADMIN') && <Link to="/admin/flights">Admin</Link>}
//         <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
//           {!isAuthenticated ? (
//             <>
//               <Link to="/login">Login</Link>
//               <Link to="/signup" className="btn">Sign up</Link>
//             </>
//           ) : (
//             <>
//               <div style={{ alignSelf: 'center' }}>{user?.username}</div>
//               <button className="btn" onClick={handleLogout}>Logout</button>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   )
// }   
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import logoImg from '../assets/airplane.jpg'

export default function Header() {
  const { user, isAuthenticated, logout, userHasRole } = useAuth()
  const nav = useNavigate()

  const handleLogout = () => {
    logout()
    nav('/')
  }

  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="BlueSky Airlines">
          <img src={logoImg} alt="BlueSky logo" />
          <span>BlueSky Airlines</span>
        </Link>

        <nav className="header-nav" aria-label="Main navigation">
          <ul className="nav" style={{ alignItems: 'center', display: 'flex', gap: 8 }}>
            <li><Link to="/flights" className="nav-link">Flights</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/support" className="nav-link">Support</Link></li>
          </ul>
        </nav>

        <div className="header-search" role="search" aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.8 }}>
            <path d="M21 21l-4.35-4.35" stroke="#0A60FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="11" cy="11" r="5" stroke="#0A60FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <input className="header-search-input" placeholder="Search flights, cities..." />
        </div>

        <div style={{ marginLeft: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/signup" className="btn-main">Sign up</Link>
            </>
          ) : (
            <>
              <div style={{ textAlign: 'right', minWidth: 140 }}>
                <div style={{ fontWeight: 700 }}>{user?.username}</div>
                <div className="small-text">{user?.email}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {userHasRole && userHasRole('ROLE_ADMIN') && <Link to="/admin/flights" className="btn-ghost">Admin</Link>}
                <button className="btn-main" onClick={handleLogout}>Logout</button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
