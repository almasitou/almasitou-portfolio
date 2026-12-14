'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import styles from './Rrs.module.css';

const copy = {
  ru: {
    options: ['Варианты ИИ', 'Всё меню'],
    captions: [
      'Слева — снимок с подноса. Справа гость выбирает блюдо из трёх вариантов.',
      'Поиск открывается справа. Снимок остаётся на месте, чтобы гость видел, какую позицию уточняет.',
    ],
    zoom: 'Увеличить экран', close: 'Закрыть', label: 'Как уточнить блюдо',
  },
  en: {
    options: ['AI suggestions', 'Full menu'],
    captions: [
      'The tray photo stays on the left. On the right, the guest can choose from three suggestions.',
      'Search opens on the right. The photo stays in place so the guest can see which dish they’re identifying.',
    ],
    zoom: 'Enlarge screen', close: 'Close', label: 'How to identify a dish',
  },
};

export default function RrsDish({ section, lang }) {
  const t = copy[lang] || copy.en;
  const [index, setIndex] = useState(0);
  const viewer = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const screen = section.images[index];
  return (
    <div className={`od-case-evidence ${styles.dish}`}>
      <div className={styles.demo}>
        <div className={styles.switcher} role="group" aria-label={t.label}>
          {t.options.map((option, i) => (
            <button type="button" key={option} aria-pressed={i === index}
              onClick={() => setIndex(i)}>{option}</button>
          ))}
        </div>
        <button className={styles.zoom} type="button" aria-haspopup="dialog" aria-label={t.zoom + ' — ' + screen.title}
          onClick={() => { setExpanded(true); viewer.current.showModal(); }}>
          <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height}
            sizes="(min-width: 1240px) 723px, (min-width: 950px) 59vw, 86vw" quality={90} />
          <span><Maximize2 size={16} aria-hidden="true" /></span>
        </button>
        <p aria-live="polite">{t.captions[index]}</p>
      </div>
      <div className={`od-case-copy-card ${styles.reason}`}>
        <h3>{section.title}</h3><p>{section.body}</p>
      </div>
      <dialog ref={viewer} className="od-case-viewer" aria-label={screen.title} onClose={() => setExpanded(false)}
        onClick={event => { if (event.target === viewer.current) viewer.current.close(); }}>
        <button className="od-case-viewer-close" type="button" aria-label={t.close} onClick={() => viewer.current.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        <div className="od-case-viewer-media">
          {expanded && <Image src={screen.src} width={screen.width} height={screen.height} alt={screen.title} quality={90} sizes="94vw" loading="eager" />}
        </div>
      </dialog>
    </div>
  );
}
