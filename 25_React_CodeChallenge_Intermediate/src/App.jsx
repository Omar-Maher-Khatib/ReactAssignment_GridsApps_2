import { useMemo, useState } from 'react';
import { challenges } from './challenges/challengesIndex';

export default function App() {
  const [activeId, setActiveId] = useState(1);

  const activeChallenge = useMemo(
    () => challenges.find((challenge) => challenge.id === activeId),
    [activeId]
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>25 Intermediate React Code Challenges</h1>
        <p>Click any task button to view the challenge and a live solution.</p>
      </header>

      <section className="button-grid">
        {challenges.map((challenge) => (
          <button
            key={challenge.id}
            className={`task-btn ${activeId === challenge.id ? 'active' : ''}`}
            onClick={() => setActiveId(challenge.id)}
          >
            {challenge.id}. {challenge.title}
          </button>
        ))}
      </section>

      {activeChallenge ? (
        <main className="challenge-card">
          <h2>
            Task {activeChallenge.id}: {activeChallenge.title}
          </h2>
          <p className="question">{activeChallenge.question}</p>
          <div className="solution-panel">
            <activeChallenge.Component />
          </div>
        </main>
      ) : null}
    </div>
  );
}
