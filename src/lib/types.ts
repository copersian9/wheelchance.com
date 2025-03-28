export interface Wheel {
  id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  user_id: string | null;
  is_public: boolean;
  settings: WheelSettings;
  created_at: string;
  updated_at: string;
}

export interface WheelLabel {
  id: string;
  wheel_id: string;
  text: string;
  color: string | null;
  image_url: string | null;
  position: number | null;
  created_at: string;
}

export interface WheelSettings {
  soundEnabled?: boolean;
  spinDuration?: number;
  weightedProbability?: Record<string, number>;
  animationSpeed?: 'slow' | 'normal' | 'fast';
  customSoundUrl?: string;
  theme?: string;
  runMode?: 'sequential' | 'simultaneous';
  allowComments?: boolean;
  tags?: string[];
  cloneCount?: number;
  spinCount?: number;
  rating?: number;
  ratingCount?: number;
}

export type WheelType = {
  id: string;
  title: string;
  description: string;
  labels: string[];
  settings?: Partial<WheelSettings>;
};

export type WheelTypes = Record<string, WheelType>;

export interface UserProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  preferences: {
    theme: 'light' | 'dark';
    soundEnabled: boolean;
    defaultSpinDuration: number;
    showAnimations: boolean;
    language: string;
    notifications: {
      wins: boolean;
      reminders: boolean;
      updates: boolean;
    };
  };
  created_at: string;
  updated_at: string;
}

export interface WheelStats {
  id: string;
  wheel_id: string;
  spins: number;
  last_spin: string | null;
  created_at: string;
  updated_at: string;
}

export interface WheelSpin {
  id: string;
  wheel_id: string;
  user_id: string;
  winner_label: string;
  spin_duration: number | null;
  created_at: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  criteria: {
    type: string;
    count: number;
  };
  points: number;
  icon: string;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  progress: number;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AchievementNotification {
  id: string;
  user_id: string;
  achievement_id: string;
  read_at: string | null;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}

export interface AdminUser {
  id: string;
  user_id: string;
  role: 'super_admin' | 'admin' | 'editor';
  created_at: string;
  updated_at: string;
}

export interface Backup {
  id: string;
  name: string;
  description: string | null;
  file_path: string;
  size_bytes: number;
  created_by: string;
  created_at: string;
  restored_at: string | null;
  restored_by: string | null;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  category_id: string;
  author_id: string;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  admin_id: string;
  action: string;
  table_name: string;
  record_id: string;
  changes: any;
  created_at: string;
}