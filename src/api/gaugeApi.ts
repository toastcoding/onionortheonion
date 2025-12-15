// src/api/gaugeApi.ts
import { supabase } from "../supabaseClient";

export async function addProgress(userId: string, amount: number) {
  const { data, error } = await supabase.rpc("add_progress", {
    uid: userId,
    amount,
  });

  if (error) throw error;
  return data; // ← 나중에 팝업 트리거에 사용 가능
}

export async function getProgress(userId: string): Promise<number> {
  const { data, error } = await supabase
    .from("gauge")                         // ✅ gauge 기준
    .select("total_progress")
    .eq("user_id", userId)
    .single();

  if (error) throw error;
  return data?.total_progress ?? 0;
}
