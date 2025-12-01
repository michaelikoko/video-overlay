import { FontAwesome } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface CustomHeaderProps {
  title?: string;
  onBackPress?: () => void;
}

export function CustomHeader({ title, onBackPress }: CustomHeaderProps) {
    return (
    <View className="w-full flex flex-row items-center justify-start gap-x-2 px-4 py-10 sm:py-4 bg-gray-950 border-b border-0">
      {onBackPress ? (
        <Pressable onPress={onBackPress} className="p-2">
          <Text className="text-white">
            <FontAwesome name="chevron-left" size={20} color="white" />
          </Text>
        </Pressable>
      ) : (
        <View className="w-12" />
      )}
      <Text className="text-white text-lg font-semibold">{title}</Text>
      <View className="w-12" />
    </View>
    )
}