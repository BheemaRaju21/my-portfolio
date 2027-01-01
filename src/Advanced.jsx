import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { projects, certifications, tools } from './data.js';

const tables = {
  projects: projects.map((p, i) => ({ id: i + 1, title: p.title, category: p.category, tech: p.tags.join(', ') })),
  certificates: certifications.map((c, i) => ({ id: i + 1, name: c.name, issuer: c.issuer, year: +c.year.slice(-4) })),
  tools: tools.map(t => ({ name: t.name, level: t.level })),
};

const samples = [
  ['All projects', 'SELECT id, title, category\nFROM projects'],
  ['Certificates by issuer', 'SELECT issuer, COUNT(*) AS how_many\nFROM certificates\nGROUP BY issuer\nORDER BY how_many DESC'],
  ['Python projects', "SELECT title, tech\nFROM projects\nWHERE tech LIKE '%Python%'"],
  ['Tools used in projects', "SELECT name\nFROM tools\nWHERE level = 'Used in projects'"],
];

function run(sql) {
  const q = sql.trim().replace(/;$/, '');
  if (!/^select\s/i.test(q) || q.includes(';') || /\binto\b|\brequire\b/i.test(q)) return { error: 'Only a single SELECT query is allowed here.' };
  try {
    const alasql = window.alasql;
    const db = new alasql.Database();
    Object.entries(tables).forEach(([name, rows]) => { db.exec(`CREATE TABLE ${name}`); db.tables[name].data = rows.map(r => ({ ...r })); });
    return { rows: db.exec(q) };
  } catch (e) { return { error: `Query error: ${String(e.message).split('\n')[0]}` }; }
}

export function SqlLab() {
  const [sql, setSql] = useState(samples[1][1]);
  const [result, setResult] = useState(() => run(samples[1][1]));
  const use = q => { setSql(q); setResult(run(q)); };
  const columns = result.rows?.length ? Object.keys(result.rows[0]) : [];
  return <section className="section section-wrap" id="sql-lab">
    <div className="contact-head"><h2>SQL Lab</h2><p>Query my portfolio with real SQL. Edit the query and press Run.</p></div>
    <div className="filters" role="group" aria-label="Sample queries">{samples.map(([label, q]) => <button key={label} aria-pressed={sql === q} onClick={() => use(q)}>{label}</button>)}</div>
    <div className="sql-grid">
      <form className="sql-editor" onSubmit={e => { e.preventDefault(); setResult(run(sql)); }}>
        <label htmlFor="sql-input">Query</label>
        <textarea id="sql-input" spellCheck="false" rows="7" value={sql} onChange={e => setSql(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setResult(run(sql)); } }}/>
        <button className="demo-btn"><Play size={14}/> Run query</button>
        <small>Tables: projects (id, title, category, tech), certificates (id, name, issuer, year), tools (name, level)</small>
      </form>
      <div className="sql-result" aria-live="polite">{result.error ? <p className="sql-error">{result.error}</p> : !result.rows.length ? <p>No rows matched.</p> : <><table><thead><tr>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead><tbody>{result.rows.map((r, i) => <tr key={i}>{columns.map(c => <td key={c}>{String(r[c])}</td>)}</tr>)}</tbody></table><small>{result.rows.length} row{result.rows.length > 1 ? 's' : ''}</small></>}</div>
    </div>
  </section>;
}

const count = list => Object.entries(list.reduce((m, k) => ({ ...m, [k]: (m[k] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
function Bars({ title, data }) {
  const max = data[0][1];
  return <article className="chart-card"><h3>{title}</h3>{data.map(([label, n]) => <div className="bar-row" key={label}><span>{label}</span><i><b style={{ width: `${n / max * 100}%` }}/></i><strong>{n}</strong></div>)}</article>;
}
export function Insights() {
  return <section className="section section-wrap" id="insights">
    <div className="contact-head"><h2>Portfolio Insights</h2><p>Live counts from the data on this site</p></div>
    <div className="charts-grid">
      <Bars title="Certificates by issuer" data={count(certifications.map(c => c.issuer))}/>
      <Bars title="Most used in my projects" data={count(projects.flatMap(p => p.tags)).slice(0, 6)}/>
    </div>
  </section>;
}

export function Typing({ words }) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [[w, n, dir], set] = useState([0, words[0].length, -1]);
  useEffect(() => {
    if (still) return;
    const full = words[w].length;
    const t = setTimeout(() => {
      if (dir < 0 && n === 0) set([(w + 1) % words.length, 0, 1]);
      else if (dir > 0 && n === full) set([w, n, -1]);
      else set([w, n + dir, dir]);
    }, dir > 0 ? (n === full ? 1800 : 70) : (n === full ? 1800 : 35));
    return () => clearTimeout(t);
  }, [w, n, dir]);
  return <span aria-label={words[0]}><span aria-hidden="true">{words[w].slice(0, n)}<i className="caret"/></span></span>;
}

export function Network() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, dots, frame;
    const size = () => {
      w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
      dots = Array.from({ length: Math.min(70, w / 18) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        ctx.fillStyle = '#58c9e066'; ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 7); ctx.fill();
        for (const b of dots.slice(i + 1)) {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) { ctx.strokeStyle = `rgba(88,201,224,${.22 * (1 - d / 110)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    size(); draw();
    const resize = () => { size(); if (still) draw(); };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas className="network" ref={ref} aria-hidden="true"/>;
}

export function AboutTabs({ about, onResume }) {
  const [lead, analyst, enjoy, skills, seeking] = about;
  const tabs = {
    'Who I am': <p>{analyst}</p>,
    'What I enjoy': <p>{enjoy}</p>,
    'Focus': <ul><li>Building useful web applications</li><li>Practicing SQL and database concepts</li><li>Exploring machine learning</li><li>Growing through hands-on projects</li></ul>,
    'Looking for': <p>{seeking}</p>,
  };
  const [tab, setTab] = useState('Who I am');
  return <div className="about-panel">
    <p className="about-lead">{lead}</p>
    <div className="filters" role="group" aria-label="About me">{Object.keys(tabs).map(t => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
    <div className="about-body">{tabs[tab]}</div>
    <div className="tags">{skills.replace('Skills & Interests: ', '').split(' | ').map(s => <span className="tag" key={s}>{s}</span>)}</div>
    <button type="button" className="resume-btn" onClick={onResume}>View resume</button>
  </div>;
}
