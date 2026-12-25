import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";

import { faMailBulk, faFile, faBookOpen, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faLinkedin,
	faGithub
} from "@fortawesome/free-brands-svg-icons";
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

import Footer from "../components/common/footer";
import NavBar from "../components/common/navBar";
import AllProjects from "../components/projects/allProjects";
import Typewriter from "../components/homepage/typewriter";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/homepage.css";
import Contact from "../components/contact/contact";

const Homepage = () => {
	const [logoSize] = useState(80);
	const [oldLogoSize] = useState(80);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, [logoSize, oldLogoSize]);

	const currentSEO = SEO.find((item) => item.page === "home");

	return (
		<React.Fragment>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<a className="skip-link" href="#main">
					Skip to main content
				</a>
				<NavBar active="home" />
				<main className="content-wrapper" id="main" tabIndex="-1">
					<div className="homepage-logo-container" id="homepage-logo-container">
						
					</div>

					<div className="homepage-container">
						<div className="homepage-hero">
							<div className="homepage-first-area">
								<div className="homepage-first-area-left-side">
									<h1 className="title homepage-title">
										<span>{INFO.homepage.titlepart1}</span>
										<span className="homepage-title-name">{INFO.main.name}</span>
										<br></br>
										<Typewriter phrases={INFO.homepage.headlines} />
									</h1>

									<div className="subtitle homepage-subtitle">
										{INFO.homepage.description}
									</div>
								</div>

								<div className="homepage-first-area-right-side">
									<div className="homepage-image-container">
										<div className="homepage-image-wrapper">
										<img src="https://avatars.githubusercontent.com/u/123552177?v=4" alt={`${INFO.main.name} working on a robot in a lab`} className="homepage-image"/>

										
										</div>
									</div>
								</div>
							</div>

							<div className="homepage-socials">
								<>
									<a
										href={INFO.socials.github}
										target="_blank"
										rel="noopener noreferrer"
										className="github-tooltip"
										aria-label="GitHub (opens in a new tab)"
									>
										<FontAwesomeIcon
											icon={faGithub}
											className="homepage-social-icon"
										/>
									</a>
									<Tooltip anchorSelect=".github-tooltip" place="top">
										View my GitHub
									</Tooltip>
								</>
								<>
									<a
										href={INFO.socials.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										className="linkedin-tooltip"
										aria-label="LinkedIn (opens in a new tab)"
									>
										<FontAwesomeIcon
											icon={faLinkedin}
											className="homepage-social-icon"
										/>
									</a>
									<Tooltip anchorSelect=".linkedin-tooltip" place="top">
										View my LinkedIn
									</Tooltip>
								</>
								<>
									<a
										href={`mailto:${INFO.main.email}`}
										className="email-me-tooltip"
										aria-label={`Email me at ${INFO.main.email}`}
									>
										<FontAwesomeIcon
											icon={faMailBulk}
											className="homepage-social-icon"
										/>
									</a>
									<Tooltip anchorSelect=".email-me-tooltip" place="top">
										Email Me
									</Tooltip>
								</>
								<div className="homepage-docs">
									<a
										href={`${process.env.PUBLIC_URL}/Matthew%20Pidden%20CV.pdf`}
										target="_blank"
										rel="noopener noreferrer"
										className="homepage-doc homepage-doc-cv"
									>
										<FontAwesomeIcon icon={faFile} className="homepage-doc-icon" />
										<span className="homepage-doc-text">
											<span className="homepage-doc-label">CV / Resume</span>
											<span className="homepage-doc-meta">1 page · opens in new tab</span>
										</span>
									</a>
									<a
										href={`${process.env.PUBLIC_URL}/Matthew%20Pidden%20Portfolio.pdf`}
										target="_blank"
										rel="noopener noreferrer"
										className="homepage-doc homepage-doc-portfolio"
									>
										<FontAwesomeIcon icon={faBookOpen} className="homepage-doc-icon" />
										<span className="homepage-doc-text">
											<span className="homepage-doc-label">Project Portfolio</span>
											<span className="homepage-doc-meta">7 pages with photos · opens in new tab</span>
										</span>
										<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="homepage-doc-download" />
									</a>
								</div>
							</div>
						</div>

						<div className="homepage-projects" id="homepage-projects">
							<AllProjects />
						</div>

						<div className="homepage-contact" id="homepage-contact">
							<Contact />
						</div>

					</div>
				</main>
				<div className="content-wrapper">
					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Homepage;
