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

export default function CreditDetailScreen({ route, navigation }) {
  const { credit } = route.params;
  const [creditData, setCreditData] = useState(credit);

  const getRiskColor = (riskScore) => {
    if (riskScore >= 7) return '#F44336';
    if (riskScore >= 5) return '#FF9800';
    return '#4CAF50';
  };

  const getDaysSince = () => {
    return Math.ceil((new Date() - new Date(creditData.date)) / (1000 * 60 * 60 * 24));
  };

  const getRecoverySteps = () => {
    const days = getDaysSince();
    if (days > 45) {
      return [
        'Send immediate reminder via WhatsApp/SMS',
        'Offer payment plan if customer is facing difficulties',
        'Consider visiting customer in person',
        'If no response, consider involving local mediator'
      ];
    } else if (days > 30) {
      return [
        'Send friendly reminder via WhatsApp',
        'Call customer to discuss payment',
        'Offer flexible payment options'
      ];
    } else {
      return [
        'Send gentle reminder before due date',
        'Maintain good relationship with customer'
      ];
    }
  };

  const handleSendReminder = () => {
    Alert.alert(
      'Send Reminder',
      `Send payment reminder to ${creditData.customerName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => {
            Alert.alert('Success', 'Reminder sent via WhatsApp!');
          }
        }
      ]
    );
  };

  const handleMarkPaid = () => {
    Alert.alert(
      'Mark as Paid',
      `Mark ₹${creditData.amount} as paid?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Mark Paid',
          onPress: async () => {
            try {
              await axios.put(`${API_BASE_URL}/credits/${creditData.id}`, {
                status: 'paid'
              });
              Alert.alert('Success', 'Credit marked as paid!', [
                { text: 'OK', onPress: () => navigation.goBack() }
              ]);
            } catch (error) {
              Alert.alert('Error', 'Failed to update credit');
            }
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Risk Banner */}
      <View style={[styles.riskBanner, { backgroundColor: getRiskColor(creditData.riskScore) }]}>
        <Ionicons
          name={creditData.riskScore >= 7 ? 'alert-circle' : 
                creditData.riskScore >= 5 ? 'warning' : 'checkmark-circle'}
          size={32}
          color="#FFF"
        />
        <Text style={styles.riskText}>
          {creditData.riskScore >= 7 ? 'HIGH RISK' : 
           creditData.riskScore >= 5 ? 'MEDIUM RISK' : 'LOW RISK'}
        </Text>
        <Text style={styles.riskScoreText}>Risk Score: {creditData.riskScore}/10</Text>
      </View>

      {/* Customer Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Customer Information</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name</Text>
          <Text style={styles.infoValue}>{creditData.customerName}</Text>
        </View>
        
        {creditData.phone && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>{creditData.phone}</Text>
          </View>
        )}
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Credit Date</Text>
          <Text style={styles.infoValue}>
            {moment(creditData.date).format('DD MMMM YYYY')}
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Days Since</Text>
          <Text style={[styles.infoValue, {
            color: getDaysSince() > 30 ? '#F44336' : '#333'
          }]}>
            {getDaysSince()} days
          </Text>
        </View>
      </View>

      {/* Amount Info */}
      <View style={styles.card}>
        <View style={styles.amountBox}>
          <Text style={styles.amountLabel}>Outstanding Amount</Text>
          <Text style={styles.amountValue}>₹{creditData.amount}</Text>
        </View>
        
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Status</Text>
          <View style={[styles.statusBadge, {
            backgroundColor: creditData.status === 'overdue' ? '#FFEBEE' : '#E8F5E9'
          }]}>
            <Text style={[styles.statusText, {
              color: creditData.status === 'overdue' ? '#F44336' : '#4CAF50'
            }]}>
              {creditData.status.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      {/* Recovery Steps */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recovery Steps</Text>
        {getRecoverySteps().map((step, index) => (
          <View key={index} style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>

      {/* Notes */}
      {creditData.notes && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notes</Text>
          <Text style={styles.notesText}>{creditData.notes}</Text>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.reminderButton} onPress={handleSendReminder}>
          <Ionicons name="chatbubble" size={20} color="#FFF" />
          <Text style={styles.reminderButtonText}>Send Reminder</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.paidButton} onPress={handleMarkPaid}>
          <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
          <Text style={styles.paidButtonText}>Mark as Paid</Text>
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
  riskBanner: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riskText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  riskScoreText: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 4,
    opacity: 0.9,
  },
  card: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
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
  amountBox: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBox: {
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  notesText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actionsContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  reminderButton: {
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  reminderButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  paidButton: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  paidButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});


