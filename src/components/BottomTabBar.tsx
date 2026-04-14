import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  ImageSourcePropType,
  Platform,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ACTIVE   = '#FF6B35';
const INACTIVE = '#A0522D';

const TAB_ICONS: Record<string, ImageSourcePropType> = {
  CipherEquations: require('../assets/tab_cipher.png'),
  NumberRelics:    require('../assets/tab_relics.png'),
  MathArchives:    require('../assets/tab_archives.png'),
  TheoremaNotes:   require('../assets/tab_notes.png'),
  Vault:           require('../assets/tab_vault.png'),
};

const TAB_LABELS: Record<string, string> = {
  CipherEquations: 'Cipher',
  NumberRelics:    'Relics',
  MathArchives:    'Archives',
  TheoremaNotes:   'Notes',
  Vault:           'Vault',
};

export default function BottomTabBar({
  state,
  navigation,
}: BottomTabBarProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      Platform.OS === 'android'
        ? { paddingBottom: insets.bottom, paddingTop: 6 }
        : { paddingBottom: insets.bottom, paddingTop: 8 },
    ]}>
      <View style={styles.iconsRow}>
        {state.routes.map((route, i) => {
          const focused = state.index === i;

          const onPress = (): void => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              onPress={onPress}
              activeOpacity={0.7}
            >
              <Image
                source={TAB_ICONS[route.name]}
                style={[styles.icon, { tintColor: focused ? ACTIVE : INACTIVE }]}
                resizeMode="contain"
              />
              <Text style={[styles.label, { color: focused ? ACTIVE : INACTIVE }]}>
                {TAB_LABELS[route.name]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5C0A06',
    borderTopWidth: 1,
    borderTopColor: '#3A0503',
  },
  iconsRow: {
    flexDirection: 'row',
    height: Platform.OS === 'android' ? 80 : 50,
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  icon: {
    width: 26,
    height: 26,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
});