import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';
import { missingConfigMessage, supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();

  // State holds what is typed; the TextInput reads it back (a controlled input).
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  // Categories now come from Supabase, not a local array.
  const [categories, setCategories] = useState<Category[]>([]);
  // Missing configuration is known before the first render, so it starts as the error.
  const [loading, setLoading] = useState(supabase !== null);
  const [error, setError] = useState(supabase ? '' : missingConfigMessage);

  // Runs once when Home mounts (empty dependency array).
  useEffect(() => {
    if (!supabase) return;

    // If Home unmounts before the request finishes, ignore the late response.
    let active = true;

    supabase
      .from('category')
      .select('id,name,image')
      .order('id')
      .then(({ data, error: requestError }) => {
        if (!active) return;
        if (requestError) {
          setError(`Could not load categories: ${requestError.message}`);
        } else {
          // Database ids are numbers; routes need strings.
          setCategories((data ?? []).map((row) => ({ ...row, id: String(row.id) })));
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    // push keeps Home underneath, so Back returns here.
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    // SafeAreaView keeps the content clear of the notch and status bar.
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.appName}>CampusStore</Text>
        <Text style={styles.tagline}>Ready for your next class</Text>
        {/* A horizontal row: icon and campus location side by side */}
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>New Hostel Campus · Uniworld 1 Front Gate</Text>
        </View>
      </View>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search notebooks, snacks, bottles…"
          placeholderTextColor="#64748B"
        />
        {/* The clear button exists only while there is something to clear */}
        {searchQuery.length > 0 && (
          <Pressable
            style={styles.clearButton}
            onPress={() => setSearchQuery('')}
            accessibilityRole="button"
            accessibilityLabel="Clear search">
            <Text style={styles.clearText}>✕</Text>
          </Pressable>
        )}
      </View>

      {/* Spaces alone do not count as a search */}
      {trimmedQuery.length > 0 && (
        <Text style={styles.preview}>Searching for: {trimmedQuery}</Text>
      )}

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs, from exam-day stationery to late-night snacks, bottles and
          room essentials.
        </Text>

        {loading ? (
          <View style={styles.status}>
            <ActivityIndicator color="#3730A3" />
            <Text style={styles.statusText}>Loading categories…</Text>
          </View>
        ) : error ? (
          <Text style={[styles.status, styles.errorText]}>{error}</Text>
        ) : categories.length === 0 ? (
          <Text style={[styles.status, styles.statusText]}>No categories available yet.</Text>
        ) : (
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              // A stable id as the key lets React track each card.
              <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#3730A3',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '600',
    color: '#FBBF24',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  locationIcon: {
    marginRight: 6,
    fontSize: 15,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    color: '#E0E7FF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    padding: 8,
  },
  clearText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3730A3',
  },
  preview: {
    marginTop: 8,
    marginHorizontal: 16,
    fontSize: 14,
    color: '#475569',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionIntro: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
  status: {
    marginTop: 24,
    alignItems: 'center',
  },
  statusText: {
    marginTop: 8,
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#B91C1C',
    textAlign: 'center',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginTop: 16,
  },
});
