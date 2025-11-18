// import React from 'react'
// import heroImg from '../assets/hero.jpg'
// import airplaneImg from '../assets/airplane.jpg'
// import { Link } from 'react-router-dom'

// export default function HomePage(){
//   return (
//     <div className="app-container">
//       <div className="hero" role="region" aria-label="Hero">
//         <div className="hero-left">
//           <h1 className="hero-title">Find your perfect flight — quickly & safely</h1>
//           <p className="hero-sub">Real-time flight search, instant booking confirmations, e-tickets and easy cancellations. Fly smarter with BlueSky Airlines.</p>

//           <div className="hero-ctas">
//             <Link to="/flights" className="btn-main">Search Flights</Link>
//             <Link to="/signup" className="btn-ghost">Create account</Link>
//           </div>

//           <div className="hero-badges">
//             <div className="hero-badge">
//               <div className="title">Best prices</div>
//               <div className="desc">Compare options in one place</div>
//             </div>
//             <div className="hero-badge">
//               <div className="title" style={{ color: 'var(--secondary)' }}>Secure booking</div>
//               <div className="desc">Encrypted payments & e-tickets</div>
//             </div>
//           </div>
//         </div>

//         <div className="hero-image">
//           <img src={heroImg} alt="airplane in sky" />
//         </div>
//       </div>

//       <div style={{ marginTop: 26 }}>
//         <h2 className="section-title">Popular this week</h2>
//         <div className="pop-card">
//           <img src={airplaneImg} alt="route" style={{ width:120, height:70, objectFit:'cover', borderRadius:10 }} />
//           <div>
//             <div style={{ fontWeight:700 }}>New routes — Summer 2025</div>
//             <div className="small-text">Early bird fares available</div>
//           </div>

//           <div style={{ marginLeft: 'auto', display:'flex', gap:10 }}>
//             <div className="small-text">Flexible changes</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
import React from 'react'
import heroImg from '../assets/hero.jpg'
import airplaneImg from '../assets/airplane.jpg'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="app-container">
      <div className="hero-modern">
        <div className="hero-modern-left">
          <h1 className="hero-modern-title">Find your perfect flight — quickly & safely</h1>
          <p className="hero-modern-sub">
            Real-time flight search, instant booking confirmations, e-tickets and easy cancellations.<br />
            Fly smarter with <span style={{ color: "var(--primary)" }}>BlueSky Airlines</span>.
          </p>
          <div className="hero-modern-ctas">
            <Link to="/flights" className="btn btn-main">Search Flights</Link>
            <Link to="/signup" className="btn btn-main btn-secondary">Create Account</Link>
          </div>
          <div className="hero-modern-features">
            <div className="feature-card">
              <div className="feature-title">Best Prices</div>
              <div className="feature-desc">Compare options in one place</div>
            </div>
            <div className="feature-card feature-card-green">
              <div className="feature-title">Secure Booking</div>
              <div className="feature-desc">Encrypted payments & e-tickets</div>
            </div>
          </div>
        </div>
        <div className="hero-modern-right">
          <img src={heroImg} alt="Airplane" className="hero-modern-image" />
        </div>
      </div>

      <div style={{ marginTop: 36 }}>
        <h2 className="section-title">Popular this week</h2>
        <div className="pop-card">
          <img src={airplaneImg} alt="route" style={{ width:120, height:70, objectFit:'cover', borderRadius:10 }} />
          <div>
            <div style={{ fontWeight:700 }}>New routes — Summer 2025</div>
            <div className="small-text">Early bird fares available</div>
          </div>
          <div style={{ marginLeft: 'auto', display:'flex', gap:10 }}>
            <div className="small-text">Flexible changes</div>
          </div>
        </div>
      </div>
    </div>
  )
}