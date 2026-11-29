import stochsdimg from './img/stochsd.png';
import portfoliopage from './img/portfolio-page-2021.png';
import stochsdwebpage from "./img/stochsd-webpage.png";
import oldportfolioimg from "./img/old-portfolio.jpg";
import shapesgif from "./img/shapes.gif";
import torusprojectiongif from "./img/torus-projection.gif";
import torusshadesgif from "./img/torus-shades.gif";
import toruswireframegif from "./img/torus-point-wireframe-shade.gif";
import greykeepimg from "./img/greykeep.png";
import bumptonormal from "./img/BumpNormalMap.png";
import matrixscreen from "./img/matrixscreenshot.png";
import flyingtree from "./img/flying-tree.png";
import scottish from "./img/scottish.png";
import themechooser from "./img/theme-chooser.png";
import rgbcomma from "./img/rgb-vscode-extension.png"
import kronkgame from "./img/kronkgame.jpg";

interface Link {
    name: string,
    href: string
}

export interface ProjectData {
    title: string,
    /** One image, or several to show in a carousel */
    image: string | string[],
    tags: string[],
    desc: string,
    time?: string,
    links?: Link[]
}

let projects: ProjectData[] = [
        {
        title: "StochSD",
        image: stochsdimg,
        tags: ["JavaScript", "HTML", "CSS", "NW.js"],
        desc: "An open-source tool for building and simulating System Dynamics models, including stochastic ones, by drawing them as diagrams. It's used in teaching, among others at SLU, and has been downloaded about 4,000 times in 90 countries. \nI took over the codebase in 2018 and have developed it since, at first as summer jobs and in 2020, and later in my spare time. I fixed bugs, made the program easier for students to learn, and wrote my master's thesis evaluating it for epidemic modelling.",
        time: "2018 - current",
        links: [
            {
                name: "Source code",
                href: "https://github.com/stochsd/stochsd/",
            },
            {
                name: "Try it online",
                href: "https://stochsd.sourceforge.io/software",
            }
        ]
    },
    {
        title: "StochSD Homepage",
        image: stochsdwebpage,
        tags: ["React", "JavaScript", "CSS"],
        desc: "Made StochSD's official webpage in React. Although in hindsight I should've just used a simple MD to HTML converter.",
        time: "2019",
        links: [{
            "name": "StochSD Homepage",
            "href": "https://stochsd.sourceforge.io"
        }]
    },
    {
        title: "Preview comma separated css variables",
        image: rgbcomma,
        tags: ["TypeScript"],
        desc: "At my company we where using comma separated rgb values for color so we could do: \"rgb(var(--css-var), 0.5)\". But that did not give me any preview in vscode which annoyed me, so I made an extension to fix it.",
        time: "2024",
        links: [
            {name: "Extension", href: "https://marketplace.visualstudio.com/items?itemName=magnusg93.css-comma-color"},
            {name: "Source code", href: "https://github.com/Magnus93/css-comma-color"}
        ]
    },
    {
        title: "Portfolio website",
        image: portfoliopage,
        tags: ["React", "TypeScript", "SCSS"],
        desc: "This portfolio webpage was made by me. It is a responsive website that changes for smaller screens. This can be tested in the browser by making the browser narrower. The webpage also includes a dark mode. you can try it by clicking in the top right corner.",
        time: "2021 Feb"
    },
    {
        title: "Theme Chooser",
        image: themechooser,
        tags: ["JavaScript", "HTML", "CSS"],
        desc: "Experimented in Codepen with CSS variables to select theme.",
        time: "2019",
        links: [{
            "name": "Test it in Codepen",
            "href": "https://codepen.io/MrArne/pen/WNbXGmB"
        }]
    },
    {
        title: "GreyKeep Firefox Addon",
        image: greykeepimg,
        tags: ["JavaScript"],
        desc: "Firefox addon that changes background in Google Keep from white to a light grey. I prefered to have some contrast between background and the notes so I added it for myself. It's been broken since a long time back, but was fun to learn how to make an extension",
        time: "2018 Oct",
        links: [{
            "name": "GreyKeep",
            "href": "https://addons.mozilla.org/en-US/firefox/addon/greykeep/"
        }]
    },
    {
        title: "Old Portfolio website",
        image: oldportfolioimg,
        tags: ["PHP", "CSS"],
        desc: "The website is unfortunatly not online anymore.",
        time: "2017",
    },
    {
        title: "English to Scottish Translator",
        image: scottish,
        tags: ["JavaScript", "HTML", "CSS"],
        desc: "This website translates english to scottish. It's based on and inspired by how Hagrid speaks in the Harry Potter Book Series.",
        time: "2017 Mar",
        links: [{
            name: "Try it yerself!",
            href: "https://english-to-scottish.pages.dev/"
        }, {
            name: "Source code",
            href: "https://github.com/Magnus93/english-to-scottish"
        }]
    },
    {
        title: "Matrix Screen",
        image: matrixscreen,
        tags: ["JavaScript", "HTML", "CSS"],
        desc: "Matrix screen made with HTML5 Canvas. Does not work well in Firefox, since canvas effects are performance heavy in Firefox.",
        time: "2017 Jan",
        links: [
            {
                name: "Try it (Chrome only)",
                href: "https://matrixscreen.pages.dev/"
            },
            {
                name: "Source code",
                href: "https://github.com/Magnus93/matrixscreen"
            }
        ]
    },
    {
        title: "Flying Christmas Tree Simulator",
        image: flyingtree,
        tags: ["JavaScript", "HTML", "CSS"],
        desc: "Made with HTML5 Canvas. The simulator perserves both directional momentum and angular momentum.",
        time: "2016 Dec",
        links: [
            {
                name: "Fly like a tree!",
                href: "https://flying-tree.pages.dev/"
            },
            {
                name: "Source code",
                href: "https://github.com/Magnus93/flying-tree"
            }
        ]
    },
    {
        title: "3D to 2D projection.",
        image: [shapesgif, torusprojectiongif, toruswireframegif, torusshadesgif],
        tags: ["Python", "PyGame"],
        desc: `
            During Linjear Algebra at University I wanted to apply the Math I was learning so I made a simple 3D to 2D projection in PyGame.
            The program had some simple geometric primitives (sphere, cylinder, torus) that could be rotated with the mouse.
        `,
        time: "2016",
        links: [
            {name: "Source code", href: "https://github.com/Magnus93/python-3D-shapes"}
        ]
    },
    {
        title: "Bump map to Normal map converter",
        image: bumptonormal,
        tags: ["Python", "PyGame", "wxPython"],
        desc: `Program that can take a bump map and convert it to a normal map. A Bump/Normal map is used in on 3D graphics to emulate uneven surfaces. A bump map does this by at each pixel specifying the height with a darker or lighter pixel. A normal map achives this by using the 3 color channels (Red, Green and Blue) to represent surface vectors in  all three dimentions (X, Y and Z).`,
        time: "2016"
    },
    {
        title: "Kronk Game",
        image: kronkgame,
        tags: ["C#", "Unity3D"],
        desc: "The game was created at my Computer Graphics Programme (at YRGO). Before this game, I had only done a little python. But when we had a lesson in programming in Unity3D, I discovered that I could easily program in C# as well. So when we had a group project to make a game, I took it upon myself to program the game. The camera followed the character smoothly when it moved. The character also had an HP-bar and a point-bar. Sadly the code is lost to history since I didn't properly back it up.",
        time: "2015"
    }
]

export default projects;