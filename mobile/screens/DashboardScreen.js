import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL, STORE_ID } from '../App';
import axios from 'axios';

export default function DashboardScreen({ navigation }) {
  const [profitLeakScore, setProfitLeakScore] = useState(0);
  const [scoreStatus, setScoreStatus] = useState('good');
  const [dailyReport, setDailyReport] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Get profit leak score
      const scoreResponse = await axios.get(`${API_BASE_URL}/reports/${STORE_ID}/score`);
      setProfitLeakScore(scoreResponse.data.data.score);
      setScoreStatus(scoreResponse.data.data.status);

      // Get daily report
      const reportResponse = await axios.get(`${API_BASE_URL}/reports/${STORE_ID}/daily`);
      setDailyReport(reportResponse.data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      Alert.alert('Error', 'Failed to load dashboard data');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const getScoreColor = () => {
    if (scoreStatus === 'excellent') return '#4CAF50';
    if (scoreStatus === 'good') return '#8BC34A';
    if (scoreStatus === 'warning') return '#FF9800';
    if (scoreStatus === 'critical') return '#F44336';
    return '#9E9E9E';
  };

  const getScoreIcon = () => {
    if (scoreStatus === 'excellent') return 'checkmark-circle';
    if (scoreStatus === 'good') return 'checkmark-circle-outline';
    if (scoreStatus === 'warning') return 'warning';
    if (scoreStatus === 'critical') return 'alert-circle';
    return 'help-circle';
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>KiranaIQ</Text>
        <Text style={styles.headerSubtitle}>Profit Leak Detector</Text>
      </View>

      {/* Profit Leak Score Card */}
      <View style={[styles.scoreCard, { borderColor: getScoreColor() }]}>
        <View style={styles.scoreHeader}>
          <Ionicons name={getScoreIcon()} size={32} color={getScoreColor()} />
          <Text style={styles.scoreLabel}>Profit Leak Score</Text>
        </View>
        <Text style={[styles.scoreValue, { color: getScoreColor() }]}>
          {profitLeakScore}/100
        </Text>
        <Text style={styles.scoreStatus}>
          {scoreStatus.toUpperCase()}
        </Text>
        <Text style={styles.scoreMessage}>
          {profitLeakScore < 30 ? 'Excellent! Your store is running efficiently.' :
           profitLeakScore < 50 ? 'Good performance. Minor optimizations can improve profits.' :
           profitLeakScore < 70 ? 'Warning: Some profit leaks detected. Take action soon.' :
           'Critical: Significant profit leaks. Immediate action required.'}
        </Text>
      </View>

      {/* Quick Stats */}
      {dailyReport && (
        <>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="alert-circle" size={24} color="#F44336" />
              <Text style={styles.statValue}>₹{dailyReport.totalPotentialLoss}</Text>
              <Text style={styles.statLabel}>Potential Loss</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="cube" size={24} color="#FF9800" />
              <Text style={styles.statValue}>{dailyReport.losses.expiry.items}</Text>
              <Text style={styles.statLabel}>Near Expiry</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="wallet" size={24} color="#2196F3" />
              <Text style={styles.statValue}>₹{dailyReport.losses.credit.totalOutstanding}</Text>
              <Text style={styles.statLabel}>Outstanding</Text>
            </View>
          </View>

          {/* Loss Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Loss Breakdown</Text>
            
            <View style={styles.lossCard}>
              <View style={styles.lossHeader}>
                <Ionicons name="time-outline" size={20} color="#F44336" />
                <Text style={styles.lossTitle}>Expiry Losses</Text>
              </View>
              <Text style={styles.lossAmount}>₹{dailyReport.losses.expiry.amount}</Text>
              <Text style={styles.lossDetail}>
                {dailyReport.losses.expiry.items} items at risk
                {dailyReport.losses.expiry.critical > 0 && 
                  ` • ${dailyReport.losses.expiry.critical} expired`}
              </Text>
            </View>

            <View style={styles.lossCard}>
              <View style={styles.lossHeader}>
                <Ionicons name="people-outline" size={20} color="#FF9800" />
                <Text style={styles.lossTitle}>Credit Losses</Text>
              </View>
              <Text style={styles.lossAmount}>₹{dailyReport.losses.credit.amount}</Text>
              <Text style={styles.lossDetail}>
                ₹{dailyReport.losses.credit.totalOutstanding} outstanding
                • {dailyReport.losses.credit.highRiskCustomers} high-risk customers
              </Text>
            </View>

            <View style={styles.lossCard}>
              <View style={styles.lossHeader}>
                <Ionicons name="archive-outline" size={20} color="#9C27B0" />
                <Text style={styles.lossTitle}>Inventory Loss</Text>
              </View>
              <Text style={styles.lossAmount}>₹{dailyReport.losses.inventory.amount}</Text>
              <Text style={styles.lossDetail}>
                {dailyReport.losses.inventory.slowMovingItems} slow-moving items
              </Text>
            </View>
          </View>

          {/* Recommendations */}
          {dailyReport.recommendations && dailyReport.recommendations.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Action Items</Text>
              {dailyReport.recommendations.map((rec, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.recommendationCard,
                    rec.priority === 'high' && styles.recommendationCardHigh
                  ]}
                >
                  <View style={styles.recommendationHeader}>
                    <Ionicons
                      name={rec.priority === 'high' ? 'alert-circle' : 'information-circle'}
                      size={20}
                      color={rec.priority === 'high' ? '#F44336' : '#2196F3'}
                    />
                    <Text style={styles.recommendationTitle}>{rec.title}</Text>
                  </View>
                  <Text style={styles.recommendationDesc}>{rec.description}</Text>
                  <Text style={styles.recommendationAction}>→ {rec.action}</Text>
                  <Text style={styles.recommendationSavings}>
                    Potential Savings: ₹{rec.potentialSavings}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Products', { screen: 'Camera' })}
          >
            <Ionicons name="camera" size={28} color="#4CAF50" />
            <Text style={styles.actionLabel}>Scan Product</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Products')}
          >
            <Ionicons name="cube" size={28} color="#2196F3" />
            <Text style={styles.actionLabel}>View Products</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Credits')}
          >
            <Ionicons name="wallet" size={28} color="#FF9800" />
            <Text style={styles.actionLabel}>Check Credits</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Reports')}
          >
            <Ionicons name="bar-chart" size={28} color="#9C27B0" />
            <Text style={styles.actionLabel}>Full Report</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F5E9',
    marginTop: 4,
  },
  scoreCard: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 3,
    alignItems: 'center',
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  scoreStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  scoreMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  lossCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  lossHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  lossTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  lossAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F44336',
    marginBottom: 4,
  },
  lossDetail: {
    fontSize: 14,
    color: '#666',
  },
  recommendationCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  recommendationCardHigh: {
    borderLeftColor: '#F44336',
    backgroundColor: '#FFF3E0',
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  recommendationDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  recommendationAction: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    marginBottom: 4,
  },
  recommendationSavings: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: '#FFF',
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  actionLabel: {
    fontSize: 14,
    color: '#333',
    marginTop: 8,
    fontWeight: '500',
  },
});


