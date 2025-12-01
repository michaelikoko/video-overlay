import "../global.css"
import { Text, View } from "react-native";

import Button from "@/components/Button";

import { FontAwesome } from '@expo/vector-icons'
import { useRouter } from "expo-router";

export default function App() {
  const router = useRouter();

  return (
    <View className="w-full h-full flex flex-col items-center justify-center bg-gray-950 px-10">
      <FontAwesome name="video-camera" className="border bg-indigo-500/25 rounded-full p-5" size={40} color="indigo" />
      <Text className="text-white text-4xl sm:text-5xl mt-4 text-center font-extrabold">Create Amazing Videos</Text>
      <Text className="text-white/50 text-center mt-4 px-4">
        Select a video from your device to start editing with overlays, text, and effects.
      </Text>
      <Button onPress={() => router.navigate("/video-editor")} theme="primary"
        customStyles="mt-4 w-full md:w-1/2"
      >
        <View className="flex flex-row items-center justify-center gap-2">
          <Text className="text-white text-lg font-semibold">Get Started</Text>
        </View>
      </Button>

    </View>
  );
}