import React, { useState } from 'react';
import './Footer.sass'

function Footer() {
    const date = new Date()
    const year = date.getFullYear()
    return (
        <footer className="footer">
            <div className="footer-name">
                <h1 style={{textTransform: "uppercase"}}>contact</h1>
            </div>
            <div className="footer-description">
                <p style={{fontSize: "6rem"}}>work@leonardos.it</p>

                <p>*only send email for working purpose</p>
            </div>
            <div className="date">{year} Leanardo da vinci</div>
        </footer>
    );
};

export default Footer;