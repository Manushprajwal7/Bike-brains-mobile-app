import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, FlatList, Pressable, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

import Button from '@/components/Button';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

// Sample notification data
const notifications = [
  { id: '1', title: 'New message', message: 'You have a new message from John', time: '2 hours ago', read: false },
  { id: '2', title: 'Reminder', message: 'Oil change due for your Yamaha R1', time: '1 day ago', read: true },
  { id: '3', title: 'Event Invitation', message: 'Local bike meetup this weekend', time: '2 days ago', read: true },
];

export default function NotificationsTab() {
  const router = useRouter();

  const handleNotificationPress = (id: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // Navigate to specific notification detail or mark as read
    console.log(`Notification ${id} pressed`);
  };

  const renderNotification = ({ item }: { item: typeof notifications[0] }) => (
    <Pressable 
      style={({ pressed }) => [
        styles.notificationItem,
        pressed && styles.pressed,
        !item.read && styles.unread
      ]}
      onPress={() => handleNotificationPress(item.id)}
    >
      <ThemedView style={styles.notificationContent}>
        <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
        <ThemedText>{item.message}</ThemedText>
        <ThemedText style={styles.timeText}>{item.time}</ThemedText>
      </ThemedView>
      <IconSymbol size={20} name="chevron.right" color="#808080" />
    </Pressable>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Notifications</ThemedText>
      </ThemedView>
      
      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <ThemedView style={styles.emptyContainer}>
          <IconSymbol size={48} name="bell.slash.fill" color="#808080" />
          <ThemedText type="subtitle">No Notifications</ThemedText>
          <ThemedText>You don't have any notifications yet</ThemedText>
        </ThemedView>
      )}
      
      <ThemedView style={styles.buttonContainer}>
        <Button 
          title="View All Notifications" 
          onPress={() => router.push('/NotificationsScreen')}
          variant="primary"
          style={styles.button}
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  listContent: {
    gap: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    marginBottom: 8,
  },
  notificationContent: {
    flex: 1,
  },
  unread: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  timeText: {
    fontSize: 12,
    color: '#808080',
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonContainer: {
    marginTop: 16,
  },
  button: {
    width: '100%',
  },
});