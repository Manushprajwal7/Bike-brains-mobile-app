import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import Button from '@/components/Button';
import { navigateTo } from '@/lib/navigation';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useTheme } from '@/lib/theme';

export default function ExploreScreen() {
  const router = useRouter();
  const t = useTheme();
  
  return (
    <ParallaxScrollView>
      <ThemedView style={styles.titleContainer} brutalism asymmetric>
        <ThemedText type="brutalist-title">Explore</ThemedText>
      </ThemedView>
      <ThemedText style={styles.introText}>This app includes example code to help you get started.</ThemedText>
      <ThemedView style={styles.collapsibleContainer} brutalism asymmetric>
        <ThemedText type="brutalist">Motorcycle Groups</ThemedText>
        <ThemedText>
          Join motorcycle groups in your area to connect with fellow riders, participate in group rides, and share your passion for motorcycles.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Browse Groups" 
            onPress={() => navigateTo('/GroupsScreen')}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      <ThemedView style={[styles.collapsibleContainer, { backgroundColor: t.colors.secondary }]} brutalism asymmetric>
        <ThemedText type="brutalist">Marketplace</ThemedText>
        <ThemedText>
          Buy and sell motorcycle parts, accessories, and gear in our community marketplace.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Visit Marketplace" 
            onPress={() => navigateTo('/MarketplaceScreen')}
            variant="secondary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      <ThemedView style={[styles.collapsibleContainer, { backgroundColor: t.colors.card }]} brutalism asymmetric>
        <ThemedText type="brutalist">Achievements</ThemedText>
        <ThemedText>
          Track your riding achievements and earn badges for completing challenges.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="View Achievements" 
            onPress={() => navigateTo('/AchievementsScreen')}
            variant="ghost"
            style={styles.button}
          />
        </View>
      </ThemedView>
      <ThemedView style={[styles.collapsibleContainer, { backgroundColor: t.colors.primary }]} brutalism asymmetric>
        <ThemedText type="brutalist">OBD Helper</ThemedText>
        <ThemedText style={{ color: t.mode === 'dark' ? '#FFFFFF' : '#000000' }}>
          Connect to your motorcycle's OBD port to diagnose issues and monitor performance.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Launch OBD Helper" 
            onPress={() => navigateTo('/OBDHelperScreen')}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      <ThemedView style={[styles.collapsibleContainer, { backgroundColor: t.colors.secondary }]} brutalism asymmetric>
        <ThemedText type="brutalist">Visual Search</ThemedText>
        <ThemedText>
          Take a picture of a motorcycle part to identify it and find replacement parts.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Open Visual Search" 
            onPress={() => navigateTo('/VisualSearchScreen')}
            variant="secondary"
            style={styles.button}
          />
        </View>
      </ThemedView>
      <ThemedView style={[styles.collapsibleContainer, { backgroundColor: t.colors.card }]} brutalism asymmetric>
        <ThemedText type="brutalist">Help & Support</ThemedText>
        <ThemedText>
          Get help with your motorcycle or the app. Connect with our support team or community experts.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Button 
            title="Get Help" 
            onPress={() => navigateTo('/HelpSupportScreen')}
            variant="ghost"
            style={styles.button}
          />
          
          <Button 
            title="Live Chat Support" 
            onPress={() => navigateTo('/LiveHelpScreen')}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
    padding: 16,
  },
  introText: {
    marginBottom: 16,
    marginHorizontal: 16,
    fontWeight: '600',
  },
  collapsibleContainer: {
    gap: 12,
    marginBottom: 24,
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 16,
  },
  buttonContainer: {
    marginTop: 16,
    gap: 8,
  },
  button: {
    width: '100%',
  },
});
