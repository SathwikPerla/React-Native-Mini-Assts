import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const router = useRouter();
  // The [id] in the file name becomes this value; route params are strings.
  const { id } = useLocalSearchParams<{ id: string }>();
  // find returns the first match, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  return (
    // The Stack header already covers the top edge.
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View>
          <Text style={styles.heading}>{category.name}</Text>
          <Text style={styles.message}>Products coming next.</Text>
        </View>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.heading}>Category not found</Text>
          {/* A direct link has no screen underneath, so offer a way Home */}
          <Pressable
            style={styles.button}
            onPress={() => router.replace('/')}
            accessibilityRole="button">
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8FAFC',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  message: {
    marginTop: 8,
    fontSize: 15,
    color: '#475569',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginTop: 24,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#3730A3',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
