import { CustomHeader } from '@/components/CustomHeader';
import '../global.css';

import { Stack } from "expo-router";
import { OverlayProvider } from '@/context/OverlayContext';
import { VideoProvider } from '@/context/VideoContext';

export default function RootLayout() {
  return (
    <VideoProvider>
      <OverlayProvider>
        <Stack>
          <Stack.Screen name='index' options={{ headerShown: false }} />
          <Stack.Screen name='video-editor' options={{
            title: 'Video Editor', header: ({ options, navigation }) => (
              <CustomHeader title={options.title}
                onBackPress={() => navigation.goBack()}
              />
            )
          }} />
          <Stack.Screen name='select-overlay' options={{
            title: 'Add Overlay', header: ({ options, navigation }) => (
              <CustomHeader title={options.title}
                onBackPress={() => navigation.goBack()}
              />
            )
          }} />
        </Stack>
      </OverlayProvider>
    </VideoProvider>
  );
}
