import { supabase } from "../supabaseClient";

export async function signUp(email: string, password: string, nickname: string) {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) throw authError;

  const user_id = authData.user?.id;
  if (!user_id) throw new Error("Auth user 생성 실패");

  const { error: profileError } = await supabase.from("users").insert([
    { id: user_id, email, nickname }
  ]);

  if (profileError) throw profileError;

  return authData.user;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data.user;
}

export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}
