import type { ReactNode } from 'react';
import { Component } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ThemeMode } from '../../features/palette/model/types';
import { themes } from '../theme/tokens';

interface AppErrorBoundaryProps {
  children: ReactNode;
  onError?: (error: Error, info: string) => void;
  themeMode: ThemeMode;
}

interface AppErrorBoundaryState {
  error: Error | null;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    this.props.onError?.(error, info.componentStack);
  }

  private resetBoundary = () => {
    this.setState({ error: null });
  };

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    const theme = themes[this.props.themeMode];

    return (
      <View
        style={[styles.container, { backgroundColor: theme.background }]}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              shadowColor: theme.shadow,
            },
          ]}
        >
          <Text style={[styles.kicker, { color: theme.primary }]}>
            Something went wrong
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Color Match hit an unexpected error.
          </Text>
          <Text style={[styles.message, { color: theme.textMuted }]}>
            The app is still safe to reopen. Try again now, or restart the app
            if the issue keeps happening.
          </Text>
          <Pressable
            accessibilityHint="Attempts to render the app again"
            accessibilityLabel="Try again"
            accessibilityRole="button"
            onPress={this.resetBoundary}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: theme.primary,
              },
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.buttonLabel}>Try again</Text>
          </Pressable>
          <Text
            numberOfLines={4}
            style={[styles.errorPreview, { color: theme.textMuted }]}
          >
            {this.state.error.message}
          </Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 16,
    minHeight: 48,
    justifyContent: 'center',
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    elevation: 4,
    maxWidth: 440,
    padding: 22,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    width: '100%',
  },
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  errorPreview: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 16,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  message: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  pressed: {
    opacity: 0.9,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 34,
    marginTop: 8,
  },
});
