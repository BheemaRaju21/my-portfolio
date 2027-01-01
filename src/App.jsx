import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight, ArrowUp, ChevronLeft, ChevronRight, Github, Linkedin, Mail, MapPin, Menu,
  Code2, Database, BrainCircuit, GraduationCap, BarChart3, Phone, Send, Globe, Cpu, Wrench, X
, HardDrive, Sun, Moon, Download, Table, Sigma, LineChart, Gauge, Cloud, Braces, Atom, GitBranch, LayoutGrid
} from 'lucide-react';
import { profile, education, skillGroups, projects, certifications, tools } from './data.js';
import { SqlLab, Typing, Network, AboutTabs } from './Advanced.jsx';

const navItems = ['Home', 'About', 'Education', 'Skills', 'Tools', 'Projects', 'SQL Lab', 'Certifications', 'Resume', 'Contact'];
const toolIcons = { Code2, Database, HardDrive, BarChart3, BrainCircuit, Table, Sigma, LineChart, Gauge, Cloud, Braces, Atom, GitBranch, Github };
const skillIcons = [Code2, BrainCircuit, BarChart3, Database, Globe, Cpu, Wrench];
const projectFilters = {
  All: () => true,
  'Machine Learning': p => p.category.includes('Machine Learning'),
  Data: p => /Data/.test(p.category),
  Web: p => ['Frontend Development', 'Full Stack Development'].includes(p.category),
  Python: p => p.tags.includes('Python'),
};
const issuers = ['All', ...new Set(certifications.map(c => c.issuer))];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cards follow the pointer: a soft spotlight and a slight 3D tilt.
const tilt = {
  onPointerMove: e => {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
  },
  onPointerLeave: e => ['--rx', '--ry'].forEach(p => e.currentTarget.style.removeProperty(p)),
};

