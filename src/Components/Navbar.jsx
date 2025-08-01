import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#2E4973', height:'80px' }}>
        <div className="container-fluid">
          <a className="navbar-brand" href="#" style={{ marginLeft: '60px', color: '#fff' }}>MindMate</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0" style={{ marginRight: '70px' }}>
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/" style={{ color: '#fff' }}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about" style={{ color: '#fff' }}>About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/features" style={{ color: '#fff' }}>Features</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/faqs" style={{ color: '#fff' }}>FAQs</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact" style={{ color: '#fff' }}>Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar


