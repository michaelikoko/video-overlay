// OverlaySelection.tsx - Main page
import { View, Text } from 'react-native';
import { useState } from 'react';
import Button from '@/components/Button';
import OverlayCard from '@/components/OverlayCard';
import CustomModal from '@/components/CustomModal';
import TextOverlayModal from '@/components/TextOverlayModal';
import { useOverlay } from '@/context/OverlayContext';
import { useVideo } from '@/context/VideoContext';
import { useRouter } from 'expo-router';

export default function OverlaySelection() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { addOverlay } = useOverlay()
  const { videoDuration } = useVideo()

  const router = useRouter();

  const handleCloseModal = () => setIsModalVisible(false);

  const handleSubmitText = (text: string, color: string) => {
    addOverlay({
      id: Date.now().toString(),
      type: 'text',
      overlayElement: {
        textString: text,
        color: color
      },
      position: { x: 0, y: 0 },
      start_time: 0,
      end_time: videoDuration,
    })
    handleCloseModal();
    router.navigate('/video-editor')
  };

  const overlayOptions = [
    {
      id: 'text',
      icon: 'font',
      title: 'Text',
      description: 'Add text, captions, or titles',
      theme: 'primary' as const
    },
    {
      id: 'image',
      icon: 'image',
      title: 'Image',
      description: 'Add images, logos or stickers',
      theme: 'secondary' as const
    },
    {
      id: 'video',
      icon: 'film',
      title: 'Video Clips',
      description: 'Add video clips or transitions',
      theme: 'accent' as const
    }
  ];

  const handleContinue = () => {
    if (!selectedOption) return;
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setSelectedOption(null);
    setIsModalVisible(false);
  };

  return (
    <View className="flex-1 bg-gray-950 px-5 py-6">
      <View className="mb-6">
        <Text className="text-white text-3xl font-bold mb-2">
          Choose Overlay Type
        </Text>
        <Text className="text-gray-400 text-base">
          Select the type of overlay you want to add to your video
        </Text>
      </View>

      <View className="flex-1">
        {overlayOptions.map((option) => (
          <OverlayCard
            key={option.id}
            icon={option.icon}
            title={option.title}
            description={option.description}
            isSelected={selectedOption === option.id}
            onPress={() => setSelectedOption(option.id)}
            theme={option.theme}
          />
        ))}
      </View>

      <View className="mt-4 mb-6">
        <Button
          onPress={handleContinue}
          theme="accent"
          customStyles="w-full mb-3"
          disabled={!selectedOption}
        >
          <Text className="text-white text-lg font-semibold text-center">Continue</Text>
        </Button>

        <Button
          onPress={handleCancel}
          theme="secondary"
          customStyles="w-full"
        >
          <Text className="text-white text-lg font-semibold text-center">Cancel</Text>
        </Button>
      </View>
      {
        isModalVisible  ? (
          selectedOption === 'text' ? (
            <CustomModal
              isVisible={isModalVisible}
              onClose={handleCloseModal}
              title="Add Text Overlay"
            >
              <TextOverlayModal onSubmit={handleSubmitText} />
            </CustomModal>
          ) : <></> 
        ) : <></>
      }
    </View>
  );
}