import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // If you want to add custom styling

const Header = () => {
    return (
        <header className="header">
            <h1 className="logo"></h1>
            <h1>Real Time Weather Dectector</h1>
            <nav>
                <ul className="nav-links">
                    <li>
                        <Link to="/Home">Home</Link>
                    </li>
                    <li>
                        <Link to="/current-weather">Current Weather</Link>
                    </li>
                    {/* <li>
                        <Link to="/weather-alerts">Weather Alerts</Link>
                    </li> */}
                    <li>
                        <Link to="/Your_Plans">Your_Plans</Link>
                    </li>
                </ul>
            </nav>
        </header>

    );
};

export default Header;
