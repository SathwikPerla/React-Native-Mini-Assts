import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  // Typed callback: the parent decides what a tap does.
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={styles.card}
      // The arrow function runs onPress only when tapped, not during render.
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Three cards fit in one row of the grid.
  card: {
    width: '31%',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#E0E7FF',
  },
  name: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    color: '#0F172A',
  },
});
