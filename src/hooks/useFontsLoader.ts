import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";

interface IUseFontsLoaderResult {
  fontsLoaded: boolean;
}

export function useFontsLoader(): IUseFontsLoaderResult {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  return { fontsLoaded };
}
