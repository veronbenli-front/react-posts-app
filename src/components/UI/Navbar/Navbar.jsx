import React from 'react'
import { Link } from 'react-router-dom';
import MyButton from '../button/MyButton';
import { useContext } from 'react';
import { AuthContext } from '../../../context';

const Navbar = () => {
    const { isAuth, setIsAuth } = useContext(AuthContext);

    const logout = () => {
        setIsAuth(false);
        localStorage.removeItem('auth');
    };

    return (
        <>

            <div className="navbar">
                {isAuth ?
                    <>
                        <Link to="/about" className="navbar__link">About</Link>
                        <Link to="/posts" className="navbar__link">Posts</Link>
                        <MyButton className="navbar__link" style={{ fontSize: '16pt' }} onClick={logout}>Logout</MyButton>
                    </>
                    :
                    <>
                        <input type='button' disabled className="navbar__link" value="About" />
                        <input type='button' disabled className="navbar__link" value="Posts" />
                    </>
                }
            </div>
        </>
    )
}

export default Navbar
