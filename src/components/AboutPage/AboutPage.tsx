import React from "react";
import "./AboutPage.scss";
import githubIcon from "./svg/github-icon.svg";
import linkedinIcon from "./svg/linkedin-icon.svg";

interface Link {
	icon: string
	name: string
	href: string
}

let links: Link[] = [
	{
		icon: linkedinIcon,
		name: "LinkedIn/in/magnus-g",
		href: "https://www.linkedin.com/in/magnus-g/"
	},
	{
		icon: githubIcon,
		name: "GitHub.com/Magnus93",
		href: "https://github.com/Magnus93"
	}
];


class AboutPage extends React.Component {
	render() {
		return (
			<div className="content-parent magnus-face">
				<div className="glasses-hover"></div>
				<div className="content">
					<h1>Magnus Gustafsson - <span> Fullstack Developer </span></h1>
					<p>
						I'm a <strong>fullstack developer</strong> in Uppsala with <strong>nearly six years in fintech</strong>, currently at <a href="https://pax2pay.com/">Pax2pay</a>, where I work on the customer dashboard and the ledger behind our payment cards. Most of my work is in TypeScript: web components in StencilJS on the frontend, and Cloudflare Workers, Java and Postgres on the backend.
					</p>
					<p>
						Outside of work I develop <a href="https://stochsd.sourceforge.io">StochSD</a>, an open-source simulation tool used in teaching, written in plain JavaScript, HTML and CSS without a framework. Building it from the ground up gave me a solid understanding of how the browser actually works, which makes it easy to pick up new frameworks, whether that's React, Svelte or whatever the team uses.
					</p>
					{links.map((l) => {
						return (
							<a
								key={l.name}
								href={l.href}
								className="link"
								target="_blank"
								rel="noreferrer"
							>
								<img src={l.icon} className="link__img" alt={l.name} />
								<span className="link__name">{l.name}</span>
							</a>
						);
					})}
				</div>
			</div>
		);
	}
}

export default AboutPage