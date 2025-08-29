import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

import Button from '@/components/Button';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function ProfileTab() {
  const router = useRouter();

  return (
    <ParallaxScrollView>
      <ThemedView style={[styles.titleContainer, {
        backgroundColor: '#fff',
        padding: 15,
        borderWidth: 3,
        borderColor: '#000',
        transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 5,
        marginBottom: 20
      }]}>
        <ThemedText type="title" style={{
          color: '#000',
          fontSize: 28,
          fontWeight: '900',
          textShadowColor: '#000',
          textShadowOffset: { width: 1, height: 1 },
          textShadowRadius: 0
        }}>Profile</ThemedText>
      </ThemedView>
      
      <ThemedView style={[styles.container, {
        backgroundColor: '#fff',
        padding: 20,
        borderWidth: 3,
        borderColor: '#000',
        transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 5
      }]}>
        <ThemedText type="subtitle" style={{
          color: '#000',
          fontSize: 22,
          fontWeight: '800',
          textShadowColor: '#000',
          textShadowOffset: { width: 0.5, height: 0.5 },
          textShadowRadius: 0
        }}>Your Profile</ThemedText>
        <ThemedText style={{
          color: '#000',
          fontWeight: '700',
          marginTop: 5
        }}>View and manage your profile settings</ThemedText>
        
        <ThemedView style={styles.buttonContainer}>
          <Button 
            title="View Full Profile" 
            onPress={() => router.push('/ProfileScreen')}
            variant="primary"
            style={[styles.button, {
              backgroundColor: '#6BF178',
              borderWidth: 3,
              borderColor: '#000',
              borderRadius: 0,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 3, height: 3 },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: 5,
              marginBottom: 5
            }]}
            textStyle={{
              color: '#000',
              fontWeight: '900',
              fontSize: 16
            }}
          />
          
          <Button 
            title="Edit Profile" 
            onPress={() => router.push('/ProfileSetupScreen')}
            variant="secondary"
            style={[styles.button, {
              backgroundColor: '#FFE74C',
              borderWidth: 3,
              borderColor: '#000',
              borderRadius: 0,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 3, height: 3 },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: 5,
              marginBottom: 5
            }]}
            textStyle={{
              color: '#000',
              fontWeight: '900',
              fontSize: 16
            }}
          />
          
          <Button 
            title="Settings" 
            onPress={() => router.push('/SettingsScreen')}
            variant="ghost"
            style={[styles.button, {
              backgroundColor: '#FF5964',
              borderWidth: 3,
              borderColor: '#000',
              borderRadius: 0,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 3, height: 3 },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: 5
            }]}
            textStyle={{
              color: '#000',
              fontWeight: '900',
              fontSize: 16
            }}
          />
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  container: {
    gap: 16,
  },
  buttonContainer: {
    marginTop: 24,
    gap: 12,
  },
  button: {
    width: '100%',
  },
});