// The profile card turns further than other cards, so its layers separate in depth.
const depth = {
  onPointerMove: e => {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`);
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`);
  },
  onPointerLeave: tilt.onPointerLeave,
};

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title reveal"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Filters({ label, options, value, onChange }) {
  return <div className="filters" role="group" aria-label={label}>{options.map(o => <button key={o} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>;
}

function ContactSection() {
  const [status, setStatus] = useState('idle');
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {});
  const send = async e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!window.location.hostname.endsWith('netlify.app')) {
      const d = new FormData(form);
      const body = `${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.get('topic'))}&body=${encodeURIComponent(body)}`;
      setStatus('mail');
      return;
    }
    setStatus('sending');
    try {
      // Netlify Forms receives this once the site is deployed on Netlify.
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setText('');
      setStatus('sent');
    } catch { setStatus('error'); }
  };
  const details = [
    profile.phone && [Phone, 'Call Me', profile.phone],
    profile.email && [Mail, 'E-mail', profile.email],
    [MapPin, 'Location', profile.location],
    profile.linkedin && [Linkedin, 'LinkedIn', 'Bheema Raju', profile.linkedin],
    [Github, 'GitHub', 'BheemaRaju21', profile.github],
    [Globe, 'Portfolio', 'My Portfolio', 'https://bheemaraju21.github.io/my-portfolio/'],
  ].filter(Boolean);
  return <section className="section-wrap section" id="contact">
    <div className="contact-head reveal"><h2>Contact Me</h2><p>Get in touch</p></div>
    <div className="contact-grid">
      <ul className="contact-list reveal">{details.map(([Icon, label, value, url]) => <li key={label}><span><Icon size={20}/></span><div><h3>{label}</h3>{url ? <a href={url} target="_blank" rel="noreferrer">{value}</a> : <p>{value}</p>}</div></li>)}</ul>
      <form className="contact-form reveal" name="contact" onSubmit={send}>
        <input type="hidden" name="form-name" value="contact"/>
        <p hidden><label>Leave empty<input name="bot-field"/></label></p>
        <input id="c-name" name="name" placeholder="Your Name" aria-label="Your name" autoComplete="name" required/>
        <input id="c-email" name="email" type="email" placeholder="Your Email" aria-label="Your email" autoComplete="email" required/>
        <select id="c-topic" name="topic" aria-label="Reason for contact" defaultValue="Internship opportunity"><option>Internship opportunity</option><option>Job opportunity (2027 batch)</option><option>Project collaboration</option><option>Just saying hello</option></select>
        <textarea id="c-message" name="message" rows="6" placeholder="Your Message" aria-label="Your message" minLength="10" maxLength="1000" value={text} onChange={e => { setText(e.target.value); setCopied(false); }} required/>
        <p className="char-count">{text.length} / 1000</p>
        <button className="button button-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Message'} <Send size={16}/></button>
        <p className={`form-status ${status}`} role="status">{status === 'mail' && `Your email app should open with the message ready. Press send there, or email me at ${profile.email}.`}{status === 'sent' && 'Thank you. Your message was sent.'}{status === 'error' && 'Your message was not sent. Copy it and send it to me on LinkedIn.'}</p>
        {status === 'error' && <div className="project-actions"><button type="button" className="demo-btn" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button><a className="project-link" href={profile.linkedin} target="_blank" rel="noreferrer">Open LinkedIn <ArrowUpRight size={16}/></a></div>}
      </form>
    </div>
  </section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const [pFilter, setPFilter] = useState('All');
  const [cFilter, setCFilter] = useState('All');
  const [certIndex, setCertIndex] = useState(null);
  const [resume, setResume] = useState(false);
  const [mode, setMode] = useState(() => { try { return localStorage.getItem('mode') || 'dark'; } catch { return 'dark'; } });
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('mode', mode); } catch {}
  }, [mode]);
  // The Claude preview cannot open PDF files, so it shows an image of the resume there.
  const preview = window.location.hostname.includes('claude') || window.location.protocol === 'file:';
  const openResume = () => preview ? setResume(true) : window.open(profile.resume, '_blank', 'noopener');
  useEffect(() => {
    if (!resume) return;
    const onKey = e => { if (e.key === 'Escape') setResume(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resume]);
  const shownProjects = projects.filter(projectFilters[pFilter]);
  const shownCerts = certifications.filter(c => cFilter === 'All' || c.issuer === cFilter);
  const openCert = certIndex === null ? null : shownCerts[certIndex];
  const step = d => setCertIndex(i => (i + d + shownCerts.length) % shownCerts.length);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let current = '';
      navItems.forEach(n => {
        const el = document.getElementById(n.toLowerCase().replace(' ', '-'));
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = n;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pFilter, cFilter]);

  useEffect(() => {
    if (certIndex === null) return;
    const onKey = e => {
      if (e.key === 'Escape') setCertIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certIndex, cFilter]);

  return (
    <div className="app">
      <div className="progress" style={{ transform: `scaleX(${progress})` }}/>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">{profile.initials}</span><span>{profile.name} <em>| Portfolio</em></span></a>
        <button type="button" className="icon-button mode-toggle" aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}>{mode === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="menu-toggle icon-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(item => <a key={item} className={active === item ? 'active' : ''} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={closeMenu}>{item}</a>)}
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <Network/>
          <div className="hero-copy">
            <h1>Hi, I'm<br/>{profile.name.split(' ').map(w => <React.Fragment key={w}>{w}<br/></React.Fragment>)}</h1>
            <h2><Typing words={['Software Developer', 'Python Developer', 'SQL Developer', 'Data Analyst']}/></h2>
            <p className="hero-intro">{profile.summary}</p>
            <div className="social-row">
              {profile.resume && <button type="button" className="resume-btn" onClick={openResume}>Resume</button>}
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20}/></a>}
              {profile.email && <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20}/></a>}
            </div>
          </div>
          <div className="blob">
            <svg width="0" height="0" aria-hidden="true"><clipPath id="blob-shape" clipPathUnits="objectBoundingBox"><path d="M.49 0C.82 0 1 .16 1 .40C1 .70 .74 1 .51 1C.27 1 0 .62 0 .33C0 .12 .18 0 .49 0Z"/></clipPath></svg>
            <div className="blob-fill"><img src={profile.photo} alt={profile.name}/></div>
          </div>
        </section>

        <section className="section-wrap section" id="about">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious mind. Practical builder." text="A quick introduction to who I am and what I enjoy working on."/>
          <div className="about-grid with-photo">
            <figure className="about-photo reveal"><img src="full.jpg" alt="Bheema Raju, full-length portrait" width="900" height="1200"/></figure>
            <AboutTabs about={profile.about} onResume={openResume}/>
          </div>
        </section>

        <section className="section section-wrap" id="education">
          <SectionTitle eyebrow="MY BACKGROUND" title="Education" text="The academic journey behind my technical foundation."/>
          <div className="timeline">{education.map(item => <article className="timeline-item reveal" key={item.degree}><div className="timeline-marker"><GraduationCap size={18}/></div><div className="timeline-content glass tilt" {...tilt}><span className="timeline-date">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}</div>
        </section>

        <section className="section section-wrap" id="skills">
          <SectionTitle eyebrow="MY TOOLKIT" title="Technical skills" text="Technologies and concepts I have been learning and applying in projects."/>
          <div className="skills-grid">{skillGroups.map((group, i) => { const Icon = skillIcons[i % skillIcons.length]; return <article className="skill-card glass tilt reveal" key={group.title} {...tilt}><div className="skill-card-head"><span className="skill-icon"><Icon size={18}/></span><h3>{group.title}</h3></div><div className="tags">{group.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div></article>; })}</div>
        </section>

        <section className="section section-wrap" id="tools">
          <div className="contact-head reveal"><h2><LayoutGrid size={34}/> Tools &amp; Platforms</h2><p>Technologies, databases and analytics tools I work with</p></div>
          <div className="tools-grid">{tools.map(tool => { const Icon = toolIcons[tool.icon]; return <article className="tool-card reveal" key={tool.name} tabIndex="0"><span className="tool-tip">{tool.about}</span><Icon size={38}/><h3>{tool.name}</h3><em>{tool.level}</em></article>; })}</div>
        </section>

        <section className="section section-wrap" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects I've worked on" text="A few projects that reflect my interests and developing skills."/>
          <Filters label="Filter projects" options={Object.keys(projectFilters)} value={pFilter} onChange={setPFilter}/>
          <div className="projects-grid">{shownProjects.map((project, i) => <article className="project-card glass tilt reveal" key={project.title} {...tilt}><div className="project-top"><span className="project-number">{String(i + 1).padStart(2, '0')}</span><span className="project-category">{project.category}</span></div>{project.image && <img className="project-shot" src={project.image} alt={`Screenshot of ${project.title}`}/>}<h3>{project.title}</h3><p>{project.description}</p><ul className="points">{project.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><div className="project-actions">{project.demo && <a className="demo-btn" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}{project.url && <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={17}/></a>}</div></article>)}</div>
        </section>

        <SqlLab/>

        <section className="section section-wrap" id="certifications">
          <SectionTitle eyebrow="CONTINUOUS LEARNING" title="Certifications" text="Professional courses and certifications."/>
          <Filters label="Filter certifications" options={issuers} value={cFilter} onChange={v => { setCertIndex(null); setCFilter(v); }}/>
          <div className="cert-grid">{shownCerts.map((cert, i) => <article className="cert-card glass tilt reveal" key={cert.name} {...tilt}><button className="cert-thumb" onClick={() => setCertIndex(i)} aria-label={`View ${cert.name} certificate`}><img src={cert.image} alt={`${cert.name} certificate`}/><span>View</span></button><h3>{cert.name}</h3><p>{cert.issuer} · {cert.year}</p>{cert.url && <a className="text-link" href={cert.url} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={15}/></a>}</article>)}</div>
        </section>

        <section className="section section-wrap" id="resume">
          <div className="contact-head reveal"><h2>Resume</h2><p>One page: education, skills, projects and certifications</p></div>
          <div className="resume-actions reveal">
            {!preview && <a className="demo-btn" href={profile.resume} download="Bonala_Bheema_Raju_Resume.pdf"><Download size={16}/> Download Resume</a>}
            <button type="button" className="resume-btn" onClick={openResume}>View Resume</button>
          </div>
          {preview && <p className="resume-note">The Download Resume button appears on the deployed website.</p>}
        </section>

        <ContactSection/>
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} {profile.name}. Built with React & Vite.</span><a href="#home">Back to top ↑</a></footer>
      {progress > 0.1 && <a className="to-top icon-button" href="#home" aria-label="Back to top"><ArrowUp size={18}/></a>}
      {resume && <div className="resume-view" role="dialog" aria-modal="true" aria-label="Resume" onClick={() => setResume(false)}>
        <div className="resume-bar" onClick={e => e.stopPropagation()}>{!window.location.hostname.includes('claude') && <a className="demo-btn" href={profile.resume} download>Download PDF</a>}<button autoFocus type="button" className="demo-btn" onClick={() => setResume(false)}>Close <X size={16}/></button></div>
        <img src="resume.jpg" alt="Resume of Bonala Bheema Raju" onClick={e => e.stopPropagation()}/>
      </div>}
      {openCert && <div className="lightbox" role="dialog" aria-modal="true" aria-label={openCert.name} onClick={() => setCertIndex(null)}>
        <img src={openCert.image} alt={`${openCert.name} certificate`} onClick={e => e.stopPropagation()}/>
        <p>{openCert.name} · {certIndex + 1} of {shownCerts.length}</p>
        <div onClick={e => e.stopPropagation()}><button className="icon-button" aria-label="Previous" onClick={() => step(-1)}><ChevronLeft size={20}/></button><button autoFocus className="icon-button" aria-label="Close" onClick={() => setCertIndex(null)}><X size={20}/></button><button className="icon-button" aria-label="Next" onClick={() => step(1)}><ChevronRight size={20}/></button></div>
      </div>}
    </div>
  );
}

export default App;
