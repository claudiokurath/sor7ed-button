'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { animalKeys, animals, questions, scoreAnimals, type AnimalKey } from '@/lib/reflections/procrastination'
import styles from './ProcrastinationAnimal.module.css'

type Stage = 'intro' | 'question' | 'result'
const emptyAnswers = (): (AnimalKey | null)[] => questions.map(() => null)

export default function ProcrastinationAnimalApp() {
  const [stage, setStage] = useState<Stage>('intro')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState(emptyAnswers)
  const heading = useRef<HTMLHeadingElement>(null)
  const completed = answers.filter(answer => answer !== null).length
  const question = questions[current]
  const result = stage === 'result' && completed === questions.length
    ? scoreAnimals(answers as AnimalKey[]) : null

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    if (stage !== 'intro') heading.current?.scrollIntoView({ block: 'start' })
  }, [stage, current])

  function start() {
    setAnswers(emptyAnswers())
    setCurrent(0)
    setStage('question')
  }
  function back() {
    if (current === 0) setStage('intro')
    else setCurrent(value => value - 1)
  }
  function next() {
    if (answers[current] === null) return
    if (current === questions.length - 1) setStage('result')
    else setCurrent(value => value + 1)
  }
  function restart() {
    setAnswers(emptyAnswers())
    setCurrent(0)
    setStage('intro')
  }

  return <div className={styles.page}>
    <div className={styles.brand}><span>SOR7ED · THE PROCRASTINATION ZOO</span><Link href="/quizzes-and-tools">All quizzes and tools</Link></div>
    <section className={styles.card} aria-label="Procrastination animal quiz">
      {stage === 'intro' ? <>
        <p className={styles.eyebrow}>A tiny quiz for your big to-do list</p>
        <h1 ref={heading} tabIndex={-1}>WHAT’S YOUR <em>PROCRASTINATION ANIMAL?</em></h1>
        <p className={styles.intro}>Are you avoiding the task, or is the task avoiding you? Find out which creature is behind your delays.</p>
        <div className={styles.animalRow} aria-label="Bear, magpie, possum and squirrel">{animalKeys.map(key => <span key={key} aria-hidden="true">{animals[key].icon}</span>)}</div>
        <button className={styles.primary} onClick={start}>Find my animal</button>
        <p className={styles.note}>6 quick questions · Just for fun · No sign-in</p>
        <p className={styles.note}>A playful reflection, not a diagnosis. Answers stay on this page and clear when you reload.</p>
      </> : stage === 'question' ? <>
        <div className={styles.progressLabel}><span>Question {current + 1} of {questions.length}</span><span role="status">{completed} answered</span></div>
        <div className={styles.progress} role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={completed}><span style={{ width: `${completed / questions.length * 100}%` }} /></div>
        <h1 className={styles.question} ref={heading} tabIndex={-1}>{question.text}</h1>
        <fieldset className={styles.fieldset}>
          <legend>Choose the answer that fits best</legend>
          <div className={styles.choices}>{question.choices.map(([label, animal]) => <label className={styles.choice} key={`${current}-${animal}`}>
            <input type="radio" name={`answer-${current}`} value={animal} checked={answers[current] === animal}
              onChange={() => setAnswers(previous => previous.map((answer, index) => index === current ? animal : answer))} />
            <span>{label}</span>
          </label>)}</div>
        </fieldset>
        <div className={styles.actions}><button className={styles.back} onClick={back}>Back</button><button className={styles.primary} onClick={next} disabled={answers[current] === null}>{current === questions.length - 1 ? 'See my result' : 'Next'}</button></div>
      </> : result ? <>
        <div className={styles.resultIcon} aria-hidden="true">{animals[result.winner].icon}</div>
        <p className={styles.eyebrow}>Your procrastination animal is…</p>
        <h1 ref={heading} tabIndex={-1}>{animals[result.winner].name}</h1>
        <p className={styles.tagline}>{animals[result.winner].tagline}</p>
        <p>{animals[result.winner].description}</p>
        <aside className={styles.tip}><h2>TRY THIS NEXT TIME</h2><p>{animals[result.winner].tip}</p></aside>
        <section className={styles.breakdown} aria-labelledby="animal-breakdown"><h2 id="animal-breakdown">YOUR ANSWER BREAKDOWN</h2>
          {animalKeys.map(key => <div className={styles.scoreRow} key={key}>
            <span>{animals[key].shortName}</span><div className={styles.scoreTrack} aria-hidden="true"><span style={{ width: `${result.counts[key] / questions.length * 100}%` }} /></div><span>{result.counts[key]} of {questions.length}</span>
          </div>)}
          {result.tied.length > 1 ? <p className={styles.note}>It was a tie! Your first answer among the tied animals decided the result.</p> : null}
        </section>
        <button className={styles.primary} onClick={restart}>Take the quiz again</button>
        <p className={styles.note}>A playful result, not a diagnosis. Be kind to yourself.</p>
      </> : null}
    </section>
  </div>
}
