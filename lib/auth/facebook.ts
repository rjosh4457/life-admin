import * as AuthSession from "expo-auth-session";
import { supabase } from "../supabase";

export function useFacebookLogin() {
  const login = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: {
        redirectTo: AuthSession.makeRedirectUri({ scheme: "life-admin" }),
      },
    });

    if (error) console.error(error);
  };

  return { login };
}
