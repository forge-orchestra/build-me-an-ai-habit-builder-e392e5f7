import { ReactNode } from 'react';

export interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: Frequency;
  startDate: Date;
  endDate?: Date;
  isCompleted: boolean;
  progress: number;
}

export type Frequency = 'daily' | 'weekly' | 'monthly';

export interface User {
  id: string;
  name: string;
  email: string;
  habits: Habit[];
}

export interface CommunityPost {
  id: string;
  userId: string;
  content: string;
  createdAt: Date;
  likes: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
}

export interface DashboardProps {
  user: User;
  habits: Habit[];
  communityPosts: CommunityPost[];
}

export interface CommunityProps {
  posts: CommunityPost[];
  onLike: (postId: string) => void;
}

export interface HabitTrackerProps {
  habits: Habit[];
  onToggleComplete: (habitId: string) => void;
}

export interface CalendarIntegrationProps {
  events: CalendarEvent[];
}

export interface AppLayoutProps {
  children: ReactNode;
}

export interface IconProps {
  className?: string;
}