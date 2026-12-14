import Image from 'next/image';
import { Armchair } from 'lucide-react';
import clips from '@/lib/case-clips.json';
import CaseStoreLinks from './CaseStoreLinks';
import styles from './CaseAnalysis.module.css';
import outcome from './CaseOutcome.module.css';

function SeatComparison({ ru }) {
  return (
    <fieldset className={styles.cinema}>
      <legend className="sr-only">{ru ? 'Сравнить количество нажатий' : 'Compare tap counts'}</legend>
      <div className={styles.selector}>
        <span>{ru ? 'Взрослых билетов' : 'Adult tickets'}</span>
        {[2, 5, 10].map(count => (
          <label key={count}>
            <input type="radio" name="seats" value={count} defaultChecked={count === 10} />
            <span>{count}</span>
          </label>
        ))}
      </div>
      <div className={styles.seats} aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => <Armchair key={i} />)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {[2, 5, 10].map(count => (
          <div className={styles.calc} data-count={count} key={count}>
            <div>
              <span>{ru ? 'Место + выбор тарифа' : 'Seat + fare choice'}</span>
              <strong>{count * 2}</strong>
            </div>
            <div>
              <span>{ru ? 'Взрослый по умолчанию' : 'Adult by default'}</span>
              <strong>{count}</strong>
            </div>
          </div>
        ))}
      </div>
      <small>{ru ? 'Расчёт нажатий только для выбора свободных мест' : 'Modelled taps for selecting available seats only'}</small>
    </fieldset>
  );
}

function Evidence({ study, copy, ru }) {
  return (
    <div className={styles.board}>
      {study.clips ? study.clips.map((key, i) => (
        <figure key={key} className={styles.clip}>
          {copy.captions && <figcaption><span>0{i + 1}</span>{copy.captions[i]}</figcaption>}
          <Image {...clips[key]} alt={copy.alt[i]} unoptimized />
        </figure>
      )) : <SeatComparison ru={ru} />}
    </div>
  );
}

export function CaseAnalysis({ study, lang, project }) {
  const ru = lang === 'ru';
  const copy = study[lang];
  return (
    <div className={styles.story}>
      <nav aria-label={ru ? 'Разделы кейса' : 'Case sections'}>
        {copy.test && <a href="#research">{ru ? 'Исследование' : 'Research'}</a>}
        <a href="#brief">{copy.focus}</a>
        <a href="#decisions">{ru ? 'Интерфейс' : 'Interface'}</a>
        <a href="#outcome">{ru ? 'Результат' : 'Outcome'}</a>
      </nav>
      {copy.test && (
        <section className={`od-case-chapter ${styles.test}`} id="research" aria-labelledby="test-title">
          <div className={`od-case-copy-card ${styles.notes}`}>
            <h2 id="test-title">{copy.method}</h2>
            <strong>{copy.question}</strong>
            <p>{project.problem}</p>
            <h3>{ru ? 'Как проверял' : 'Method'}</h3>
            <p>{copy.test}</p>
            <h3>{ru ? 'Что изменил' : 'What changed'}</h3>
            <p>{copy.feedback}</p>
          </div>
          <figure className={styles.photo}>
            <Image {...clips['skibo-test']} unoptimized alt="" />
          </figure>
        </section>
      )}
      <section className={`od-case-chapter ${styles.analysis}`} id="brief" aria-labelledby="brief-title">
        <div className={`od-case-copy-card ${styles.notes}`}>
          <h2 id="brief-title">{copy.focus}</h2>
          <strong>{copy.title}</strong>
          <p>{copy.detail}</p>
          <h3 id="approach">{ru ? 'Моё решение' : 'My decision'}</h3>
          <p>{copy.choice}</p>
        </div>
        <Evidence study={study} copy={copy} ru={ru} />
      </section>
    </div>
  );
}

export function CaseResult({ copy, project, lang }) {
  const ru = lang === 'ru';
  return (
    <section className={`od-case-chapter od-case-copy-card ${outcome.block}`} id="outcome" aria-labelledby={copy.result ? "outcome-title" : "contribution-title"}>
      {copy.result && (
        <>
          <h2 id="outcome-title">{ru ? 'Результат' : 'Outcome'}</h2>
          <div className={outcome.title}>{copy.result}</div>
        </>
      )}
      <div className={outcome.pair}>
        <div><h3 id="contribution-title">{ru ? 'Мой вклад' : 'My contribution'}</h3><p>{project.contribution}</p></div>
        <div><h3>{project.stage}</h3><p>{copy.scope} {copy.limit}</p><CaseStoreLinks links={project.storeLinks} /></div>
      </div>
    </section>
  );
}
