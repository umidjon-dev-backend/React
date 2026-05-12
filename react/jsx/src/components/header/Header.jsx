import React, { useState } from 'react';
import './Header.sass'

function Header({modSwitch, mod, openSwitch}) {
    return (
        <header className={`header ${mod === "light" ? "light-mode-header" : "dark-mode-header"}`}>
            <div className='davinchi'>
                <h1>Leonardo</h1>
                <p>da vinci</p>
            </div>
            <div>
                <button className="mode" onClick={modSwitch}>
                    
                </button>
                <button className="hamburger" onClick={openSwitch}>
                    =
                </button>
            </div>
        </header>
    );
};

export default Header;