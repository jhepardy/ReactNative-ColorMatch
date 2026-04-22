import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useFavoritesStore } from '../../../store/useFavoritesStore';
import { ActionButton } from '../../../shared/components/ActionButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { FeedbackToast } from '../../../shared/components/FeedbackToast';
import { PaletteCard } from '../../../shared/components/PaletteCard';
import { useFeedbackMessage } from '../../../shared/hooks/useFeedbackMessage';
import { useAppTheme } from '../../../shared/theme/useAppTheme';

type FavoritesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const theme = useAppTheme();
  const favorites = useFavoritesStore((state) => state.favorites);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const { message, showMessage } = useFeedbackMessage();

  return (
    <View style={styles.wrapper}>
      <AppScreen contentContainerStyle={styles.content} scrollable>
        <Text style={[styles.title, { color: theme.text }]}>
          Saved palettes
        </Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          Favorites stay on the device so your saved combinations are available
          without a network connection.
        </Text>

        {favorites.length === 0 ? (
          <View
            style={[
              styles.emptyState,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              No favorites yet
            </Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Save a palette from Home or Palette Detail to keep it for later.
            </Text>
          </View>
        ) : (
          favorites.map((palette) => (
            <PaletteCard
              actions={
                <>
                  <ActionButton
                    label="View details"
                    onPress={() =>
                      navigation.navigate('PaletteDetail', { palette })
                    }
                    variant="secondary"
                  />
                  <ActionButton
                    label="Remove"
                    onPress={() => {
                      removeFavorite(palette.id);
                      showMessage('Removed from favorites');
                    }}
                    variant="danger"
                  />
                </>
              }
              key={palette.id}
              palette={palette}
            />
          ))
        )}
      </AppScreen>

      <FeedbackToast message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 18,
  },
  emptyState: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  wrapper: {
    flex: 1,
  },
});
