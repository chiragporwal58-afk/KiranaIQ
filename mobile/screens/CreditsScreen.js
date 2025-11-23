import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL, STORE_ID } from '../App';
import axios from 'axios';
import moment from 'moment';

export default function CreditsScreen({ navigation }) {
  const [credits, setCredits] = useState([]);
  const [summary, setSummary] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCredits();
  }, []);

  const loadCredits = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/credits/${STORE_ID}`);
      setCredits(response.data.data);

      const summaryResponse = await axios.get(
        `${API_BASE_URL}/credits/${STORE_ID}/summary/total`
      );
      setSummary(summaryResponse.data.data);
    } catch (error) {
      console.error('Error loading credits:', error);
      Alert.alert('Error', 'Failed to load credits');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCredits();
    setRefreshing(false);
  };

  const getRiskColor = (riskScore) => {
    if (riskScore >= 7) return '#F44336';
    if (riskScore >= 5) return '#FF9800';
    return '#4CAF50';
  };

  const getRiskLabel = (riskScore) => {
    if (riskScore >= 7) return 'High Risk';
    if (riskScore >= 5) return 'Medium Risk';
    return 'Low Risk';
  };

  const getDaysSince = (date) => {
    return Math.ceil((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
  };

  const renderCredit = ({ item }) => {
    const daysSince = getDaysSince(item.date);
    const riskColor = getRiskColor(item.riskScore);
    
    return (
      <TouchableOpacity
        style={styles.creditCard}
        onPress={() => navigation.navigate('CreditDetail', { credit: item })}
      >
        <View style={styles.creditHeader}>
          <View style={styles.creditInfo}>
            <Text style={styles.customerName}>{item.customerName}</Text>
            <Text style={styles.creditDate}>
              {moment(item.date).format('DD MMM YYYY')} • {daysSince} days ago
            </Text>
          </View>
          <View style={[styles.riskBadge, { backgroundColor: riskColor }]}>
            <Text style={styles.riskScore}>{item.riskScore}/10</Text>
          </View>
        </View>
        
        <View style={styles.creditDetails}>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Amount:</Text>
            <Text style={styles.amountValue}>₹{item.amount}</Text>
          </View>
          <View style={styles.statusRow}>
            <View style={[styles.statusBadge, {
              backgroundColor: item.status === 'overdue' ? '#FFEBEE' : '#E8F5E9'
            }]}>
              <Text style={[styles.statusText, {
                color: item.status === 'overdue' ? '#F44336' : '#4CAF50'
              }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.riskLabel}>{getRiskLabel(item.riskScore)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const highRiskCredits = credits.filter(c => c.riskScore >= 6);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Customer Credits</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => Alert.alert('Add Credit', 'Feature coming soon!')}
        >
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Summary Card */}
      {summary && (
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Ionicons name="wallet" size={24} color="#2196F3" />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>Total Outstanding</Text>
              <Text style={styles.summaryValue}>₹{summary.totalOutstanding}</Text>
            </View>
          </View>
          {highRiskCredits.length > 0 && (
            <View style={styles.summaryDivider} />
          )}
          {highRiskCredits.length > 0 && (
            <View style={styles.summaryRow}>
            <Ionicons name="warning" size={24} color="#F44336" />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryLabel}>High Risk Credits</Text>
              <Text style={styles.summaryValue}>{highRiskCredits.length} customers</Text>
            </View>
          </View>
          )}
        </View>
      )}

      {/* High Risk Alert */}
      {highRiskCredits.length > 0 && (
        <View style={styles.alertBanner}>
          <Ionicons name="alert-circle" size={20} color="#FFF" />
          <Text style={styles.alertText}>
            {highRiskCredits.length} high-risk credit(s) need immediate attention
          </Text>
        </View>
      )}

      {/* Credits List */}
      <FlatList
        data={credits}
        renderItem={renderCredit}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="wallet-outline" size={64} color="#CCC" />
            <Text style={styles.emptyText}>No credits found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 16,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryCard: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryInfo: {
    marginLeft: 12,
    flex: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 12,
  },
  alertBanner: {
    backgroundColor: '#F44336',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
  },
  alertText: {
    color: '#FFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  listContent: {
    padding: 16,
  },
  creditCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  creditHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  creditInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  creditDate: {
    fontSize: 14,
    color: '#666',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  riskScore: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  creditDetails: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 12,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
  },
  amountValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  riskLabel: {
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
  },
});


