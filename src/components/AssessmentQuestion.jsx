// import { Check } from 'lucide-react';
// export default function AssessmentQuestion({ item, answer, onSelect, index }) { return <fieldset className="question-card"><legend className="sr-only">Question {index + 1}</legend><span className="eyebrow">QUESTION {String(index + 1).padStart(2, '0')} / 04</span><h2>{item.question}</h2><p>{item.detail}</p><div className="answer-grid">{['Yes', 'No', 'Not sure'].map((choice) => <button key={choice} type="button" className={`answer-choice ${answer === choice ? 'selected' : ''}`} aria-pressed={answer === choice} onClick={() => onSelect(choice)}><span className="radio-dot">{answer === choice && <Check size={13} />}</span>{choice}</button>)}</div></fieldset>; }

import { Check } from 'lucide-react';

export default function AssessmentQuestion({
  item,
  answer,
  onSelect,
  index,
}) {
  return (
    <fieldset className="question-card">
      <legend className="sr-only">
        Question {index + 1}
      </legend>

      <span className="eyebrow">
        QUESTION {String(index + 1).padStart(2, '0')} / 04
      </span>

      <h2>{item.question}</h2>

      <p>{item.detail}</p>

      <div className="answer-grid">
        {['Yes', 'No', 'Not sure'].map((choice) => (
          <button
            key={choice}
            type="button"
            className={`answer-choice ${
              answer === choice ? 'selected' : ''
            }`}
            aria-pressed={answer === choice}
            onClick={() => onSelect(choice)}
          >
            <span className="radio-dot">
              {answer === choice && <Check size={13} />}
            </span>

            {choice}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
