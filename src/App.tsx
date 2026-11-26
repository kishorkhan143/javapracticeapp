import { useState, useEffect } from 'react';
import type { Question } from './types';
import questionsData from './data/questions.json';
import { PracticePage } from './components/PracticePage';
import { IDEPage } from './components/IDEPage';
import { checkLocalRunner } from './services/runner';

export default function App() {
  const questions = questionsData as Question[];
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  // Solved status persisted in localStorage
  const [solvedIds, setSolvedIds] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('solved_questions');
      if (saved) {
        return new Set(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not read solved_questions from localStorage', e);
    }
    return new Set<number>();
  });

  // Background check for local runner
  useEffect(() => {
    checkLocalRunner();
  }, []);

  const handleMarkSolved = (id: number) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem('solved_questions', JSON.stringify(Array.from(next)));
      } catch (e) {
        console.warn('Could not save solved_questions', e);
      }
      return next;
    });
  };

  if (selectedQuestion) {
    return (
      <IDEPage
        question={selectedQuestion}
        onBack={() => setSelectedQuestion(null)}
        isSolved={solvedIds.has(selectedQuestion.id)}
        onMarkSolved={handleMarkSolved}
      />
    );
  }

  return (
    <PracticePage
      questions={questions}
      solvedIds={solvedIds}
      onSelectQuestion={(q) => setSelectedQuestion(q)}
    />
  );
}
