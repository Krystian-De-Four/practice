import "./Header.css";

import ThemeToggle from "../ThemeToggle/ThemeToggle";

import { NavLink } from "react-router";

import { useUser } from "../../contexts/UserContext";


export default function Header() {

    let {user, logout} = useUser();
    let {dashboard} = useUser();

    return (
        <header className="main-header">
            <h1>{user?.email || "hi"}</h1>
            <nav className="header-nav">
                <NavLink to="/" className="nav-link">Home</NavLink>
                <NavLink to="/shop" className="nav-link">Shop</NavLink>
            {
               user ? <button onClick={logout} >Logout</button> : <NavLink to="/auth" className="nav-link">Log In</NavLink>
            }

            {
                user ? <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink> : null
            }

                <ThemeToggle />
            </nav>

        </header>
    )
}