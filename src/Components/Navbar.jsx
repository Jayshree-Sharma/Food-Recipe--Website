

// import React from 'react';
// import logo from '../assets/i1.jpg';
// import { Link } from 'react-router-dom';

// export const Navbar = ({ searchQuery, onSearch }) => {
//   return (
//     <header>
//       <div className="container">
//         <div className="grid navbar-grid">
//           {/* Logo Section */}
//           <div className="logo">
//             <img src={logo} alt="logo" />
//             <p className="name">FoodRecipe</p>
//           </div>

//           {/* Navigation Links + Search + Auth */}
//           <div className="nav-wrapper">
//             {/* Navigation */}
//             <nav>
//               <ul className="nav-links" style={{ display: 'flex', gap: '20px' }}>
//                 <li><Link to="/">About Us</Link></li>
//                 <li><Link to="/all">ALL</Link></li>
//                 <li><Link to="/indianfood">Indian Food</Link></li>
//                 <li><Link to="/mexiconfood">Mexicon Food</Link></li>
//                 <li><Link to="/italianfood">Italian Food</Link></li>
//                 <li><Link to="/koreanfood">Korean Food</Link></li>
//                 <li><Link to="/foodquiz">🧩 Quiz</Link></li> {/* 🧩 Mini Game/Quiz link */}
//               </ul>
//             </nav>

//             {/* Search Bar */}
//             <form className="search-form" onSubmit={(e) => e.preventDefault()}>
//               <input
//                 type="text"
//                 placeholder="Search dish..."
//                 value={searchQuery}
//                 onChange={(e) => onSearch(e.target.value)}
//                 className="search-input"
//               />
//             </form>

//             {/* Auth Buttons */}
//             <div className="auth-buttons" style={{ display: 'flex', gap: '15px' }}>
//               <Link to="/signup">
//                 <button className="btn-signup">Sign Up</button>
//               </Link>
//               <Link to="/login">
//                 <button className="btn-login">Login</button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };
import React, { useState } from 'react';
import './Navbar.css';
import logo from '../assets/i1.jpg';
import { Link } from 'react-router-dom';

export const Navbar = ({ searchQuery, onSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <img src={logo} alt="logo" />
          <p className="navbar-name">FoodRecipe</p>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleMenu}>
          <div className={menuOpen ? 'bar rotate1' : 'bar'}></div>
          <div className={menuOpen ? 'bar fade' : 'bar'}></div>
          <div className={menuOpen ? 'bar rotate2' : 'bar'}></div>
        </div>

        {/* Right Side */}
        <div className={`navbar-right ${menuOpen ? 'open' : ''}`}>
          <nav className="navbar-links">
            <Link to="/">About Us</Link>
            <Link to="/all">All</Link>
            <Link to="/indianfood">Indian</Link>
            <Link to="/mexiconfood">Mexican</Link>
            <Link to="/italianfood">Italian</Link>
            <Link to="/koreanfood">Korean</Link>
            <Link to="/foodquiz">🧩 Quiz</Link>
          </nav>

          <form className="navbar-search" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Search dish..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
            />
          </form>

          <div className="navbar-auth">
            <Link to="/signup"><button className="signup-btn">Sign Up</button></Link>
            <Link to="/login"><button className="login-btn">Login</button></Link>
          </div>
        </div>
      </div>
    </header>
  );
};
