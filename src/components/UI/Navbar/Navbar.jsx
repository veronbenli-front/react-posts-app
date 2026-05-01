import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="navbar">
            <Link to="/about" className="navbar__link">About</Link>
            <Link to="/posts" className="navbar__link">Posts</Link>
        </div>
    )
}

export default Navbar