
'use client';

import Link from 'next/link';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';
import { useCyberShield } from '../context/CyberShieldContext';
import ProgressBar from './ProgressBar';

const tasks = [
  'Open the official account recovery page.',
  'Reset the affected account password.',
  'Check recovery email and phone details.',
  'Review recent login activity.',
  'Sign out of unknown active sessions.',
  'Enable two-factor authentication.',
  'Review connected app permissions.',
];

export default function RecoveryChecklist() {
  const {
    checklist,
    toggleTask,
    resetChecklist,
    completedCount,
    checklistProgress,
  } = useCyberShield();

  return (
    <section className="checklist-panel">
      <div className="checklist-top">
        <div>
          <span className="eyebrow">YOUR RECOVERY PLAN</span>
          <h2>One step at a time.</h2>
          <p>
            Check off each item as you complete it on the official account
            website.
          </p>
        </div>

        <div className="count-badge">
          {completedCount}
          <span> / 7</span>
        </div>
      </div>

      <ProgressBar
        value={checklistProgress}
        label="Checklist progress"
      />

      <div className="task-list">
        {tasks.map((task, i) => (
          <label
            className={`task-row ${checklist[i] ? 'task-done' : ''}`}
            key={task}
          >
            <input
              type="checkbox"
              checked={checklist[i]}
              onChange={() => toggleTask(i)}
            />

            <span className="custom-check">
              <Check size={14} />
            </span>

            <span className="task-num">
              {String(i + 1).padStart(2, '0')}
            </span>

            <span className="task-text">{task}</span>
          </label>
        ))}
      </div>

      {completedCount === 7 && (
        <div className="complete-banner" role="status">
          <span className="success-dot">
            <Check size={16} />
          </span>

          <div>
            <strong>Checklist complete</strong>
            <p>
              You’ve worked through all seven recovery steps. Keep
              monitoring your account for anything unusual.
            </p>
          </div>
        </div>
      )}

      <div className="checklist-actions">
        <Link className="button button-secondary" href="/recovery">
          <ArrowLeft size={16} />
          Back to recovery guide
        </Link>

        <button className="text-button" onClick={resetChecklist}>
          <RotateCcw size={15} />
          Reset checklist
        </button>
      </div>
    </section>
  );
}
