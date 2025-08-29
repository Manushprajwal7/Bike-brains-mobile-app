import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import Button from '@/components/Button';
import { navigateTo } from '@/lib/navigation';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/lib/theme';

export default function HomeScreen() {
  const router = useRouter();
  const t = useTheme();

  return (
    <ParallaxScrollView>
      <ThemedView style={styles.titleContainer} brutalism asymmetric>
        <ThemedText type="brutalist-title">Welcome to BikeBrains!</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer} brutalism asymmetric>
        <ThemedText type="brutalist">Your Motorcycle Community</ThemedText>
        <ThemedText>
          Connect with fellow riders, share your experiences, and get help with your motorcycle maintenance.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="View Community Posts" 
            onPress={() => navigateTo('/PostScreen')}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      
      <ThemedView style={[styles.stepContainer, { backgroundColor: t.colors.secondary }]} brutalism asymmetric>
        <ThemedText type="brutalist">Upcoming Events</ThemedText>
        <ThemedText>
          Discover motorcycle events, rides, and meetups in your area.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Browse Events" 
            onPress={() => navigateTo('/EventsScreen')}
            variant="secondary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      
      <ThemedView style={[styles.stepContainer, { backgroundColor: t.colors.card }]} brutalism asymmetric>
        <ThemedText type="brutalist">Maintenance Reminders</ThemedText>
        <ThemedText>
          Keep track of your motorcycle maintenance schedule and get reminders for upcoming service.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="View Reminders" 
            onPress={() => navigateTo('/RemindersScreen')}
            variant="ghost"
            style={styles.button}
          />
        </View>
      </ThemedView>
      
      <ThemedView style={[styles.stepContainer, { backgroundColor: t.colors.primary }]} brutalism asymmetric>
        <ThemedText type="brutalist">Register Your Vehicle</ThemedText>
        <ThemedText style={{ color: t.mode === 'dark' ? '#FFFFFF' : '#000000' }}>
          Add your motorcycle to your profile to get personalized maintenance tips and connect with other owners.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Register Vehicle" 
            onPress={() => navigateTo('/VehicleRegistrationScreen')}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
    padding: 16,
  },
  stepContainer: {
    gap: 12,
    marginBottom: 24,
    padding: 16,
    borderRadius: 8,
  },
  buttonContainer: {
    marginTop: 16,
  },
  button: {
    width: '100%',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
