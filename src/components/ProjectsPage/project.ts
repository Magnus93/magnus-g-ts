import stochsdimg from './img/stochsd.png';
import portfoliodark from "./img/portfolio-dark.png";
import portfoliolight from "./img/portfolio-light.png";
import portfoliodarkphone from "./img/portfolio-dark-phone.png";
import portfoliolightphone from "./img/portfolio-light-phone.png";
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
import gravity from "./img/gravity.gif"
import pi from "./img/pi-darts.gif"
import smoothlyInputs from "./img/smoothly-inputs.png"
import smoothlyButtons from "./img/smoothly-buttons.png"
import smoothlyModal from "./img/smoothly-modal.png"
import smoothlySpinner from "./img/smoothly-spinner.gif"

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
        title: "StochSD — Open-source simulation tool",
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
        title: "Open-source libraries (Intergiro / Pax2pay)",
        image: [smoothlyInputs, smoothlyButtons, smoothlySpinner, smoothlyModal],
        time: "2021 - 2026",
        links: [
            { name: "Smoothly Source Code", href: "https://github.com/utily/smoothly"},
            { name: "Smoothly Demo", href: "https://smoothly.pages.dev/"},
            { name: "Tidily Source Code", href: "https://github.com/utily/tidily"},
        ],
        tags: ["TypeScript", "StencilJS", "Web Components"],
        desc: "TypeScript libraries developed at work and used in production. I was one of the main contributors to smoothly, a web-component library built with StencilJS that our dashboards were built on. I also worked on tidily, for formatting and parsing values. Smaller contributions went to isoly, which has types for ISO standards, and cloudly-http and cloudly-router for Cloudflare Workers."
    },
    {
        title: "Portfolio website",
        image: [portfoliodark, portfoliolight, portfoliodarkphone, portfoliolightphone],
        tags: ["React", "TypeScript", "SCSS"],
        desc: "The site you're on, built with React, TypeScript and SCSS without a UI library. It works on both phones and desktops, has warm light and dark themes that follow your system setting (switch with the button in the top right), and lets you filter projects by technology. Projects with several images get a small carousel.",
        time: "2021 - current"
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
        desc: "Firefox addon that changes background in Google Keep from white to a light grey. I preferred to have some contrast between background and the notes so I added it for myself. It's been broken since a long time back, but was fun to learn how to make an extension",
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
        desc: "The website is unfortunately not online anymore.",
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
        desc: `The falling green "digital rain" from The Matrix, drawn with HTML5 Canvas. Runs best in Chrome.`,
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
        desc: `Pilot a flying Christmas tree with [controls, e.g. "the arrow keys"]. The physics keeps both linear and angular momentum, so the tree keeps drifting and spinning after you let go, and steering it takes some practice. Made with HTML5 Canvas.`,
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
        title: "3D Projection in PyGame",
        image: [torusprojectiongif, toruswireframegif, torusshadesgif, shapesgif],
        tags: ["Python", "PyGame"],
        desc: `
            While taking linear algebra at university, I wanted to use what I was learning, so I wrote a small 3D renderer in PyGame without any 3D library. It projects simple shapes (sphere, cylinder, torus) onto the screen, draws them as points, wireframes or shaded surfaces, and lets you rotate them with the mouse.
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
        desc: `Converts a bump map into a normal map, two ways of faking uneven surfaces in 3D graphics. A bump map stores height as brightness, while a normal map stores surface direction in its red, green and blue channels (X, Y and Z). The program works out the slope between neighboring pixels in the bump map and turns it into those directions.`,
        time: "2016"
    },
    {
        title: "Kronk Game",
        image: kronkgame,
        tags: ["C#", "Unity3D"],
        desc: "The game was created at my Computer Graphics Programme (at YRGO). Before this game, I had only done a little python. But when we had a lesson in programming in Unity3D, I discovered that I could easily program in C# as well. So when we had a group project to make a game, I took it upon myself to program the game. The camera followed the character smoothly when it moved. The character also had an HP-bar and a point-bar. Sadly the code is lost to history since I didn't properly back it up.",
        time: "2015"
    },
    {
        title: "Gravity Slingshot",
        image: gravity,
        tags: ["Python", "PyGame"],
        time: "2013",
        desc: "One of my first games simulated gravity around fixed planets. You launched the player like a slingshot: drag, aim and let go, and gravity bends the path from there."
    },
    {
        title: "Calculating pi",
        image: pi,
        tags: ["Python", "PyGame"],
        time: "2013",
        desc: "Some of my first programs were small scripts that calculated π and e in different ways, using numerical methods I had read about in school books. The image shows one of them: it throws random darts at a square and counts how many land inside the circle drawn in it. That share is about π/4, which gives an estimate of π. A dart counts as a hit if its distance from the middle, worked out with Pythagoras' theorem, is within the radius."
    }
]

export default projects;