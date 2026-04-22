import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { appStyles } from '../../styles/app.styles';

import { getAppVersion } from '../../utils/appVersion';

export const MainScreen = () => {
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
      <Text>{getAppVersion()}</Text>
    </View>
  );
};
