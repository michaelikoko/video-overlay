import { PropsWithChildren } from "react";
import { Pressable, View } from "react-native";

type ButtonProps = PropsWithChildren<{
  onPress: () => void;
  theme?: "primary" | "secondary" | "accent" | "outline-primary" | "outline-secondary" | "outline-accent" | 'danger';
  customStyles?: string;
  disabled?: boolean;
}>;

export default function Button({ onPress, children, theme="primary", customStyles, disabled = false }: ButtonProps) {
  let themeClasses = "";
  switch (theme) {
    case "primary":
      themeClasses = "bg-indigo-500 hover:bg-indigo-700";
      break;
    case "secondary":
      themeClasses = "bg-orange-500 hover:bg-orange-700";
      break;
    case "accent":
      themeClasses = "bg-cyan-500 hover:bg-cyan-700";
      break;
    case "outline-primary":
      themeClasses = "border-2 border-indigo-500 hover:bg-indigo-500";
      break;
    case "outline-secondary":
      themeClasses = "border-2 border-orange-500 hover:bg-orange-500";
      break;
    case "outline-accent":
      themeClasses = "border-2 border-cyan-500 hover:bg-cyan-500";
      break;
    case "danger":
      themeClasses = "bg-red-600 hover:bg-red-800";
      break;
    default:
      break;
  }

  return (
    <View className={`px-4 py-2 rounded-lg ${customStyles} ${
      themeClasses} ${disabled ? "opacity-50" : ""}`}> 
        <Pressable onPress={onPress} disabled={disabled}>
            {children}
        </Pressable>
    </View>

  );
}
