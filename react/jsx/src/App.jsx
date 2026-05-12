import React, { useState } from 'react';
import Header from './components/header/Header.jsx';
import Menu from './components/menu/Menu.jsx';
import Asosiy from './components/asosiy/Asosiy.jsx';
import About from './components/about/About.jsx';
import Skill from './components/skills/Skill.jsx';
import Work from './components/works/Work.jsx';
import WeWork from './components/weWork/WeWork.jsx';
import Footer from './components/footer/Footer.jsx'
import './App.css'

function App() {
    const [mode, setMode] = useState("light")
    const [menu, setMenu] = useState("open")
    return (
        <>
            <Header modSwitch={() => setMode(mode === "light" ? "dark" : "light")} mod={mode} openSwitch={() => {setMenu(menu === "open" ? "close" : "open")}}/>

            <main className={`main ${mode === "light" ? "light-mode-main" : "dark-mode-main"}`}>
                <div className="left-blog">
                    {menu === "open" ? <Menu mod={mode}/> : null}
                </div>
                <div className="main-blog">
                    <Asosiy/>
                    <About/>
                    <Skill/>
                    <Work/>
                    <WeWork/>
                    <Footer/>
                </div>
            </main>
        </>
    );
};

export default App;