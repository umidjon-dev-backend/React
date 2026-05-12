import React, { useState } from 'react';
import './Menu.sass'

function Menu({mod}) {
    return (
        <nav className={`nav ${mod === "light" ? "light-nav" : "dark-nav"}`}>
            <div className="links">
                <a href="#">Behavoier</a>
                <a href="#">Medium</a>
                <a href="#">Twitter</a>
                <a href="#">Instagram</a>
            </div>
        </nav>
    );
};

export default Menu;