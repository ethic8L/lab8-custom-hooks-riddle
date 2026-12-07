import { useState, useCallback } from 'react';

export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\u0142/g, 'l')
    .replace(/\s+/g, ' ');
}

export function useAnswerValidation(acceptedAnswers: string[]) {
  const [inputValue, setInputValue] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const validate = useCallback(
    (overrideValue?: string) => {
      const raw = overrideValue ?? inputValue;
      const normalized = normalizeAnswer(raw);
      const valid = acceptedAnswers.some(
        (ans) => normalizeAnswer(ans) === normalized
      );
      setIsCorrect(valid);
      return valid;
    },
    [inputValue, acceptedAnswers]
  );

  const resetValidation = useCallback(() => {
    setInputValue('');
    setIsCorrect(null);
  }, []);

  return {
    inputValue,
    setInputValue,
    isCorrect,
    validate,
    resetValidation,
  };
}