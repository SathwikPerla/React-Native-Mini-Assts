import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { missingConfigMessage, supabase } from '../../../utils/supabase';

// One finished request, remembered together with the id it was for. While the route id
// differs from forId, the screen is loading, so an old category's data is never shown.
type LoadResult =
  | { forId: string; status: 'error'; message: string }
  | { forId: string; status: 'done'; category: Category | null; products: Product[] };

// A grid cell is either a real product or an empty spacer that only fixes the layout.
type GridCell = { key: string; product: Product | null };

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Database ids are whole numbers. Anything else cannot match, so it is "not found"
  // without asking the server.
  const isValidId = /^\d+$/.test(id ?? '');

  const [result, setResult] = useState<LoadResult | null>(null);

  // Runs again every time the route id changes.
  useEffect(() => {
    if (!supabase || !isValidId) return;
    const client = supabase;
    // Ignore a response that arrives after the id changed or the screen closed.
    let active = true;

    // The two requests do not depend on each other, so they run at the same time.
    Promise.all([
      client.from('category').select('id,name,image').eq('id', id).maybeSingle(),
      client
        .from('products')
        .select('id,name,image,category_id,quantity,price')
        .eq('category_id', id)
        .order('id'),
    ])
      .then(([categoryResult, productResult]) => {
        if (!active) return;
        if (categoryResult.error) {
          setResult({ forId: id, status: 'error', message: categoryResult.error.message });
        } else if (productResult.error) {
          setResult({ forId: id, status: 'error', message: productResult.error.message });
        } else {
          const row = categoryResult.data;
          setResult({
            forId: id,
            status: 'done',
            // maybeSingle gives null when no category has this id.
            category: row ? { ...row, id: String(row.id) } : null,
            products: (productResult.data ?? []).map((item) => ({
              ...item,
              id: String(item.id),
              category_id: String(item.category_id),
              price: Number(item.price),
            })),
          });
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Network request failed';
        setResult({ forId: id, status: 'error', message });
      });

    return () => {
      active = false;
    };
  }, [id, isValidId]);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable once the cart is ready.`);
  };

  const current = result?.forId === id ? result : null;
  const category = current?.status === 'done' ? current.category : null;
  const products = current?.status === 'done' ? current.products : [];

  // Odd count: add one empty cell so the last card keeps half width. It is never a product.
  const cells: GridCell[] = products.map((product) => ({ key: product.id, product }));
  if (cells.length % 2 === 1) {
    cells.push({ key: 'layout-spacer', product: null });
  }

  const renderBody = () => {
    if (!supabase) {
      return <Text style={[styles.message, styles.error]}>{missingConfigMessage}</Text>;
    }
    if (isValidId && !current) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator color="#3730A3" />
          <Text style={styles.message}>Loading products…</Text>
        </View>
      );
    }
    if (current?.status === 'error') {
      return (
        <Text style={[styles.message, styles.error]}>Could not load this category: {current.message}</Text>
      );
    }
    if (!category) {
      return (
        <View style={styles.centered}>
          <Text style={styles.heading}>Category not found</Text>
          {/* A direct link has no screen underneath, so offer a way Home */}
          <Pressable
            style={styles.button}
            onPress={() => router.replace('/')}
            accessibilityRole="button">
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      );
    }
    return (
      <FlatList
        data={cells}
        keyExtractor={(cell) => cell.key}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>{category.name}</Text>
            {/* Count real products, not grid cells */}
            <Text style={styles.count}>
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.message}>No products in {category.name} yet. Check back later.</Text>
        }
        renderItem={({ item }) => (
          // Every cell gets the same flexible wrapper, so both columns stay equal.
          <View style={styles.cell}>
            {item.product && <ProductCard product={item.product} onAdd={handleAdd} />}
          </View>
        )}
      />
    );
  };

  return (
    // The Stack header already covers the top edge.
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {renderBody()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  header: {
    marginBottom: 16,
  },
  count: {
    marginTop: 8,
    fontSize: 15,
    color: '#475569',
  },
  message: {
    marginTop: 8,
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
  },
  error: {
    margin: 24,
    lineHeight: 22,
    color: '#B91C1C',
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  cell: {
    flex: 1,
    minWidth: 0,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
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
