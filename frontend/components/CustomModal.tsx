// CustomModal.tsx - Reusable Modal Component
import { Modal, View, Text, Pressable } from 'react-native';
import { PropsWithChildren } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
  title: string;
}>;

export default function CustomModal({ 
  isVisible, 
  children, 
  onClose, 
  title,
}: Props) {
  return (
    <Modal animationType="slide" transparent={true} visible={isVisible}>
      <View className="flex-1 justify-end bg-black/50">
        <View 
          className="w-full bg-gray-900 rounded-t-2xl h-1/2"
        >
          <View className="h-16 bg-gray-800 rounded-t-xl px-5 flex-row items-center justify-between">
            <Text className="text-white text-lg font-semibold">{title}</Text>
            <Pressable onPress={onClose}>
              <MaterialIcons name="close" color="#fff" size={24} />
            </Pressable>
          </View>
          <View className="flex-1 p-5">
            {children}
          </View>
        </View>
      </View>
    </Modal>
  );
}