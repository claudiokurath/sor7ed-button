"use client";

import { useEffect, useRef } from "react";
import "./quiz-cards.css";

export default function FeaturedQuizzes() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const touch = window.matchMedia('(hover: none)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    function update() {
      observer?.disconnect();
      const cards = grid.current?.querySelectorAll('.qh-card');
      cards?.forEach(card => card.classList.remove('is-on'));
      if (!touch.matches || reduced.matches || !('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle('is-on', entry.intersectionRatio > .6));
      }, { threshold: [0, .6, 1] });
      cards?.forEach(card => observer?.observe(card));
    }
    update();
    touch.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      observer?.disconnect();
      touch.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return <section id="quizzes" className="s7-wrap s7-quiz-section" aria-labelledby="featured-quizzes-heading">
    <p className="s7-eyebrow">Optional · A little curiosity, no pressure</p>
    <h2 className="s7-h2" id="featured-quizzes-heading">Quizzes. At your pace.</h2>
    <div className="qh-quiz" ref={grid} role="region" aria-label="Quiz previews">

  <a className="qh-card" href="https://www.planetsorted.com/brain-type">
    <span className="qh-tag">BRAIN TYPE TEST</span>
    <div className="qh-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <path className="qh-scrib" d="M201 130 Q198 158 190 167 Q181 175 163 184 Q145 194 130 188 Q114 182 105 172 Q95 163 88 146 Q81 130 84 110 Q87 91 100 81 Q113 70 132 64 Q150 57 171 58 Q192 59 208 75 Q224 92 228 108 Q232 125 230 148 Q228 170 212 188 Q195 205 174 211 Q152 217 129 211 Q105 205 89 191 Q73 176 70 151 Q66 126 68 106 Q70 86 91 72 Q111 58 131 52 Q151 46 172 52 Q193 59 207 75 Q221 91 227 113 Q233 134 227 153 Q222 173 207 186 Q193 199 172 199 Q152 199 134 197 Q117 195 105 180 Q92 164 88 146 Q84 127 90 113 Q97 100 107 87 Q117 74 135 77 Q154 79 164 83 Q174 87 184 94 Q194 102 196 117 Q197 133 195 140 Q193 147 182 153 Q172 160 162 163 Q152 166 142 168 Q132 171 121 164 Q109 157 103 142 Q98 126 101 113 Q104 100 111 91 Q118 82 135 75 Q151 69 164 75 Q177 81 192 92 Q206 103 215 116 Q224 129 218 147 Q212 165 201 179 Q189 193 170 199 Q151 205 133 200 Q115 195 97 183 Q79 171 72 149 Q64 128 73 109 Q82 90 95 72 Q108 55 128 52 Q149 48 169 54 Q189 59 208 72" fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path className="qh-tick" d="M80 135 L130 185 L225 80" fill="none" stroke="#111" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg></div>
    <h3 className="qh-q">What if it was never you?</h3>
    <div className="qh-foot"><span>Maybe it was just your wiring.</span><span className="qh-go"><span>Find out</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFBA2E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  <a className="qh-card" href="https://www.planetsorted.com/hidden-strength">
    <span className="qh-tag">HIDDEN STRENGTH TEST</span>
    <div className="qh-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <g><path className="qh-spark" d="M60 60v22M49 71h22" stroke="#111" strokeWidth="5" strokeLinecap="round"/><circle className="qh-spark" cx="245" cy="55" r="7" fill="#111"/><path className="qh-spark" d="M250 170v20M240 180h20" stroke="#111" strokeWidth="5" strokeLinecap="round"/><circle className="qh-spark" cx="50" cy="190" r="5" fill="#111"/></g>
      <path className="qh-shackle" d="M114 120 V92 a36 36 0 0 1 72 0 V120" fill="none" stroke="#111" strokeWidth="18" strokeLinecap="round"/>
      <rect x="90" y="118" width="120" height="104" rx="18" fill="#111"/>
      <circle cx="150" cy="160" r="14" fill="#FFBA2E"/><path d="M143 168h14l5 32h-24z" fill="#FFBA2E"/>
    </svg></div>
    <h3 className="qh-q">What are you hiding from yourself?</h3>
    <div className="qh-foot"><span>Your secret weapon, uncounted.</span><span className="qh-go"><span>Find out</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFBA2E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  <a className="qh-card" href="https://www.planetsorted.com/self-perception-gap">
    <span className="qh-tag">SELF-PERCEPTION GAP TEST</span>
    <div className="qh-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <g className="qh-you"><circle cx="118" cy="130" r="78" fill="none" stroke="#111" strokeWidth="7"/><text x="100" y="137" fontFamily="Jost,sans-serif" fontWeight="600" fontSize="18" letterSpacing="2" textAnchor="middle" fill="#111">YOU</text></g>
      <g className="qh-them"><circle cx="182" cy="130" r="78" fill="none" stroke="#111" strokeWidth="7" strokeDasharray="16 11"/><text x="200" y="137" fontFamily="Jost,sans-serif" fontWeight="600" fontSize="18" letterSpacing="2" textAnchor="middle" fill="#111">THEM</text></g>
      <text className="qh-mark" x="150" y="152" fontFamily="Anton,sans-serif" fontSize="64" textAnchor="middle" fill="#111">?</text>
    </svg></div>
    <h3 className="qh-q">Which one is the real you?</h3>
    <div className="qh-foot"><span>You see you. They see you.</span><span className="qh-go"><span>Find out</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFBA2E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  <a className="qh-card" href="https://www.planetsorted.com/procrastination-animal">
    <span className="qh-tag">PROCRASTINATION ANIMAL</span>
    <div className="qh-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <circle cx="150" cy="130" r="86" fill="none" stroke="#111" strokeWidth="7" />
      <path d="M150 60v10M220 130h-10M150 200v-10M80 130h10" stroke="#111" strokeWidth="7" strokeLinecap="round" />
      <g className="qh-clock-hand"><path d="M150 84v46l35 22" fill="none" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></g>
      <circle cx="150" cy="130" r="7" fill="#111" />
    </svg></div>
    <h3 className="qh-q">What keeps you waiting?</h3>
    <div className="qh-foot"><span>Six questions. One small start.</span><span className="qh-go"><span>Find out</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFBA2E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></div>
  </a>

    </div>
    <p className="s7-quiz-detail">Optional reflections, not diagnostic tests. Choose what interests you and go at your own pace.</p>
  </section>;
}
