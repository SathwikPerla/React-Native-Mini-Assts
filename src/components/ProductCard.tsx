import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
  // Typed callback: the card reports the tap, the screen decides what happens.
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fills its grid cell; the screen decides the column width.
  card: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: '#E0E7FF',
  },
  // Room for two lines, so cards in a row are the same height.
  name: {
    minHeight: 40,
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  quantity: {
    marginTop: 4,
    fontSize: 13,
    color: '#475569',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: '#3730A3',
    borderRadius: 8,
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#3730A3',
  },
});
