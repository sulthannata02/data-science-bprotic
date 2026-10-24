'use client';

import React, { useState } from 'react';
import { QuizQuestion } from '@/types/course';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

interface QuizCheckpointProps {
  quiz: QuizQuestion;
  weekNumber: number;
}

export function QuizCheckpoint({ quiz, weekNumber }: QuizCheckpointProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelect = (index: number) => {
    if (!isSubmitted) {
      setSelectedOption(index);
    }
  };

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  const isCorrect = selectedOption === quiz.correctAnswer;

  return (
    <div className="quiz-card p-4 rounded-4 my-5 border">
      <div className="d-flex align-items-center gap-2 mb-3">
        <HelpCircle size={20} className="text-accent" />
        <span className="quiz-badge">Checkpoint Pemahaman • Pertemuan {weekNumber}</span>
      </div>

      <h5 className="quiz-question fw-bold mb-4">{quiz.question}</h5>

      <div className="quiz-options-list d-flex flex-column gap-2 mb-4">
        {quiz.options.map((option, idx) => {
          let optionClass = 'quiz-option-btn';
          if (selectedOption === idx) {
            optionClass += ' selected';
          }
          if (isSubmitted) {
            if (idx === quiz.correctAnswer) {
              optionClass += ' correct';
            } else if (selectedOption === idx && !isCorrect) {
              optionClass += ' incorrect';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              className={optionClass}
              onClick={() => handleSelect(idx)}
              disabled={isSubmitted}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              <span className="option-text">{option}</span>
              {isSubmitted && idx === quiz.correctAnswer && (
                <CheckCircle2 size={18} className="ms-auto text-success" />
              )}
              {isSubmitted && selectedOption === idx && !isCorrect && (
                <XCircle size={18} className="ms-auto text-danger" />
              )}
            </button>
          );
        })}
      </div>

      {!isSubmitted ? (
        <button
          type="button"
          className="btn-quiz-submit"
          disabled={selectedOption === null}
          onClick={handleSubmit}
        >
          Periksa Jawaban
        </button>
      ) : (
        <div className="quiz-result-box p-3 rounded-3 mt-3">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className={`fw-bold ${isCorrect ? 'text-success' : 'text-danger'}`}>
              {isCorrect ? '🎉 Jawaban Tepat Sekali!' : '❌ Belum Tepat, Coba Lagi!'}
            </span>
            <button
              type="button"
              className="btn-quiz-reset d-flex align-items-center gap-1"
              onClick={handleReset}
            >
              <RotateCcw size={14} />
              <span>Ulangi</span>
            </button>
          </div>
          <p className="quiz-explanation mb-0 text-sm">{quiz.explanation}</p>
        </div>
      )}
    </div>
  );
}
