import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FavoritesScreen } from '../../features/favorites/screens/FavoritesScreen';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { PaletteDetailScreen } from '../../features/palette/screens/PaletteDetailScreen';
import { PrivacyPolicyScreen } from '../../features/settings/screens/PrivacyPolicyScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';
import { useAppTheme } from '../../shared/theme/useAppTheme';
import type { MainTabParamList, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  color: string;
  focused: boolean;
  routeName: keyof MainTabParamList;
}

function HomeTabGlyph({ color }: Pick<TabIconProps, 'color'>) {
  return (
    <View style={styles.houseIcon}>
      <View
        style={[
          styles.houseRoof,
          {
            borderBottomColor: color,
          },
        ]}
      />
      <View style={[styles.houseBody, { borderColor: color }]}>
        <View style={[styles.houseDoor, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

function FavoritesTabGlyph({ color }: Pick<TabIconProps, 'color'>) {
  return (
    <View style={[styles.bookmarkIcon, { borderColor: color }]}>
      <View style={[styles.bookmarkNotchLeft, { borderTopColor: color }]} />
      <View style={[styles.bookmarkNotchRight, { borderTopColor: color }]} />
    </View>
  );
}

function SettingsTabGlyph({ color }: Pick<TabIconProps, 'color'>) {
  return (
    <View style={styles.slidersIcon}>
      <View style={[styles.sliderLine, { backgroundColor: color }]}>
        <View
          style={[
            styles.sliderKnob,
            styles.sliderKnobTop,
            { backgroundColor: color },
          ]}
        />
      </View>
      <View style={[styles.sliderLine, { backgroundColor: color }]}>
        <View
          style={[
            styles.sliderKnob,
            styles.sliderKnobMiddle,
            { backgroundColor: color },
          ]}
        />
      </View>
      <View style={[styles.sliderLine, { backgroundColor: color }]}>
        <View
          style={[
            styles.sliderKnob,
            styles.sliderKnobBottom,
            { backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

function TabBarIcon({ color, focused, routeName }: TabIconProps) {
  const theme = useAppTheme();

  return (
    <View
      style={[
        styles.tabIconWrap,
        focused && {
          backgroundColor: theme.primarySoft,
          borderColor: theme.primary,
        },
      ]}
    >
      {routeName === 'Home' ? (
        <HomeTabGlyph color={color} />
      ) : routeName === 'Favorites' ? (
        <FavoritesTabGlyph color={color} />
      ) : (
        <SettingsTabGlyph color={color} />
      )}
    </View>
  );
}

function MainTabs() {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: theme.surface,
        },
        headerTitleStyle: {
          color: theme.text,
          fontSize: 18,
          fontWeight: '700',
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        tabBarIconStyle: {
          marginTop: 2,
        },
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: 64 + bottomInset,
          paddingBottom: bottomInset,
          paddingTop: 10,
        },
        tabBarIcon: ({ color, focused }) => (
          <TabBarIcon
            color={color}
            focused={focused}
            routeName={route.name as keyof MainTabParamList}
          />
        ),
      })}
    >
      <Tab.Screen
        component={HomeScreen}
        name="Home"
        options={{ title: 'Color Match' }}
      />
      <Tab.Screen
        component={FavoritesScreen}
        name="Favorites"
        options={{ title: 'Favorites' }}
      />
      <Tab.Screen
        component={SettingsScreen}
        name="Settings"
        options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const theme = useAppTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: theme.background },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.surface },
        headerTitleStyle: {
          color: theme.text,
          fontSize: 18,
          fontWeight: '700',
        },
        headerTintColor: theme.text,
      }}
    >
      <Stack.Screen
        component={MainTabs}
        name="MainTabs"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        component={PaletteDetailScreen}
        name="PaletteDetail"
        options={{ title: 'Palette Detail' }}
      />
      <Stack.Screen
        component={PrivacyPolicyScreen}
        name="PrivacyPolicy"
        options={{ title: 'Privacy policy' }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  bookmarkIcon: {
    borderRadius: 4,
    borderWidth: 1.8,
    height: 18,
    overflow: 'hidden',
    width: 14,
  },
  bookmarkNotchLeft: {
    borderLeftColor: 'transparent',
    borderLeftWidth: 3.5,
    borderRightColor: 'transparent',
    borderRightWidth: 3.5,
    borderTopWidth: 5,
    bottom: -0.5,
    left: 0,
    position: 'absolute',
  },
  bookmarkNotchRight: {
    borderLeftColor: 'transparent',
    borderLeftWidth: 3.5,
    borderRightColor: 'transparent',
    borderRightWidth: 3.5,
    borderTopWidth: 5,
    bottom: -0.5,
    position: 'absolute',
    right: 0,
  },
  houseBody: {
    alignItems: 'center',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderWidth: 1.8,
    borderTopWidth: 0,
    height: 11,
    justifyContent: 'flex-end',
    width: 14,
  },
  houseDoor: {
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    height: 6,
    width: 4,
  },
  houseIcon: {
    alignItems: 'center',
    height: 18,
    justifyContent: 'flex-end',
    width: 18,
  },
  houseRoof: {
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderLeftWidth: 8,
    borderRightColor: 'transparent',
    borderRightWidth: 8,
    marginBottom: -1,
  },
  sliderKnob: {
    borderRadius: 4,
    height: 7,
    position: 'absolute',
    width: 7,
  },
  sliderKnobBottom: {
    left: 10,
  },
  sliderKnobMiddle: {
    left: 2,
  },
  sliderKnobTop: {
    left: 6,
  },
  sliderLine: {
    borderRadius: 999,
    height: 1.8,
    position: 'relative',
    width: 18,
  },
  slidersIcon: {
    gap: 4,
    width: 18,
  },
  tabIconWrap: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 14,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 42,
  },
});
