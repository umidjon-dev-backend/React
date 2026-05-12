import React, { useState } from 'react';
import './WeWork.sass'

function WeWork() {
    const weWorks = [
        {
            id: 6,
            p: "Ul Designer - Apr 23, 2022 to May 21, 2022",
            a: "Mediana Co, Ltd."
        },
        {
            id: 7,
            p: "Freelanoe - Jan 14, 2022 to now",
            a: "Themeforest"
        },
        {
            id: 8,
            p: "Portfolio Landing Page - Dec 02, 2021 to Jan 01, 2022",
            a: "Andrea Marrieta Jovana"
        },
        {
            id: 9,
            p: "NFT Designer - Aug 17, 2021 to Nov 18, 2021",
            a: "OpenSea"
        },
        {
            id: 10,
            p: "Ul Design & Frontend - Jun 11, 2021 to Jul 24, 2021",
            a: "GreenHill Tech Startup"
        }
    ]
    return (
        <section className="wework-section">
            <div className="wework-name">
                <h1>works</h1>
            </div>
            <div className="wework-description">
                {weWorks.map((item) => (
                    <div key={item.id} className='wework-cards'>
                        <div className="wework-title">
                            <h1>{item.a}</h1>
                            <p>{item.p}</p>
                        </div>
                    </div>
                ))}
                <a href="#" className='weworkPortfolio'>See all companies</a>
            </div>
        </section>
    );
};

export default WeWork;