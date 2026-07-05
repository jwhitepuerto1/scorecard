import { useMemo, useState } from 'react';
import { SCORECARD_CONFIG } from '../config/scorecard.config';
import type {
  Answers,
  AnswerValue,
  CategoryScore,
  CategoryStatusBand,
  ScoringResult,
} from '../types/scorecard.types';

function getCategoryStatus(score: number): CategoryStatusBand {
  const band = SCORECARD_CONFIG.scoring.categoryStatus.find(
    (b) => score >= b.min && score <= b.max
  );
  return band ?? SCORECARD_CONFIG.scoring.categoryStatus[SCORECARD_CONFIG.scoring.categoryStatus.length - 1];
}

function getTier(totalScore: number) {
  const tierBand = SCORECARD_CONFIG.scoring.tiers.find(
    (t) => totalScore >= t.min && totalScore <= t.max
  );
  const resolvedTier = tierBand ?? SCORECARD_CONFIG.scoring.tiers[SCORECARD_CONFIG.scoring.tiers.length - 1];
  const tierResult = SCORECARD_CONFIG.tierResults.find((t) => t.tier === resolvedTier.tier)!;
  return tierResult;
}

export function scoreAnswers(answers: Answers): ScoringResult {
  const categoryScores: CategoryScore[] = SCORECARD_CONFIG.categories.map((category) => {
    const score = category.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
    return {
      categoryId: category.id,
      categoryName: category.name,
      categoryNumber: category.number,
      score,
      max: 12,
      status: getCategoryStatus(score),
    };
  });

  const totalScore = categoryScores.reduce((sum, c) => sum + c.score, 0);
  const percentage = Math.round((totalScore / SCORECARD_CONFIG.scoring.maxScore) * 100);
  const tier = getTier(totalScore);

  const weakestCategories = [...categoryScores]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return {
    totalScore,
    maxScore: SCORECARD_CONFIG.scoring.maxScore,
    percentage,
    tier,
    categoryScores,
    weakestCategories,
  };
}

export function useScorecard() {
  const [answers, setAnswers] = useState<Answers>({});
  const [sectionIndex, setSectionIndex] = useState(0);

  const categories = SCORECARD_CONFIG.categories;
  const currentCategory = categories[sectionIndex];
  const totalSections = categories.length;

  const isCurrentSectionComplete = useMemo(() => {
    return currentCategory.questions.every((q) => answers[q.id] !== undefined);
  }, [answers, currentCategory]);

  const progressPercent = Math.round(((sectionIndex) / totalSections) * 100);

  function setAnswer(questionId: string, value: AnswerValue) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function goNext() {
    if (!isCurrentSectionComplete) return false;
    if (sectionIndex < totalSections - 1) {
      setSectionIndex((i) => i + 1);
    }
    return true;
  }

  function goBack() {
    if (sectionIndex > 0) {
      setSectionIndex((i) => i - 1);
    }
  }

  function isLastSection() {
    return sectionIndex === totalSections - 1;
  }

  function getResult(): ScoringResult {
    return scoreAnswers(answers);
  }

  return {
    answers,
    sectionIndex,
    currentCategory,
    totalSections,
    isCurrentSectionComplete,
    progressPercent,
    setAnswer,
    goNext,
    goBack,
    isLastSection,
    getResult,
  };
}
