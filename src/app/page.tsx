import {
  Activity, ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, Cloud, Database,
  GitBranch, GraduationCap, Layers3, Mail, MapPin, ShieldCheck, Sparkles, Workflow,
} from "lucide-react";
import Footer from "@/layout/footer";
import Navbar from "@/layout/navbar";
import { certifications, experience, impact, links, projects, skills } from "./portfolio-data";

const projectIcons = [Layers3, Activity, Workflow, GitBranch];
const skillIcons = [Cloud, GitBranch, Activity, ShieldCheck, Database, Sparkles];

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function PlatformDiagram() {
  return (
    <figure className="architecture">
      <figcaption>
        <span><Workflow size={16} aria-hidden="true" /> Production platforms</span>
        <span className="architecture-cloud">AWS</span>
      </figcaption>
      <div className="architecture-grid">
        <div className="diagram-node diagram-source">
          <GitBranch size={18} aria-hidden="true" />
          <div><strong>Delivery &amp; infrastructure</strong><small>GitHub Actions · Terraform</small></div>
        </div>
        <div className="diagram-branches">
          <div className="diagram-node">
            <Layers3 size={18} aria-hidden="true" />
            <div><strong>Amazon EKS</strong><small>17 services · Argo CD</small></div>
          </div>
          <div className="diagram-node">
            <Cloud size={18} aria-hidden="true" />
            <div><strong>ECS Fargate</strong><small>26 services</small></div>
          </div>
        </div>
        <div className="diagram-node diagram-monitor">
          <Activity size={18} aria-hidden="true" />
          <div><strong>Observability</strong><small>Prometheus · CloudWatch · Grafana</small></div>
        </div>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#content">Skip to content</a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="location"><MapPin size={15} aria-hidden="true" /> Islamabad, Pakistan</p>
                <h1 id="hero-title">Abdul Basit<br />Khan<span>.</span></h1>
                <p className="hero-role">DevOps &amp; Site Reliability Engineer</p>
                <p className="hero-description">
                  I build and operate reliable cloud platforms across AWS, Google Cloud, and Azure.
                  I bring 4+ years of experience in Kubernetes, infrastructure automation, and production observability.
                </p>
                <div className="actions">
                  <a className="button button-primary" href="#experience">
                    View experience <ArrowDown size={17} aria-hidden="true" />
                  </a>
                  <a className="button button-secondary" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <PlatformDiagram />
            </div>
            <dl className="impact" aria-label="Recent results at X-42">
              {impact.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="shell section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience</h2>
            <ArrowDownRight size={27} aria-hidden="true" />
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li className="job" key={job.company}>
                <div className="job-meta">
                  <p>{job.period}</p>
                  <p>{job.location}</p>
                </div>
                <article className="job-content">
                  <p className="company">{job.company}</p>
                  <h3>{job.role}</h3>
                  <ul className="job-highlights">
                    {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <Tags items={job.stack} />
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="project-section" id="projects" aria-labelledby="projects-title">
          <div className="shell section">
            <div className="section-heading">
              <h2 id="projects-title">Open-source projects</h2>
              <a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">
                GitHub profile <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => {
                const Icon = projectIcons[index];
                return (
                  <article className="project-card" key={project.name}>
                    <div className="project-meta">
                      <span className="project-icon"><Icon size={22} aria-hidden="true" /></span>
                      <span>{project.category}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <Tags items={project.stack} />
                    <a className="text-link project-link" href={`${links.github}/${project.name}`}
                      target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
                      View repository <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="shell section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Skills &amp; technologies</h2>
            <ArrowDownRight size={27} aria-hidden="true" />
          </div>
          <div className="skills-grid">
            {skills.map(({ title, tools }, index) => {
              const Icon = skillIcons[index];
              return (
                <article className="skill-card" key={title}>
                  <h3><Icon size={19} aria-hidden="true" /> {title}</h3>
                  <Tags items={tools} />
                </article>
              );
            })}
          </div>
        </section>

        <section className="shell credentials" id="certifications" aria-labelledby="credentials-title">
          <div className="section-heading">
            <h2 id="credentials-title">Certifications &amp; education</h2>
            <a className="text-link" href={links.credly} target="_blank" rel="noopener noreferrer">
              View Credly badges <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="credential-grid">
            {certifications.map(({ name, issuer, code }) => (
              <li className="credential" key={code}>
                <Award size={21} aria-hidden="true" />
                <div><p>{code}</p><h3>{name}</h3><p>{issuer}</p></div>
              </li>
            ))}
            <li className="credential" id="education">
              <GraduationCap size={21} aria-hidden="true" />
              <div><p>2018–2022</p><h3>BS Computer Engineering</h3><p>National University of Technology, Islamabad</p></div>
            </li>
          </ul>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-content">
            <div>
              <h2 id="contact-title">Let&apos;s work together.</h2>
              <p>Get in touch about freelance and contract work in DevOps, cloud engineering, and site reliability.</p>
            </div>
            <div className="actions">
              <a className="button button-primary" href={links.email}><Mail size={17} aria-hidden="true" /> Email me</a>
              <a className="button button-secondary" href={links.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
