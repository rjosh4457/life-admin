import {
  GoogleSignin,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import * as WebBrowser from "expo-web-browser";
import { supabase } from "../supabase";
WebBrowser.maybeCompleteAuthSession();

export function useGoogleLogin() {
  const login = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: response.data.idToken ?? "",
        });
      }
    } catch (error: any) {
      if (error.code === statusCodes.IN_PROGRESS) {
        console.log("sign in in progress...");
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log("service not available...");
      } else {
        console.log(error);
      }
    }
  };

  return { login };
}
