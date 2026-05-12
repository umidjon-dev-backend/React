import React, { useState } from 'react';
import './About.sass'

function About() {
    return (
        <section className="about-section">
            <div className="about-name">
                <h1>about</h1>
            </div>
            <div className="about-description">
                <p>Hey! I'm Leonardo, a UI/UX Designer, creating brand new, thoughtful
                    and exceptionally detailed user interfaces.</p>

                <p>Currently located in L'Aquila, Italy, I'm available for remote working.</p>
            </div>
        </section>
    );
};

export default About;