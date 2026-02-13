import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { theme } from '../theme';
import { Trash2 } from 'lucide-react-native';
import { CartItem } from '../types';
import { useCartStore } from '../store/useCartStore';

const CartScreen = () => {
  const { cart, removeFromCart, getTotalPrice, clearCart } = useCartStore();

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.item}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />

      <View style={styles.itemContent}>
        <View style={styles.itemHeaderRow}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>

        <Text style={styles.breed} numberOfLines={1}>
          {item.breed}
        </Text>

        <View style={styles.itemFooterRow}>
          <Text style={styles.qtyLabel}>Qty: {item.quantity}</Text>
          <TouchableOpacity
            onPress={() => removeFromCart(item.id)}
            style={styles.removeButton}
          >
            <Trash2 color={theme.colors.error} size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Your cart is currently empty 🐶
            </Text>
            <Text style={styles.emptySubText}>Go add some furry friends!</Text>
          </View>
        }
      />

      {cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Price</Text>
            <Text style={styles.totalValue}>${getTotalPrice()}</Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => {
              clearCart();
              Alert.alert('Success', 'Thank you for your purchase!');
            }}
          >
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  list: {
    padding: theme.spacing.m,
    paddingBottom: theme.spacing.xl * 3, 
  },
  item: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
    alignItems: 'center',
    ...theme.shadows.card,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: theme.borderRadius.s,
    marginRight: theme.spacing.m,
  },
  itemContent: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  breed: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  price: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  itemHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  itemFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.s / 2,
  },
  qtyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  removeButton: {
    padding: 4,
  },
  empty: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    ...theme.shadows.card, 
    elevation: 20,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.m,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  checkoutButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartScreen;
