import Image from 'next/image';
import CaseScreens from './CaseScreens';
import { avroraCopy } from './avrora-copy';
import s from './AvroraStory.module.css';

const anchors = ['brief', 'research', 'approach', 'inventory', 'outcome'];
const planDetails = [['by-product', 630, 141], ['by-material', 630, 141]];
const stockDetails = [['updated', 780, 116], ['sync', 1000, 99]];

function Panel({ label, title, children }) {
  return (
    <div className={`od-case-copy-card ${s.panel}`}>
      <h2>{label}</h2>
      {title && <strong className={s.title}>{title}</strong>}
      {children && <p>{children}</p>}
    </div>
  );
}

function Handoffs({ t }) {
  return (
    <figure className={s.map}>
      <figcaption><strong>{t.map}</strong><span>{t.note}</span></figcaption>
      <ol>
        {t.steps.map(([role, question, text, artifact], i) => (
          <li key={role}>
            <div><span>0{i + 1}</span>{role}</div>
            <strong>{question}</strong>
            <p>{text}</p>
            <footer>{artifact}</footer>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Details({ items, crops }) {
  return (
    <div className={s.pair}>
      {items.map(([label, text, alt], i) => {
        const [file, width, height] = crops[i];
        return (
          <figure className="od-case-copy-card" key={file}>
            <div className={s.sample} data-crop={file}>
              <Image unoptimized src={`/showcase/avrora-${file}.webp`} alt={alt} width={width} height={height} />
            </div>
            <figcaption><h3>{label}</h3><p>{text}</p></figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function AvroraStory({ project, lang }) {
  const t = avroraCopy[lang];
  const [overview, materials, warehouse, roles] = project.sections;
  return (
    <div className={s.story}>
      <nav aria-label={project.name}>
        {t.nav.map((label, i) => <a key={label} href={`#${anchors[i]}`}>{label}</a>)}
      </nav>
      <section id="brief" className={s.brief}>
        <Panel label={t.nav[0]} title={t.question}>{project.problem}</Panel>
        <figure className={s.factory}>
          <Image unoptimized src="/showcase/avrora-factory.webp" alt={t.factory} width={1536} height={1024} />
          <figcaption>{t.credit}</figcaption>
        </figure>
      </section>
      <section id="research">
        <div className={s.pair}>
          <Panel label={t.role}>{project.contribution}</Panel>
          <Panel label={t.field}>{project.research.body}</Panel>
        </div>
        <Handoffs t={t} />
        <Panel label={t.finding}>{t.insight}</Panel>
      </section>
      <section id="approach">
        <Panel label={t.choice} title={t.title}>{project.tradeoff}</Panel>
        <Details items={t.views} crops={planDetails} />
        <figure className={s.columns}>
          <figcaption>{t.columns}</figcaption>
          <div className={s.strip} role="img" aria-label={t.headings}>
            {[0, 1, 2].map(i => (
              <span key={i}>
                <Image unoptimized src="/showcase/avrora-materials.webp" alt="" width={1400} height={126} />
              </span>
            ))}
          </div>
        </figure>
      </section>
      <section id="decisions" aria-label={t.nav[2]}>
        <CaseScreens sections={[overview, materials]} lang={lang} />
      </section>
      <section id="inventory">
        <Panel label={t.exception} title={t.stale}>{t.intro}</Panel>
        <Details items={t.sync} crops={stockDetails} />
        <CaseScreens sections={[warehouse]} lang={lang} />
      </section>
      <section>
        <Panel label={t.review}>{t.check}</Panel>
        <CaseScreens sections={[roles]} lang={lang} />
      </section>
      <section id="outcome">
        <Panel label={t.nav[4]} title={t.result} />
        <div className={s.pair}>
          <Panel label={t.before}>{t.baseline}</Panel>
          <Panel label={t.after}>{project.outcome}</Panel>
        </div>
      </section>
    </div>
  );
}
