import { LucideIcon } from 'lucide-react';

/**
 * Type representing a habit.
 */
export type Habit = {
  id: string;
  name: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  icon: LucideIcon;
};

/**
 * Type representing user progress on a habit.
 */
export type HabitProgress = {
  habitId: string;
  date: Date;
  completed: boolean;
};

/**
 * Error type for handling utility function errors.
 */
export class UtilityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UtilityError';
  }
}

/**
 * Function to calculate the completion rate of a habit.
 * @param {HabitProgress[]} progress - Array of habit progress records.
 * @returns {number} - Completion rate as a percentage.
 */
export function calculateCompletionRate(progress: HabitProgress[]): number {
  if (!Array.isArray(progress)) {
    throw new UtilityError('Invalid progress data');
  }

  const completedCount = progress.filter(p => p.completed).length;
  return (completedCount / progress.length) * 100;
}

/**
 * Function to format a date to a readable string.
 * @param {Date} date - The date to format.
 * @returns {string} - Formatted date string.
 */
export function formatDate(date: Date): string {
  if (!(date instanceof Date)) {
    throw new UtilityError('Invalid date');
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Function to get the next scheduled date for a habit.
 * @param {Habit} habit - The habit to calculate the next date for.
 * @param {Date} lastCompleted - The last completion date.
 * @returns {Date} - The next scheduled date.
 */
export function getNextScheduledDate(habit: Habit, lastCompleted: Date): Date {
  if (!habit || !(lastCompleted instanceof Date)) {
    throw new UtilityError('Invalid habit or last completed date');
  }

  const nextDate = new Date(lastCompleted);
  switch (habit.frequency) {
    case 'daily':
      nextDate.setDate(nextDate.getDate() + 1);
      break;
    case 'weekly':
      nextDate.setDate(nextDate.getDate() + 7);
      break;
    case 'monthly':
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;
    default:
      throw new UtilityError('Invalid frequency');
  }

  return nextDate;
}

export {
  Habit,
  HabitProgress,
  UtilityError,
  calculateCompletionRate,
  formatDate,
  getNextScheduledDate,
};