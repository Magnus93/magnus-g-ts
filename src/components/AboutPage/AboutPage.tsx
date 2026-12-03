import React from "react";
import "./AboutPage.scss";
import { IconBrandGithubFilled, IconBrandLinkedinFilled, IconFileCvFilled, type Icon } from "@tabler/icons-react";

interface Link {
	icon: Icon
	name: string
	href: string
}

let links: Link[] = [
	{
		icon: IconBrandLinkedinFilled,
		name: "LinkedIn/in/magnus-g",
		href: "https://www.linkedin.com/in/magnus-g/"
	},
	{
		icon: IconBrandGithubFilled,
		name: "GitHub.com/Magnus93",
		href: "https://github.com/Magnus93"
	},
	{
		icon: IconFileCvFilled,
		name: "cv.magnusg.net",
		href: "https://cv.magnusg.net"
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
						I'm a developer in Uppsala with <strong>nearly six years in fintech</strong>, currently at <a href="https://pax2pay.com/">Pax2pay</a>, where I work on the customer dashboard and the ledger behind our payment cards. Most of my work is in TypeScript: web components in StencilJS on the frontend, and Cloudflare Workers, Java and Postgres on the backend.
					</p>
					<p>
						Since 2018 I've developed <a href="https://stochsd.sourceforge.io">StochSD</a> outside of work. It's an open-source simulation tool used in teaching, written in plain JavaScript, HTML and CSS without a framework. Working on it has given me a solid understanding of how the browser actually works, which makes new frameworks quick to pick up.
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
								<l.icon className="link__img" aria-hidden="true" />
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