import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ActionButtonProps {
  accessibilityHint?: string;
  accessibilityLabel?: string;
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
}

export function ActionButton({
  accessibilityHint,
  accessibilityLabel,
  label,
  onPress,
  variant = 'primary',
}: ActionButtonProps) {
  const theme = useAppTheme();
  const isPrimary = variant === 'primary';
  const isDanger = variant === 'danger';

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.button,
          {
            backgroundColor: isPrimary
              ? theme.primary
              : isDanger
                ? theme.danger
                : theme.surfaceMuted,
            borderColor: isPrimary || isDanger ? 'transparent' : theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.label,
            {
              color: isPrimary || isDanger ? '#FFFFFF' : theme.text,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  pressable: {
    flex: 1,
    minWidth: 132,
  },
  pressed: {
    opacity: 0.88,
  },
});
