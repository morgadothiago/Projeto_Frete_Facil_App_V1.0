import Loading from "@/components/Loading";
import { useFontsLoader } from "@/hooks";

export default function Index() {
  const { fontsLoaded } = useFontsLoader();

  if (!fontsLoaded) return null;

  return <Loading />;
}
