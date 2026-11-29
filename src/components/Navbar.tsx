import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {

    // Access authentication state and logout function
    const { isAuthenticated, logout } = useAuth();

    return (
        <header className="site-header">
            <NavLink to="/" className="site-title">
            DIY Spaces
            </NavLink>

            <nav className="navigation">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/blog">Blog</NavLink>

                {/* Render navigation based on authentication state */}
                {isAuthenticated ? (
                    <>
                    <NavLink to="/admin">Admin</NavLink>
                    <button onClick={logout}>Logout</button>
                    </>

                ) : (
                 <NavLink to="/login">Login</NavLink>
                )}
                </nav> 
            </header>

    );
}