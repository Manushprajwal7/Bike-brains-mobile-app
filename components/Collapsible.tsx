import { PropsWithChildren, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useTheme } from '@/lib/theme';

export function Collapsible({ children, title }: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const colorScheme = useColorScheme() ?? 'light';
  const t = useTheme();
  
  // Generate a slight random rotation for the asymmetric Neo-Brutalism style
  const rotation = ((Math.random() * 1) - 0.5);

  return (
    <ThemedView style={styles.container} brutalism asymmetric>
      <TouchableOpacity
        style={styles.heading}
        onPress={() => setIsOpen((value) => !value)}
        activeOpacity={0.8}>
        <IconSymbol
          name="chevron.right"
          size={18}
          weight="bold"
          color="#000000"
          style={{ 
            transform: [{ rotate: isOpen ? '90deg' : '0deg' }],
            backgroundColor: isOpen ? t.colors.primary : 'transparent',
            padding: 4,
            borderRadius: 4,
            borderWidth: isOpen ? 2 : 0,
            borderColor: '#000000',
          }}
        />

        <ThemedText type="brutalist">{title}</ThemedText>
      </TouchableOpacity>
      {isOpen && <ThemedView style={styles.content}>{children}</ThemedView>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    padding: 12,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  content: {
    marginTop: 12,
    marginLeft: 30,
  },
});
