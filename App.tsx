import { StatusBar, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { appStyles } from './src/styles/app.styles';

import NativeAppVersion from './specs/NativeAppVersion';

export const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
};

const AppContent = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        appStyles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <Text>Nando's Restaurants</Text>
      <Text>{NativeAppVersion.getVersion()}</Text>
    </View>
  );
};
