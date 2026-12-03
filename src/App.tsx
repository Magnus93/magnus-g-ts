import React from "react";
import "./App.scss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProjectsPage from "./components/ProjectsPage";
import AboutPage from "./components/AboutPage";
import { IconMoon, IconSun } from "@tabler/icons-react";

class App extends React.Component<{}, {theme: string}> {
  constructor(props : any) {
    super(props);
    let theme : any = localStorage.getItem("theme");
    this.state = {
      theme: theme ? theme : (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    };
  }

  toogleTheme() {
    let theme : string = "light";
    if (this.state.theme === "light") {
      theme = "dark";
    }
    this.setState({"theme": theme});
    localStorage.setItem("theme", theme)
  }

  render() {
    return (
      <div className={`App ${this.state.theme}Theme`}>
        <div className="header">
          <input type="checkbox" id="nav-toggle" className="nav-toggle" />
          <label htmlFor="nav-toggle" className="nav-toggle-label">
            <span></span>
          </label>
          <nav className="nav">
            <div className="nav-list">
              <a href="/about"><span>About Me</span></a>
              <a href="/projects"><span>Projects</span></a>
            </div>
          </nav>
          <button
            className="theme-toogle"
            onClick={this.toogleTheme.bind(this)}
            aria-label={this.state.theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {this.state.theme === "light" ? <IconMoon aria-hidden="true" /> : <IconSun aria-hidden="true" />}
          </button>
        </div>
        <div>
          <BrowserRouter>
              <Routes>
                <Route path="/projects" element={<ProjectsPage/>} />
                <Route path="/about" element={<AboutPage/>} />
                {/* Any other path shows the About page, as before */}
                <Route path="*" element={<AboutPage/>} />
              </Routes>
          </BrowserRouter>
        </div>
      </div>
    );
  }
}


export default App;
