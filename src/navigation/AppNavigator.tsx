import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CipherEquationsScreen from '../screens/CipherEquationsScreen';
import NumberRelicsScreen from '../screens/NumberRelicsScreen';
import MathArchivesScreen from '../screens/MathArchivesScreen';
import TheoremaNotesScreen from '../screens/TheoremaNotesScreen';
import VaultScreen from '../screens/VaultScreen';
import BottomTabBar from '../components/BottomTabBar';

export type RootTabParamList = {
  CipherEquations: undefined;
  NumberRelics: undefined;
  MathArchives: undefined;
  TheoremaNotes: undefined;
  Vault: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="CipherEquations" component={CipherEquationsScreen} />
      <Tab.Screen name="NumberRelics" component={NumberRelicsScreen} />
      <Tab.Screen name="MathArchives" component={MathArchivesScreen} />
      <Tab.Screen name="TheoremaNotes" component={TheoremaNotesScreen} />
      <Tab.Screen name="Vault" component={VaultScreen} />
    </Tab.Navigator>
  );
}