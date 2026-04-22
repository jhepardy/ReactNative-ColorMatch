import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';

interface FeedbackToastProps {
  message: string | null;
}

export function FeedbackToast({ message }: FeedbackToastProps) {
  const theme = useAppTheme();

  if (!message) {
    return null;
  }

  return (
    <View
      pointerEvents="none"
      style={[
        styles.container,
        {
          backgroundColor: theme.text,
          shadowColor: theme.shadow,
        },
      ]}
    >
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 999,
    bottom: 18,
    elevation: 5,
    paddingHorizontal: 18,
    paddingVertical: 12,
    position: 'absolute',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
  },
  message: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
