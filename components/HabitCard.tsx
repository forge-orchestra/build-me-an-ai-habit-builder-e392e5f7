import React from 'react';
import { Calendar, CheckCircle } from 'lucide-react';

interface HabitCardProps {
  title: string;
  description: string;
  completed: boolean;
  onToggleComplete: () => void;
  onSchedule: () => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ title, description, completed, onToggleComplete, onSchedule }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          onClick={onToggleComplete}
          aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
          className={`p-2 rounded-full ${completed ? 'text-green-500' : 'text-gray-500'}`}
        >
          <CheckCircle />
        </button>
      </div>
      <p className="text-gray-600 mt-2">{description}</p>
      <button
        onClick={onSchedule}
        aria-label="Schedule habit"
        className="mt-4 flex items-center justify-center bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
      >
        <Calendar className="mr-2" />
        Schedule
      </button>
    </div>
  );
};

export default HabitCard;