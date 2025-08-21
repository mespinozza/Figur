import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../styles/globalStyles';

// Mock tax calendar data
const taxEvents = [
  {
    id: 1,
    title: 'Q4 Estimated Tax Payment',
    date: '2025-01-15',
    type: 'federal',
    status: 'upcoming',
    description: 'Fourth quarter estimated tax payment for 2024',
    amount: 2500,
    daysLeft: 12,
  },
  {
    id: 2,
    title: 'State Income Tax Filing',
    date: '2025-04-15',
    type: 'state',
    status: 'upcoming',
    description: 'State income tax return filing deadline',
    daysLeft: 101,
  },
  {
    id: 3,
    title: 'Federal Income Tax Filing',
    date: '2025-04-15',
    type: 'federal',
    status: 'upcoming',
    description: 'Federal income tax return filing deadline',
    daysLeft: 101,
  },
  {
    id: 4,
    title: 'Q1 Estimated Tax Payment',
    date: '2025-04-15',
    type: 'federal',
    status: 'upcoming',
    description: 'First quarter estimated tax payment for 2025',
    amount: 3000,
    daysLeft: 101,
  },
  {
    id: 5,
    title: 'Q2 Estimated Tax Payment',
    date: '2025-06-17',
    type: 'federal',
    status: 'upcoming',
    description: 'Second quarter estimated tax payment for 2025',
    amount: 3000,
    daysLeft: 164,
  },
];

const monthlyView = [
  {
    month: 'January 2025',
    events: taxEvents.filter(event => new Date(event.date).getMonth() === 0),
  },
  {
    month: 'February 2025',
    events: [],
  },
  {
    month: 'March 2025',
    events: [],
  },
  {
    month: 'April 2025',
    events: taxEvents.filter(event => new Date(event.date).getMonth() === 3),
  },
  {
    month: 'May 2025',
    events: [],
  },
  {
    month: 'June 2025',
    events: taxEvents.filter(event => new Date(event.date).getMonth() === 5),
  },
];

