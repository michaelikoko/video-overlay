// TextOverlayModal.tsx - Text Overlay Modal Content
import { View, Text, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import Button  from '@/components/Button';

type TextOverlayModalProps = {
  onSubmit: (text: string, color: string) => void;
};

export default function TextOverlayModal({ onSubmit }: TextOverlayModalProps) {
  const [text, setText] = useState('');
  const [hexColor, setHexColor] = useState('#FFFFFF');

  const handleAddOverlay = () => {
    if (!text.trim()) {
      Alert.alert('Error', 'Please enter some text');
      return;
    }
    
    //Alert.alert('Success', `Text: "${text}", Color: ${hexColor}`);
    onSubmit(text, hexColor);
  };

  return (
    <View className="flex-1 justify-between">
      <View>
        <View className="mb-4">
          <Text className="text-white text-base font-semibold mb-2">
            Overlay Text
          </Text>
          <TextInput
            className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700"
            placeholder="Enter your text here..."
            placeholderTextColor="#6B7280"
            value={text}
            onChangeText={setText}
            multiline
            numberOfLines={3}
          />
        </View>

        <View className="mb-4">
          <Text className="text-white text-base font-semibold mb-2">
            Text Color (Hex)
          </Text>
          <View className="flex-row items-center">
            <View 
              className="w-12 h-12 rounded-lg border-2 border-gray-700 mr-3"
              style={{ backgroundColor: hexColor }}
            />
            <TextInput
              className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700"
              placeholder="#FFFFFF"
              placeholderTextColor="#6B7280"
              value={hexColor}
              onChangeText={setHexColor}
              maxLength={7}
              autoCapitalize="characters"
            />
          </View>
        </View>
      </View>

      <Button
        onPress={handleAddOverlay}
        theme="primary"
        customStyles="w-full"
      >
        <Text className="text-white text-lg font-semibold text-center">Add Overlay</Text>
      </Button>
    </View>
  );
}