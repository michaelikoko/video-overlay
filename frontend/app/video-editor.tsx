import { Text, View, ScrollView, Alert } from "react-native";
import * as VideoPicker from 'expo-image-picker';
import Button from "@/components/Button";
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { useVideoPlayer, VideoPlayer, VideoView } from 'expo-video'
import { useEvent } from "expo";
import { useRouter } from "expo-router";
import { useOverlay } from "@/context/OverlayContext";
import { useVideo } from "@/context/VideoContext";
import OverlayListItem from "@/components/OverlayListItem";
import { OverlayMetadataItem, SubmissionData } from "@/types";
import { uploadToBackend } from "@/api/uploadVideo";

export default function VideoEditor() {
  const { video, setVideo } = useVideo()
  //console.log("Current video in VideoEditor:", video);
  const { overlays } = useOverlay()

  const router = useRouter();

  let player: VideoPlayer = useVideoPlayer(video?.uri || '', (player) => {
    player.loop = false
    player.play()
  });

  async function pickVideoAsync() {
    let result = await VideoPicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      allowsEditing: true,
      quality: 1,
    })

    if (!result.canceled) {
      setVideo(result.assets[0]);
      console.log(result.assets[0].file);
    } else {
      alert("You did not select any video.");
    }
  }

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });


  function validateOverlays(): boolean {
    if (!video) {
      Alert.alert('Error', 'Please select a video first');
      return false;
    }

    if (overlays.length === 0) {
      Alert.alert('Error', 'Please add at least one overlay');
      return false;
    }

    for (let i = 0; i < overlays.length; i++) {
      const overlay = overlays[i];

      if (overlay.start_time >= overlay.end_time) {
        Alert.alert(
          'Invalid Timing',
          `Overlay #${i + 1}: Start time (${overlay.start_time.toFixed(1)}s) must be less than end time (${overlay.end_time.toFixed(1)}s)`
        );
        return false;
      }

      if (overlay.start_time < 0 || overlay.end_time < 0) {
        Alert.alert(
          'Invalid Timing',
          `Overlay #${i + 1}: Times cannot be negative`
        );
        return false;
      }
    }

    return true;
  };

  function prepareSubmissionData(): SubmissionData | undefined {
    if (!video) {
      Alert.alert('Error', 'Video is missing');
      return undefined;
    }

    const overlayMetadata: OverlayMetadataItem[] = overlays.map((overlay) => {
      const baseData = {
        type: overlay.type,
        position: {
          x: overlay.position.x,
          y: overlay.position.y
        },
        start_time: overlay.start_time,
        end_time: overlay.end_time
      };


      if (overlay.type === 'text') {
        return {
          ...baseData,
          content: overlay.overlayElement.textString,
          color: overlay.overlayElement.color // Include color for text
        };
      } else if (overlay.type === 'image') {
        return {
          ...baseData,
          content: overlay.overlayElement.imageObject.uri
        };
      } else {
        return {
          ...baseData,
          content: overlay.overlayElement.videoObject.uri
        };
      }
    });

    return {
      video: {
        uri: video.uri,
        fileName: video.fileName || null,
        width: video.width,
        height: video.height,
        duration: video.duration || undefined
      },
      overlays: overlayMetadata
    };
  }

  async function handleSubmit() {
  if (!validateOverlays()) {
    return;
  }

  const submissionData = prepareSubmissionData();
  
  if (!submissionData) {
    Alert.alert('Error', 'Failed to prepare submission data');
    return;
  }

  try {
    Alert.alert('Uploading', 'Sending video to server...');
    
    const jobId = await uploadToBackend(submissionData);
    
    Alert.alert(
      'Success!',
      `Upload complete!\nJob ID: ${jobId}\n\nProcessing will start shortly.`,
      [{ text: 'OK' }]
    );
    
    console.log('Job ID:', jobId);
    
  } catch (error) {
    Alert.alert('Error', `Upload failed: ${error}`);
  }
  };

  return (
    <View className="bg-gray-950 flex-1">

      <ScrollView
        contentContainerStyle={{ paddingBottom: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start' }}
      >
        <View className=" flex flex-col items-center justify-center px-5 w-full">
          <Text className="text-white text-start w-full text-2xl font-semibold mb-4">
            PREVIEW VIDEO
          </Text>
          {
            video === undefined ? (
              <View className="bg-gray-900 rounded-lg border-2 border-dashed border-gray-700 aspect-video w-full flex items-center justify-center">
                <Button onPress={pickVideoAsync} theme="primary">
                  <View className="flex flex-row items-center justify-center gap-2">
                    <FontAwesome name="video-camera" size={16} color="white" />
                    <Text className="text-white text-lg font-semibold">Select Video</Text>
                  </View>
                </Button>
              </View>
            ) : (
              <View >
                <VideoView
                  player={player}
                  style={{ width: video.width, height: video.height, backgroundColor: "black" }}

                />
                <View className="p-2.5 flex-row items-center justify-center gap-4 mt-4">
                  <Button
                    onPress={() => {
                      if (isPlaying) {
                        player.pause();
                      } else {
                        player.play();
                      }
                    }}
                  >
                    <Text className="text-white text-lg font-semibold">
                      {isPlaying ? <FontAwesome name="pause" size={16} color="white" /> : <FontAwesome name="play" size={16} color="white" />}
                    </Text>
                  </Button>
                  <Button
                    onPress={() => {
                      setVideo(undefined);
                    }}
                    theme="danger"
                  >
                    <Text className="text-white text-lg font-semibold">
                      <FontAwesome name="times" size={16} color="white" />
                      <Text className="ms-2"> Remove Video</Text>
                    </Text>
                  </Button>
                </View>
              </View>
            )
          }
        </View>

        <View className="px-5 w-full mt-6 mb-32">
          <Text className="text-white text-2xl font-semibold mb-4">
            OVERLAYS ({overlays.length})
          </Text>
          {
            overlays.length > 0 ? (
              overlays.map((overlay, index) => (
                <OverlayListItem key={overlay.id} overlay={overlay} index={index} />
              ))
            ) : (

              <View className="bg-gray-900 rounded-lg p-8 border border-gray-800">
                <FontAwesome6
                  name="layer-group"
                  size={48}
                  color="#6B7280"
                  style={{ alignSelf: 'center', marginBottom: 12 }}
                />
                <Text className="text-gray-500 text-center text-base">
                  No overlays added yet.
                </Text>
                <Text className="text-gray-600 text-center text-sm mt-2">
                  Tap &quot;Add Overlay&quot; to get started
                </Text>
              </View>
            )
          }

        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-800 px-5 py-4">
        <Button
          onPress={() => {
            router.navigate("/select-overlay");
          }}
          theme="secondary"
          customStyles="w-full mb-2"
          disabled={video === undefined}
        >
          <View className="flex flex-row items-center justify-center gap-2">
            <FontAwesome name="plus" size={16} color="white" />
            <Text className="text-white text-lg font-semibold">Add Overlay</Text>
          </View>
        </Button>

        <View className="flex flex-row gap-2 pb-8 md:pb-0">
          <Button
            onPress={pickVideoAsync}
            theme="outline-primary"
            customStyles="flex-1"
          >
            <View className="flex flex-row items-center justify-center gap-2">
              <FontAwesome name="video-camera" size={16} color="white" />
              <Text className="text-white text-base font-semibold">Select Video</Text>
            </View>
          </Button>

          <Button
            onPress={handleSubmit}
            theme="accent"
            customStyles="flex-1"
            disabled={video === undefined}
          >
            <View className="flex flex-row items-center justify-center gap-2">
              <FontAwesome name="check" size={16} color="white" />
              <Text className="text-white text-base font-semibold">Submit</Text>
            </View>
          </Button>
        </View>
      </View>
    </View>
  );
}