import React from "react";
import projects, { ProjectData } from "./project";
import "./ProjectPage.scss";
// get our fontawesome imports
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ImageCarousel from "./ImageCarousel";
import githubIcon from "../AboutPage/svg/github-icon.svg";

interface TagCounter {
    name: string
    keyword: string
    count: number
}

class ProjectsPage extends React.Component {

    state = {
        projectData: projects,
        selectedTag: "",
    }

    tags : TagCounter[] = this.getAllTags();
    filterRef = React.createRef<HTMLDivElement>();

    getAllTags() : TagCounter[] {
        let reducer = (acc: TagCounter[], proj: ProjectData) => {
            proj.tags.forEach(tag => {
                let index : number = acc.map(a => a.keyword).indexOf(tag);
                if (index === -1) {
                    // tag not included => add tag
                    acc.push({name: tag, keyword: tag, count: 1});
                } else {
                    // tag already included => increament counter for tag
                    acc[index].count++;
                }
            });
            acc[0].count++;
            return acc;
        };
        let allTags : TagCounter[] = projects.reduce(reducer, [{name: "All Projects", keyword: "", count: 0}]).sort((a, b) => b.count - a.count)
        return allTags;
    }

    filterProjects(keyword: string) {
        let newProjs : ProjectData[] = projects;
        let newKeyword : string = "";
        if (keyword !== "" && keyword !== this.state.selectedTag) {
            newProjs = projects.filter(proj => proj.tags.includes(keyword));
            newKeyword = keyword;
        }
        this.setState({ projectData: newProjs, selectedTag: newKeyword });
    }

    filterFromCard(keyword: string) {
        this.filterProjects(keyword);
        this.filterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    renderProjects() {
        return (
          <div>
            {this.state.projectData.map((proj, index) => {
              return (
                <div key={index} className="container">
                  <div className="container__infodiv">
                    <h2>{proj.title}</h2>
                    {proj.time && <p className="container__infodiv__time">{proj.time}</p>}
                    <div className="container__infodiv__tagsdiv">
                      {proj.tags.map((tag, tag_index) => {
                        const active = this.state.selectedTag === tag;
                        return (
                          <button
                            type="button"
                            key={"tag" + tag_index}
                            onClick={this.filterFromCard.bind(this, tag)}
                            className={`tag tag--card ${active ? "active" : ""}`}
                            title={active ? "Show all projects" : `Show only ${tag} projects`}
                            aria-pressed={active}
                          >
                            #{tag}
                          </button>
                        );
                      })}
                    </div>
                    {proj.desc.split("\n").map(text => <p>{text}</p>)}
                    {proj.links?.map((link, link_index) => {
                      return (
                        <div key={link_index} className="project-link-div">
                          <a href={link.href} target="_blank" rel="noreferrer">
                            {link.href.includes("github.com") && (
                              <img src={githubIcon} className="project-link-icon" alt="" />
                            )}
                            {link.name} <FontAwesomeIcon icon={faExternalLinkAlt} />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                  <div className="container__imgdiv">
                    {Array.isArray(proj.image) ? (
                      proj.image.length > 1 ? (
                        <ImageCarousel images={proj.image} alt={proj.title} />
                      ) : (
                        <img className="container__imgdiv__img" src={proj.image[0]} alt={proj.title} loading="lazy" />
                      )
                    ) : (
                      <img className="container__imgdiv__img" src={proj.image} alt={proj.title} loading="lazy" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

    render() {
        return (
          <div className="content-parent projects-page">
            <div className="content">
              <h1 className="mobilepadding">Magnus Gustafsson</h1>
              <p className="mobilepadding">
                Hi, here are some projects made the last few years.
              </p>
              <div className="clicktags mobilepadding" ref={this.filterRef}>
                <div className="clicktags__label">Filter by technology</div>
                {this.tags.map((tag, tag_index) => {
                  const active = this.state.selectedTag === tag.keyword;
                  return (
                    <button
                      type="button"
                      key={tag_index}
                      className={`clicktags__tag tag ${active ? "active" : ""}`}
                      onClick={this.filterProjects.bind(this, tag.keyword)}
                      title={tag.keyword === "" ? "Show all projects" : active ? "Clear filter" : `Show only ${tag.name} projects`}
                      aria-pressed={active}
                    >
                      <span className="tagname">{tag.name}</span>
                      <span className="tagcount">{tag.count}</span>
                      {active && tag.keyword !== "" && <span className="tagclear" aria-hidden="true">✕</span>}
                    </button>
                  );
                })}
                <p className="clicktags__status" aria-live="polite">
                  {this.state.selectedTag === "" ? (
                    <>Showing all {projects.length} projects</>
                  ) : (
                    <>
                      Showing {this.state.projectData.length} of {projects.length} projects tagged{" "}
                      <strong>{this.state.selectedTag}</strong>
                      {" · "}
                      <button type="button" className="clicktags__clear" onClick={this.filterProjects.bind(this, "")}>
                        ✕ Clear
                      </button>
                    </>
                  )}
                </p>
              </div>
              {this.renderProjects()}
            </div>
          </div>
        );
      }
}

export default ProjectsPage;