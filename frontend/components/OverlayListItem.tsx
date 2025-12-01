import { View, Text, Alert } from 'react-native';
import Slider from '@react-native-community/slider';
import { FontAwesome } from '@expo/vector-icons';
import { Overlay } from '@/types';
import { useOverlay } from '@/context/OverlayContext';
import { useVideo } from '@/context/VideoContext';
import Button from '@/components/Button';

type OverlayListItemProps = {
  overlay: Overlay;
  index: number;
};

export default function OverlayListItem({ overlay, index }: OverlayListItemProps) {
  const { updateOverlay, deleteOverlay } = useOverlay();
  const { video, videoDuration } = useVideo();

  const handleDelete = () => {
    Alert.alert(
      'Delete Overlay',
      'Are you sure you want to delete this overlay?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteOverlay(overlay.id) }
      ]
    );
  };

  const getOverlayIcon = () => {
    switch (overlay.type) {
      case 'text': return 'font';
      case 'image': return 'image';
      case 'video': return 'film';
    }
  };

  const getOverlayTitle = () => {
    switch (overlay.type) {
      case 'text': return 'Text Overlay';
      case 'image': return 'Image Overlay';
      case 'video': return 'Video Overlay';
    }
  };

  const getOverlayPreview = () => {
    switch (overlay.type) {
      case 'text':
        return (
          <View className="flex-row items-center gap-2">
            <Text className="text-white text-base" numberOfLines={1}>
              &quot;{overlay.overlayElement.textString}&quot;
            </Text>
            <View
              className="w-6 h-6 rounded border border-gray-600"
              style={{ backgroundColor: overlay.overlayElement.color }}
            />
          </View>
        );
      case 'image':
        return (
          <Text className="text-gray-400 text-sm" numberOfLines={1}>
            {overlay.overlayElement.imageObject.fileName || 'Image file'}
          </Text>
        );
      case 'video':
        return (
          <Text className="text-gray-400 text-sm" numberOfLines={1}>
            {overlay.overlayElement.videoObject.fileName || 'Video file'}
          </Text>
        );
    }
  };

  const updatePosition = (axis: 'x' | 'y', value: number) => {
    updateOverlay(overlay.id, {
      position: {
        ...overlay.position,
        [axis]: Math.round(value)
      }
    });
  };

  const updateTime = (timeType: 'start_time' | 'end_time', value: number) => {
    updateOverlay(overlay.id, {
      [timeType]: value
    });
  };

  return (
    <View className="bg-gray-900 rounded-lg p-4 mb-3 border-l-4 border-blue-500">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center gap-2">
          <View className="bg-blue-600 w-8 h-8 rounded-full items-center justify-center">
            <Text className="text-white font-bold">{index + 1}</Text>
          </View>
          <FontAwesome name={getOverlayIcon()} size={20} color="#60A5FA" />
          <Text className="text-white text-lg font-semibold">{getOverlayTitle()}</Text>
        </View>
        <Button onPress={handleDelete} customStyles="px-3 py-2 bg-transparent">
          <FontAwesome name="trash" size={18} color="#EF4444" />
        </Button>
      </View>

      <View className="mb-4">
        {getOverlayPreview()}
      </View>

      <View className="mb-4">
        <Text className="text-gray-400 text-sm font-semibold mb-2">Timing</Text>
        
        <View className="mb-3">
          <View className="flex-row justify-between mb-1">
            <Text className="text-white text-sm">Start Time</Text>
            <Text className="text-blue-400 text-sm">{overlay.start_time.toFixed(1)}ms</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={videoDuration}
            value={overlay.start_time}
            onValueChange={(value) => updateTime('start_time', value)}
            minimumTrackTintColor="#3B82F6"
            maximumTrackTintColor="#374151"
            thumbTintColor="#3B82F6"
          />
        </View>

        <View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-white text-sm">End Time</Text>
            <Text className="text-blue-400 text-sm">{overlay.end_time.toFixed(1)}ms</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={videoDuration}
            value={overlay.end_time}
            onValueChange={(value) => updateTime('end_time', value)}
            minimumTrackTintColor="#3B82F6"
            maximumTrackTintColor="#374151"
            thumbTintColor="#3B82F6"
          />
        </View>
      </View>

      <View>
        <Text className="text-gray-400 text-sm font-semibold mb-2">Position</Text>
        
        <View className="mb-3">
          <View className="flex-row justify-between mb-1">
            <Text className="text-white text-sm">X Position</Text>
            <Text className="text-blue-400 text-sm">{overlay.position.x}px</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={video?.width || 1920}
            value={overlay.position.x}
            onValueChange={(value) => updatePosition('x', value)}
            minimumTrackTintColor="#8B5CF6"
            maximumTrackTintColor="#374151"
            thumbTintColor="#8B5CF6"
          />
        </View>

        <View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-white text-sm">Y Position</Text>
            <Text className="text-blue-400 text-sm">{overlay.position.y}px</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={video?.height || 1080}
            value={overlay.position.y}
            onValueChange={(value) => updatePosition('y', value)}
            minimumTrackTintColor="#8B5CF6"
            maximumTrackTintColor="#374151"
            thumbTintColor="#8B5CF6"
          />
        </View>
      </View>
    </View>
  );
}