import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // The root Stack opens category screens on top of the tabs.
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
      <Stack.Screen name="category/[id]" />
    </Stack>
  );
}
