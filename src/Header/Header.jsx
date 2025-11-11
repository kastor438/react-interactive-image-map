//Packages
import React from 'react';
//Assets
import logo from '../assets/react.svg';
//Styles
import './Header.css';

const Header = () => {
    const [navMenuOpen, SetNavMenuOpen] = React.useState(false);

    return (
        <header className="header">
            <div className="header-left">
                <img src={logo} alt="App Logo" className="header-logo" />
                <span className="header-title">Interactive Image Map</span>
            </div>
        </header>
    );
};

export default Header;