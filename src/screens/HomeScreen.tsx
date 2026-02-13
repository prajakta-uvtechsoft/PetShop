import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { usePetStore } from '../store/usePetStore';
import { useCartStore } from '../store/useCartStore';
import { Pet } from '../types';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { randomImage, imageLoading, imageError, fetchRandomImage, pets } =
    usePetStore();
  const { addToCart, getItemCount } = useCartStore();
  const [addingId, setAddingId] = useState<string | null>(null);

  useEffect(() => {
    if (!randomImage && !imageLoading) {
      fetchRandomImage();
    }
  }, [randomImage, imageLoading, fetchRandomImage]);

  const handleAddToCart = (pet: Pet) => {
    setAddingId(pet.id);
    addToCart(pet);
    setTimeout(() => setAddingId(null), 400);
  };

  const renderPetCard = ({ item }: { item: Pet }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardBreed}>{item.breed}</Text>
        <View style={styles.cardPriceRow}>
          <Text style={styles.cardPrice}>${item.price}</Text>
          <Text style={styles.cardMeta}>Age: {item.age} yrs</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.cardButton,
            addingId === item.id && styles.cardButtonDisabled,
          ]}
          onPress={() => handleAddToCart(item)}
          disabled={addingId === item.id}
        >
          {addingId === item.id ? (
            <ActivityIndicator color={theme.colors.textLight} />
          ) : (
            <Text style={styles.cardButtonText}>Add to cart</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Pet Shop</Text>
            <Text style={styles.subtitle}>Find your new best friend.</Text>
          </View>

          <TouchableOpacity
            style={styles.cartBadge}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartBadgeText}>Cart</Text>
            <View style={styles.cartCountBubble}>
              <Text style={styles.cartCountText}>{getItemCount()}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.randomSection}>
          <View style={styles.randomHeaderRow}>
            <Text style={styles.sectionTitle}>Random Pet</Text>
            <TouchableOpacity
              style={styles.linkButton}
              onPress={fetchRandomImage}
              disabled={imageLoading}
            >
              <Text style={styles.linkButtonText}>
                {imageLoading ? 'Loading…' : 'Refresh'}
              </Text>
            </TouchableOpacity>
          </View>

          {imageLoading && !randomImage ? (
            <View style={styles.randomPlaceholder}>
              <ActivityIndicator color={theme.colors.primary} />
            </View>
          ) : randomImage ? (
            <Image source={{ uri: randomImage }} style={styles.randomImage} />
          ) : (
            <View style={styles.randomPlaceholder}>
              <Text style={styles.randomPlaceholderText}>
                Tap refresh to load a random pet image.
              </Text>
            </View>
          )}
          {imageError && <Text style={styles.errorText}>{imageError}</Text>}
        </View>

        {/* Pet listing */}
        <Text style={[styles.sectionTitle, { marginTop: theme.spacing.l }]}>
          Available pets
        </Text>
        <FlatList
          data={pets}
          keyExtractor={item => item.id}
          renderItem={renderPetCard}
          contentContainerStyle={styles.list}
          scrollEnabled={false}
        />

        {/* CTA buttons */}
      </ScrollView>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('AddPet')}
        >
          <Text style={styles.primaryButtonText}>Add a pet for sale</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.l,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  cartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cartBadgeText: {
    color: theme.colors.text,
    marginRight: theme.spacing.s,
    fontWeight: '600',
  },
  cartCountBubble: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartCountText: {
    color: theme.colors.textLight,
    fontSize: 12,
    fontWeight: '700',
  },
  randomSection: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    ...theme.shadows.card,
  },
  randomHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  linkButton: {
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 4,
  },
  linkButtonText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  randomImage: {
    width: '100%',
    height: 180,
    borderRadius: theme.borderRadius.s,
  },
  randomPlaceholder: {
    height: 180,
    borderRadius: theme.borderRadius.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  randomPlaceholderText: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    marginTop: theme.spacing.s,
  },
  list: {
    marginTop: theme.spacing.m,
    paddingBottom: theme.spacing.l,
    gap: theme.spacing.m,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.m,
    overflow: 'hidden',
    ...theme.shadows.card,
    marginBottom: theme.spacing.m,
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardBody: {
    padding: theme.spacing.m,
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: 4,
  },
  cardBreed: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  cardPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  cardMeta: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  cardButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.s,
    borderRadius: theme.borderRadius.s,
    alignItems: 'center',
  },
  cardButtonDisabled: {
    opacity: 0.8,
  },
  cardButtonText: {
    color: theme.colors.textLight,
    fontWeight: '600',
  },
  buttonRow: {
    marginHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.xs,
  },
  primaryButton: {
    backgroundColor: theme.colors.primaryDark,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    ...theme.shadows.button,
  },
  primaryButtonText: {
    color: theme.colors.textLight,
    fontWeight: '700',
    fontSize: 16,
  },
});

export default HomeScreen;
