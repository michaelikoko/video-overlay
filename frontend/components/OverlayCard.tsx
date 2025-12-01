import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

type OverlayCardProps = {
  icon: string;
  title: string;
  description: string;
  isSelected: boolean;
  onPress: () => void;
  theme?: 'primary' | 'secondary' | 'accent';
};

export default function OverlayCard({ 
  icon, 
  title, 
  description, 
  isSelected, 
  onPress, 
  theme = 'primary' 
}: OverlayCardProps) {
  const getCardStyles = () => {
    const baseStyles = "rounded-lg p-4 mb-3 border-2";
    
    if (isSelected) {
      switch(theme) {
        case 'primary':
          return `${baseStyles} bg-indigo-500 border-indigo-500`;
        case 'secondary':
          return `${baseStyles} bg-orange-700 border-orange-500`;
        case 'accent':
          return `${baseStyles} bg-cyan-600 border-cyan-500`;
      }
    } else {
      switch(theme) {
        case 'primary':
          return `${baseStyles} bg-indigo-900/30 border-indigo-500`;
        case 'secondary':
          return `${baseStyles} bg-orange-900/30 border-orange-500`;
        case 'accent':
          return `${baseStyles} bg-cyan-900/30 border-cyan-500`;
      }
    }
  };

  return (
    <TouchableOpacity 
      className={getCardStyles()}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center">
        <FontAwesome 
          name={icon as keyof typeof FontAwesome.glyphMap || "random"} 
          size={32} 
          color="white" 
          className='bg-gray-500/40 p-4 rounded-lg mr-4'
        />
        <View className="flex-1">
          <Text className="text-white text-lg font-semibold mb-1">
            {title}
          </Text>
          <Text className="text-white/50 text-sm">
            {description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};