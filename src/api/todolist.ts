import { supabase } from "../supabaseClient";

// 오늘의 todo 목록 가져오기
export async function getTodos(user_id: string, date: string) {
  const { data, error } = await supabase
    .from("todolists")
    .select("*")
    .eq("user_id", user_id)
    .eq("date", date)
    .order("id", { ascending: true });

  if (error) throw error;
  return data;
}

// todo 추가
export async function addTodo(user_id: string, task: string, date: string) {
  const { data, error } = await supabase
    .from("todolists")
    .insert([{ user_id, task, is_done: false, date }])
    .select()
    .single(); // ← 추가됨

  if (error) throw error;
  return data;
}

// 체크 업데이트
export async function toggleTodo(id: number, is_done: boolean) {
  const { data, error } = await supabase
    .from("todolists")
    .update({ is_done })
    .eq("id", id)
    .select()
    .single(); // ← 추가됨

  if (error) throw error;
  return data;
}

// 삭제
export async function deleteTodo(id: number) {
  const { error } = await supabase
    .from("todolists")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

// 누적 점수 계산
export async function getTotalScore(user_id: string) {
  const { data, error } = await supabase
    .from("todolists")
    .select("is_done, date")
    .eq("user_id", user_id);

  if (error) throw error;

  // 날짜별 4개 이상 방지
  const counts: Record<string, number> = {};

  data.forEach(({ is_done, date }) => {
    if (!is_done) return;
    counts[date] = (counts[date] || 0) + 1;
  });

  let total = 0;
  Object.values(counts).forEach((c) => {
    total += Math.min(c, 4);
  });

  return Math.min(total, 120);
}
