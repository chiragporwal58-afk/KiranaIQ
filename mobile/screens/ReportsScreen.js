import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { API_BASE_URL, STORE_ID } from '../App';
import axios from 'axios';
import moment from 'moment';

const screenWidth = Dimensions.get('window').width;

export default function ReportsScreen() {
  const [report, setReport] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reports/${STORE_ID}/daily`);
      setReport(response.data.data);
    } catch (error) {
      console.error('Error loading report:', error);
      Alert.alert('Error', 'Failed to load report');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReport();
    setRefreshing(false);
  };

  if (!report) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading report...</Text>
      </View>
    );
  }

  // Mock data for chart (in real app, this would come from historical data)
  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [850, 920, 780, 950, 1100, 1200, report.totalPotentialLoss],
      color: (opacity = 1) => `rgba(244, 67, 54, ${opacity})`,
      strokeWidth: 2
    }]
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
        <Text style={styles.headerTitle}>Daily Report</Text>
        <Text style={styles.headerDate}>{moment(report.date).format('DD MMMM YYYY')}</Text>
      </View>

      {/* Profit Leak Score */}
      <View style={styles.scoreCard}>
        <View style={styles.scoreHeader}>
          <Ionicons name="speedometer" size={32} color="#4CAF50" />
          <Text style={styles.scoreLabel}>Profit Leak Score</Text>
        </View>
        <Text style={styles.scoreValue}>{report.profitLeakScore}/100</Text>
        <View style={styles.scoreBar}>
          <View
            style={[
              styles.scoreBarFill,
              {
                width: `${report.profitLeakScore}%`,
                backgroundColor: report.profitLeakScore < 30 ? '#4CAF50' :
                                 report.profitLeakScore < 50 ? '#8BC34A' :
                                 report.profitLeakScore < 70 ? '#FF9800' : '#F44336'
              }
            ]}
          />
        </View>
      </View>

      {/* Total Loss */}
      <View style={styles.totalLossCard}>
        <Text style={styles.totalLossLabel}>Total Potential Loss</Text>
        <Text style={styles.totalLossValue}>₹{report.totalPotentialLoss}</Text>
        <Text style={styles.totalLossSubtext}>
          This is the estimated loss if no action is taken
        </Text>
      </View>

      {/* Loss Breakdown */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Loss Breakdown</Text>
        
        {/* Expiry Losses */}
        <View style={styles.lossCard}>
          <View style={styles.lossHeader}>
            <View style={[styles.lossIcon, { backgroundColor: '#FFEBEE' }]}>
              <Ionicons name="time" size={24} color="#F44336" />
            </View>
            <View style={styles.lossInfo}>
              <Text style={styles.lossTitle}>Expiry Losses</Text>
              <Text style={styles.lossAmount}>₹{report.losses.expiry.amount}</Text>
            </View>
          </View>
          <View style={styles.lossDetails}>
            <View style={styles.lossDetailItem}>
              <Text style={styles.lossDetailLabel}>Items at Risk</Text>
              <Text style={styles.lossDetailValue}>{report.losses.expiry.items}</Text>
            </View>
            <View style={styles.lossDetailItem}>
              <Text style={styles.lossDetailLabel}>Expired</Text>
              <Text style={styles.lossDetailValue}>{report.losses.expiry.critical}</Text>
            </View>
          </View>
        </View>

        {/* Credit Losses */}
        <View style={styles.lossCard}>
          <View style={styles.lossHeader}>
            <View style={[styles.lossIcon, { backgroundColor: '#FFF3E0' }]}>
              <Ionicons name="people" size={24} color="#FF9800" />
            </View>
            <View style={styles.lossInfo}>
              <Text style={styles.lossTitle}>Credit Losses</Text>
              <Text style={styles.lossAmount}>₹{report.losses.credit.amount}</Text>
            </View>
          </View>
          <View style={styles.lossDetails}>
            <View style={styles.lossDetailItem}>
              <Text style={styles.lossDetailLabel}>Total Outstanding</Text>
              <Text style={styles.lossDetailValue}>₹{report.losses.credit.totalOutstanding}</Text>
            </View>
            <View style={styles.lossDetailItem}>
              <Text style={styles.lossDetailLabel}>High Risk Customers</Text>
              <Text style={styles.lossDetailValue}>{report.losses.credit.highRiskCustomers}</Text>
            </View>
          </View>
        </View>

        {/* Inventory Loss */}
        <View style={styles.lossCard}>
          <View style={styles.lossHeader}>
            <View style={[styles.lossIcon, { backgroundColor: '#F3E5F5' }]}>
              <Ionicons name="archive" size={24} color="#9C27B0" />
            </View>
            <View style={styles.lossInfo}>
              <Text style={styles.lossTitle}>Inventory Loss</Text>
              <Text style={styles.lossAmount}>₹{report.losses.inventory.amount}</Text>
            </View>
          </View>
          <View style={styles.lossDetails}>
            <View style={styles.lossDetailItem}>
              <Text style={styles.lossDetailLabel}>Slow Moving Items</Text>
              <Text style={styles.lossDetailValue}>{report.losses.inventory.slowMovingItems}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Trend Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Trend</Text>
        <View style={styles.chartContainer}>
          <LineChart
            data={chartData}
            width={screenWidth - 32}
            height={220}
            chartConfig={{
              backgroundColor: '#FFF',
              backgroundGradientFrom: '#FFF',
              backgroundGradientTo: '#FFF',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(244, 67, 54, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16
              },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: '#F44336'
              }
            }}
            bezier
            style={styles.chart}
          />
        </View>
      </View>

      {/* Recommendations */}
      {report.recommendations && report.recommendations.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Action Items</Text>
          {report.recommendations.map((rec, index) => (
            <View
              key={index}
              style={[
                styles.recommendationCard,
                rec.priority === 'high' && styles.recommendationCardHigh
              ]}
            >
              <View style={styles.recommendationHeader}>
                <Ionicons
                  name={rec.priority === 'high' ? 'alert-circle' : 'information-circle'}
                  size={24}
                  color={rec.priority === 'high' ? '#F44336' : '#2196F3'}
                />
                <View style={styles.recommendationContent}>
                  <Text style={styles.recommendationTitle}>{rec.title}</Text>
                  <Text style={styles.recommendationDesc}>{rec.description}</Text>
                  <Text style={styles.recommendationAction}>→ {rec.action}</Text>
                  <Text style={styles.recommendationSavings}>
                    Potential Savings: ₹{rec.potentialSavings}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerDate: {
    fontSize: 14,
    color: '#E8F5E9',
    marginTop: 4,
  },
  scoreCard: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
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
    color: '#333',
    marginBottom: 12,
  },
  scoreBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  totalLossCard: {
    backgroundColor: '#FFEBEE',
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  totalLossLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  totalLossValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F44336',
    marginBottom: 4,
  },
  totalLossSubtext: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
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
    marginBottom: 16,
  },
  lossIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  lossInfo: {
    flex: 1,
  },
  lossTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  lossAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  lossDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  lossDetailItem: {
    alignItems: 'center',
  },
  lossDetailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  lossDetailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  chartContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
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
  },
  recommendationContent: {
    flex: 1,
    marginLeft: 12,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  recommendationDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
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
});


