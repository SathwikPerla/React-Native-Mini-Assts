import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
// TEMPORARY (A9): still local data, with ids aligned to the database. Moves to Supabase in A10.
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();
  // The [id] in the file name becomes this value; route params are strings.
  const { id } = useLocalSearchParams<{ id: string }>();
  // find returns the first match, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);
  // filter returns every match, as a new array.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable once the cart is ready.`);
  };

  return (
    // The Stack header already covers the top edge.
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          // A stable, unique key for each item.
          keyExtractor={(item) => item.id}
          numColumns={2}
          // Styles each row of two cards.
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.heading}>{category.name}</Text>
              <Text style={styles.message}>{categoryProducts.length} products</Text>
            </View>
          }
          // Shown only when data is an empty array.
          ListEmptyComponent={
            <Text style={styles.message}>
              No products in {category.name} yet. Check back later.
            </Text>
          }
          // renderItem receives an object; item is one Product.
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        />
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
  message: {
    marginTop: 8,
    fontSize: 15,
    color: '#475569',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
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