export default function TaxCalendarScreen({ navigation }) {
  const [selectedView, setSelectedView] = useState('upcoming');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventModalVisible, setEventModalVisible] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'federal':
        return 'flag';
      case 'state':
        return 'business';
      default:
        return 'calendar';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'federal':
        return colors.primary;
      case 'state':
        return colors.secondary;
      default:
        return colors.textSecondary;
    }
  };

  const getUrgencyColor = (daysLeft) => {
    if (daysLeft <= 7) return colors.danger;
    if (daysLeft <= 30) return colors.warning;
    return colors.success;
  };

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setEventModalVisible(true);
  };

  const upcomingEvents = taxEvents
    .filter(event => event.status === 'upcoming')
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={[globalStyles.container, globalStyles.screenPadding]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Tax Calendar</Text>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* View Toggle */}
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedView === 'upcoming' && styles.activeToggleButton
            ]}
            onPress={() => setSelectedView('upcoming')}
          >
            <Text style={[
              styles.toggleText,
              selectedView === 'upcoming' && styles.activeToggleText
            ]}>
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedView === 'monthly' && styles.activeToggleButton
            ]}
            onPress={() => setSelectedView('monthly')}
          >
            <Text style={[
              styles.toggleText,
              selectedView === 'monthly' && styles.activeToggleText
            ]}>
              Monthly
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {selectedView === 'upcoming' ? (
            <>
              {/* Next Deadline */}
              {upcomingEvents.length > 0 && (
                <View style={styles.nextDeadlineCard}>
                  <View style={styles.nextDeadlineHeader}>
                    <Ionicons name="alarm" size={24} color={colors.danger} />
                    <Text style={styles.nextDeadlineTitle}>Next Deadline</Text>
                  </View>
                  <Text style={styles.nextDeadlineEvent}>
                    {upcomingEvents[0].title}
                  </Text>
                  <Text style={styles.nextDeadlineDate}>
                    {formatDate(upcomingEvents[0].date)}
                  </Text>
                  <View style={styles.countdownContainer}>
                    <Text style={[
                      styles.countdownText,
                      { color: getUrgencyColor(upcomingEvents[0].daysLeft) }
                    ]}>
                      {upcomingEvents[0].daysLeft} days left
                    </Text>
                  </View>
                </View>
              )}

              {/* Upcoming Events List */}
              <Text style={styles.sectionTitle}>All Upcoming Events</Text>
              {upcomingEvents.map((event) => (
                <TouchableOpacity
                  key={event.id}
                  style={styles.eventCard}
                  onPress={() => openEventModal(event)}
                >
                  <View style={styles.eventIcon}>
                    <Ionicons 
                      name={getEventIcon(event.type)} 
                      size={20} 
                      color={getEventColor(event.type)} 
                    />
                  </View>
                  <View style={styles.eventDetails}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventDate}>{formatDate(event.date)}</Text>
                    {event.amount && (
                      <Text style={styles.eventAmount}>
                        Estimated: {formatCurrency(event.amount)}
                      </Text>
                    )}
                  </View>
                  <View style={styles.eventStatus}>
                    <Text style={[
                      styles.daysLeftText,
                      { color: getUrgencyColor(event.daysLeft) }
                    ]}>
                      {event.daysLeft}d
                    </Text>
                    <Ionicons name="chevron-forward" size={16} color={colors.textLight} />
                  </View>
                </TouchableOpacity>
              ))}
            </>
          ) : (
            <>
              {/* Monthly View */}
              {monthlyView.map((month, index) => (
                <View key={index} style={styles.monthSection}>
                  <Text style={styles.monthTitle}>{month.month}</Text>
                  {month.events.length > 0 ? (
                    month.events.map((event) => (
                      <TouchableOpacity
                        key={event.id}
                        style={styles.monthEventCard}
                        onPress={() => openEventModal(event)}
                      >
                        <View style={styles.eventIcon}>
                          <Ionicons 
                            name={getEventIcon(event.type)} 
                            size={16} 
                            color={getEventColor(event.type)} 
                          />
                        </View>
                        <View style={styles.monthEventDetails}>
                          <Text style={styles.monthEventTitle}>{event.title}</Text>
                          <Text style={styles.monthEventDate}>
                            {new Date(event.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))
                  ) : (
                    <Text style={styles.noEventsText}>No tax events this month</Text>
                  )}
                </View>
              ))}
            </>
          )}
        </ScrollView>

        {/* Event Detail Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={eventModalVisible}
          onRequestClose={() => setEventModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {selectedEvent && (
                <>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{selectedEvent.title}</Text>
                    <TouchableOpacity onPress={() => setEventModalVisible(false)}>
                      <Ionicons name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.modalEventDetails}>
                    <View style={styles.modalDetailRow}>
                      <Ionicons name="calendar" size={20} color={colors.primary} />
                      <Text style={styles.modalDetailText}>
                        {formatDate(selectedEvent.date)}
                      </Text>
                    </View>
                    
                    <View style={styles.modalDetailRow}>
                      <Ionicons name="flag" size={20} color={colors.primary} />
                      <Text style={styles.modalDetailText}>
                        {selectedEvent.type === 'federal' ? 'Federal' : 'State'} Tax Event
                      </Text>
                    </View>
                    
                    {selectedEvent.amount && (
                      <View style={styles.modalDetailRow}>
                        <Ionicons name="cash" size={20} color={colors.primary} />
                        <Text style={styles.modalDetailText}>
                          Estimated Amount: {formatCurrency(selectedEvent.amount)}
                        </Text>
                      </View>
                    )}
                    
                    <View style={styles.modalDetailRow}>
                      <Ionicons name="alarm" size={20} color={colors.primary} />
                      <Text style={[
                        styles.modalDetailText,
                        { color: getUrgencyColor(selectedEvent.daysLeft) }
                      ]}>
                        {selectedEvent.daysLeft} days remaining
                      </Text>
                    </View>
                  </View>
                  
                  <Text style={styles.modalDescription}>
                    {selectedEvent.description}
                  </Text>
                  
                  <View style={styles.modalActions}>
                    <TouchableOpacity 
                      style={styles.modalButton}
                      onPress={() => {
                        // TODO: Set reminder functionality
                        setEventModalVisible(false);
                      }}
                    >
                      <Ionicons name="notifications" size={20} color={colors.surface} />
                      <Text style={styles.modalButtonText}>Set Reminder</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.modalButton, styles.secondaryModalButton]}
                      onPress={() => {
                        // TODO: Learn more functionality
                        setEventModalVisible(false);
                      }}
                    >
                      <Ionicons name="information-circle" size={20} color={colors.primary} />
                      <Text style={[styles.modalButtonText, styles.secondaryModalButtonText]}>
                        Learn More
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
  },
  settingsButton: {
    padding: spacing.sm,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 4,
    marginBottom: spacing.lg,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeToggleButton: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  activeToggleText: {
    color: colors.surface,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  nextDeadlineCard: {
    backgroundColor: `${colors.danger}10`,
    borderWidth: 2,
    borderColor: `${colors.danger}30`,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  nextDeadlineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  nextDeadlineTitle: {
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  nextDeadlineEvent: {
    ...typography.h3,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  nextDeadlineDate: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  countdownContainer: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  countdownText: {
    ...typography.body,
    fontWeight: '600',
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eventIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  eventDate: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  eventAmount: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  eventStatus: {
    alignItems: 'center',
  },
  daysLeftText: {
    ...typography.bodySmall,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  monthSection: {
    marginBottom: spacing.xl,
  },
  monthTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  monthEventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  monthEventDetails: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  monthEventTitle: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  monthEventDate: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  noEventsText: {
    ...typography.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: spacing.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.h3,
    flex: 1,
  },
  modalEventDetails: {
    marginBottom: spacing.lg,
  },
  modalDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalDetailText: {
    ...typography.body,
    marginLeft: spacing.sm,
  },
  modalDescription: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  modalButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 12,
    gap: spacing.sm,
  },
  secondaryModalButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  modalButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
  secondaryModalButtonText: {
    color: colors.primary,
  },
});
