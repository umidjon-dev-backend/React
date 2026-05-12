import React, { useState } from 'react';
import './Skill.sass'

function Skill() {
    return (
        <section className="skill-section">
            <div className="skill-name">
                <h1>skills</h1>
            </div>
            <div className="skill-description">
                <div className="skills-item">
                    <h1>Figma</h1>
                    <p>Wireframing</p>
                    <p>UI Designing</p>
                </div>
                <div className="skills-item"></div>
                <div className="skills-item"></div>
                <div className="skills-item">
                    <h1>Adobe Photoshop</h1>
                    <p>Photo Manipulating</p>
                    <p>Color Grading & Effect</p>
                </div>
                <div className="skills-item">
                    <h1>Adobe After Effects</h1>
                    <p>UI Animation</p>
                    <p>Motion Graphics</p>
                </div>
                <div className="skills-item"></div>
            </div>
        </section>
    );
};

export default Skill;