import Image from 'next/image';
import { ArrowRight, Check, FileText, Search } from 'lucide-react';
import { rrsCopy } from './rrs-copy';
import s from './Rrs.module.css';

const photos = ['drink', 'soup', 'cutlets', 'bread'];
const checks = [[false, true, true], [true, true, false], [true, true, false], [false, false, true]];
const ids = ['brief', 'research', 'approach', 'decisions', 'outcome'];

function Lead({ label, title, children }) {
  return (
    <div className={`od-case-copy-card ${s.lead}`}>
      <h2>{label}</h2>
      <div className={s.statement}>{title}</div>
      {children && <p>{children}</p>}
    </div>
  );
}

function DishPhoto({ name }) {
  return <Image src={`/showcase/layers/rrs-${name}.webp`} alt="" width={224} height={229} loading="lazy" unoptimized />;
}

// Button crops from specify-soup, dishes-overlapped and alcoholic-drink, respectively.
const actions = [
  { file: 'menu', height: 128, label: 'Choose from menu' },
  { file: 'retry', height: 141, label: 'Retry recognition' },
  { file: 'staff', height: 134, label: 'Call administrator' },
];

function Detail({ index }) {
  const { file, height, label } = actions[index];
  return (
    <div className={s.detail}>
      <Image src={`/showcase/rrs-action-${file}.webp`} alt={label} lang="en" width={560} height={height} unoptimized />
    </div>
  );
}

function Board({ t }) {
  return (
    <figure className={s.board}>
      <figcaption><strong>{t.boardTitle}</strong><span>{t.boardLabel}</span></figcaption>
      <div className={s.surface}>
        {t.columns.map(([head, first, second]) => (
          <div key={head} className={s.lane}>
            <strong>{head}</strong>
            <div>{first}</div>
            <div>{second}</div>
          </div>
        ))}
        <div className={s.paper}>
          <strong><FileText size={20} />{t.guide}</strong>
          <ol>{t.questions.map(q => <li key={q}>{q}</li>)}</ol>
        </div>
      </div>
    </figure>
  );
}

function Sketch({ mode, t }) {
  return (
    <div className={s.sketch} aria-hidden="true">
      {mode === 0 && <><div className={s.search}><Search size={13} />{t.search}</div>
        <div className={s.thumbs}>{photos.slice(1).map(name => <DishPhoto name={name} key={name} />)}</div></>}
      {mode === 1 && <><div className={s.thumbs}>{photos.map(name => <div key={name}><DishPhoto name={name} /><Check size={12} /></div>)}</div>
        <div className={s.action}>{t.check} <ArrowRight size={13} /></div></>}
      {mode === 2 && <><div className={s.total}>{t.total}<strong>40,20 €</strong></div>
        <div className={s.action}>{t.pay} <ArrowRight size={13} /></div></>}
    </div>
  );
}

function Comparison({ t }) {
  return (
    <div className={s.compare}>
      <div className={s.axis}>{t.axis[0]}<span />{t.axis[1]}</div>
      <div className={s.choices}>
        {t.choices.map(([name, text], i) => (
          <div key={name}>
            {i === 1 && <small>{t.selected}</small>}
            <Sketch mode={i} t={t} />
            <strong>{name}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <table aria-label={t.variants}>
        <thead><tr>{t.table.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{t.criteria.map((name, i) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {checks[i].map((on, index) => <td key={index}>
              <span className={on ? s.yes : s.no} role="img" aria-label={on ? t.yes : t.no}>
                {on && <Check size={14} strokeWidth={3} aria-hidden="true" />}
              </span>
            </td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export function RrsBrief({ project, lang }) {
  const t = rrsCopy[lang];
  return (
    <>
      <nav className={s.contents} aria-label={project.name}>
        {t.nav.map((name,i) => <a key={name} href={`#${ids[i]}`}>{name}</a>)}
      </nav>
      <section id="brief" className={`${s.chapter} ${s.brief}`}>
        <Lead label={t.nav[0]} title={t.context}>{project.problem}</Lead>
        <figure className={s.queue}>
          <Image src="/showcase/rrs-lunch-queue.webp" width={1536} height={1024} alt={t.queue} unoptimized />
          <figcaption>{t.illustration}</figcaption>
        </figure>
      </section>
      <section id="research" className={s.chapter}>
        <Lead label={t.evidence} title={t.why}>{project.difficulty}</Lead>
        <Board t={t} />
        <p className={`od-case-copy-card ${s.takeaway}`}>{t.synthesis}</p>
      </section>
      <section id="approach" className={s.chapter}>
        <Lead label={t.variants} title={t.decide}>{t.variantIntro}</Lead>
        <Comparison t={t} />
        <p className={`od-case-copy-card ${s.takeaway}`}>{project.tradeoff}</p>
      </section>
      <div className={s.chapter}>
        <Lead label={t.solutions} title={t.cut}>{t.cutIntro}</Lead>
        <div className={s.cuts}>
          {t.cuts.map(([name, description], i) => (
            <div key={name}>
              <Detail index={i} />
              <div className="od-case-copy-card">
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function RrsClosing({ lang, project }) {
  const t = rrsCopy[lang];
  return (
    <section className={`od-case-copy-card ${s.chapter} ${s.results}`} id="outcome">
      <h2>{t.impact}</h2>
      <dl className={s.score} aria-label={t.metric}>
        {project.metrics.map(([value, label]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>{project.outcome}</p>
      <p className={s.launch}>{t.rollout}</p>
    </section>
  );
}