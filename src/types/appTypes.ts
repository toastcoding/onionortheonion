// ===============================
// 🧅 USERS
// ===============================
export interface User {
  id: number;
  email: string;
  nickname: string;
  created_at: string | null;
}

// ===============================
// 🧅 TODOS
// ===============================
export interface Todo {
  id: number;
  user_id: number;
  task: string;
  is_done: boolean;
  date: string;
  created_at: string | null;
  updated_at: string | null;
}

// ===============================
// 🧅 DIARIES
// ===============================

// DB ENUM과 1:1 매칭되는 타입
export type MoodType = "😀" | "😐" | "😢" | "😠";

export interface Diary {
  id: number;
  user_id: number;
  date: string;
  text: string;
  mood: MoodType;           // DB enum 그대로
  created_at: string | null;
}

// UI 표시용 매핑 (DB에는 절대 안 들어감)
export const moodLabelMap: Record<MoodType, string> = {
  "😀": "기쁨",
  "😐": "보통",
  "😢": "슬픔",
  "😠": "분노",
};

// ===============================
// 🧅 CALENDARVIEW
// ===============================
export type DaySummary = {
  donelength: number;      // 완료한 todo 수
  totaldone: number;     // 해당 날짜의 전체 todo 수 (donelength + done x)
  hasDiary: boolean;
};


// ===============================
// 🧅 GAUGE
// ===============================
export interface Gauge {
  id: number;
  user_id: number;
  total_progress: number;
  onion_level: number;
  created_at: string | null;
  updated_at: string | null;
}

// ===============================
// 🧅 COLLECTION
// ===============================
export interface CollectionItem {
  id: number;
  user_id: number;
  growup_type: string; // 예: "onion4_clean"
  created_at: string | null;
}
