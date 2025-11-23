import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL } from '../App';
import axios from 'axios';
import moment from 'moment';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [productData, setProductData] = useState(product);

  const getStatusColor = (status) => {
    if (status === 'expired') return '#F44336';
    if (status === 'critical') return '#FF5722';
    if (status === 'near_expiry') return '#FF9800';
    return '#4CAF50';
  };

  const getDaysUntilExpiry = () => {
    const days = Math.ceil((new Date(productData.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getRecommendation = () => {
    const days = getDaysUntilExpiry();
    if (days < 0) {
      return 'Product has expired. Write off immediately.';
    } else if (days <= 1) {
      return 'CRITICAL: Expires today! Run 30% discount immediately.';
    } else if (days <= 3) {
      return `URGENT: Expires in ${days} days. Run 20% discount from 4-6 PM today.`;
    } else if (days <= 7) {
      return `Near expiry: ${days} days left. Consider 15% discount.`;
    } else {
      return `Safe: ${days} days until expiry.`;
    }
  };

  const calculatePotentialLoss = () => {
    const days = getDaysUntilExpiry();
    if (days < 0) {
      return productData.quantity * productData.purchasePrice;
    } else if (days <= 3) {
      return Math.round(productData.quantity * productData.purchasePrice * 0.8);
    } else if (days <= 7) {
      return Math.round(productData.quantity * productData.purchasePrice * 0.5);
    }
    return 0;
  };

  const handleDiscount = () => {
    Alert.alert(
      'Apply Discount',
      `Apply 20% discount to ${productData.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Apply',
          onPress: () => {
            Alert.alert('Success', 'Discount applied! Customers will be notified.');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Status Banner */}
      <View style={[styles.statusBanner, { backgroundColor: getStatusColor(productData.status) }]}>
        <Ionicons
          name={productData.status === 'expired' ? 'close-circle' :
                productData.status === 'critical' ? 'alert-circle' :
                productData.status === 'near_expiry' ? 'warning' : 'checkmark-circle'}
          size={32}
          color="#FFF"
        />
        <Text style={styles.statusText}>
          {productData.status.toUpperCase().replace('_', ' ')}
        </Text>
      </View>

      {/* Product Info */}
      <View style={styles.card}>
        <Text style={styles.productName}>{productData.name}</Text>
        <Text style={styles.category}>{productData.category}</Text>
        
        <View style={styles.divider} />
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Quantity</Text>
          <Text style={styles.infoValue}>{productData.quantity} units</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Purchase Price</Text>
          <Text style={styles.infoValue}>₹{productData.purchasePrice}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Selling Price</Text>
          <Text style={styles.infoValue}>₹{productData.sellingPrice}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Total Value</Text>
          <Text style={styles.infoValue}>
            ₹{productData.quantity * productData.purchasePrice}
          </Text>
        </View>
      </View>

      {/* Expiry Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Expiry Information</Text>
        
        <View style={styles.expiryBox}>
          <Text style={styles.expiryLabel}>Expiry Date</Text>
          <Text style={styles.expiryDate}>
            {moment(productData.expiryDate).format('DD MMMM YYYY')}
          </Text>
          <Text style={styles.expiryDays}>
            {getDaysUntilExpiry() < 0 
              ? 'Expired' 
              : `${getDaysUntilExpiry()} days remaining`}
          </Text>
        </View>

        {getDaysUntilExpiry() <= 7 && (
          <View style={styles.lossBox}>
            <Text style={styles.lossLabel}>Potential Loss</Text>
            <Text style={styles.lossAmount}>₹{calculatePotentialLoss()}</Text>
          </View>
        )}
      </View>

      {/* Recommendation */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recommendation</Text>
        <View style={styles.recommendationBox}>
          <Text style={styles.recommendationText}>{getRecommendation()}</Text>
        </View>
        
        {getDaysUntilExpiry() <= 7 && getDaysUntilExpiry() >= 0 && (
          <TouchableOpacity style={styles.discountButton} onPress={handleDiscount}>
            <Ionicons name="pricetag" size={20} color="#FFF" />
            <Text style={styles.discountButtonText}>Apply 20% Discount</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Camera')}
        >
          <Ionicons name="camera" size={20} color="#4CAF50" />
          <Text style={styles.actionButtonText}>Rescan Expiry</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  statusBanner: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 16,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  expiryBox: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  expiryLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  expiryDate: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  expiryDays: {
    fontSize: 14,
    color: '#666',
  },
  lossBox: {
    backgroundColor: '#FFEBEE',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
    alignItems: 'center',
  },
  lossLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  lossAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F44336',
  },
  recommendationBox: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  recommendationText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '500',
    lineHeight: 20,
  },
  discountButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  actionsContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  actionButton: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  actionButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});


