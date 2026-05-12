import React, { useState } from 'react';
import './Work.sass'

const works = [
    {
        id: 1,
        img: "img",
        h1: "Mediana.co",
        p: "Webflow Template crafted for SaaS Startups and Companies.",
        a: "See It live >"
    },
    {
        id: 2,
        img: "img",
        h1: "Webflow Template Kit",
        p: "paragraph",
        a: "See It live >"
    },
    {
        id: 3,
        img: "img",
        h1: "Andrea's Portfolio",
        p: "paragraph",
        a: "See It live >"
    },
    {
        id: 4,
        img: "img",
        h1: "Guardian Agent NFT",
        p: "paragraph",
        a: "See It live >"
    },
    {
        id: 5,
        img: "img",
        h1: "Stylebook.store",
        p: "paragraph",
        a: "See It live >"
    }
]

function Work() {
    return (
        <section className="work-section">
            <div className="work-name">
                <h1>works</h1>
            </div>
            <div className="work-description">
                {works.map((item) => (
                    <div key={item.id} className='work-cards'>
                        <div className="work-img" style={{width: "100%", height: "100%"}}>
                            <div className='work-rasm' style={{width: "100%",height: "100%" , backgroundRepeat: "no-repeat", backgroundSize: "cover" }}></div>
                        </div>
                        <div className="work-title">
                            <h1>{item.h1}</h1>
                            <p>{item.p}</p>
                            <a href="#">{item.a}</a>
                        </div>
                    </div>
                ))}
                <a href="#" className='workPortfolio'>See all portfolios</a>
            </div>
        </section>
    );
};

export default Work;