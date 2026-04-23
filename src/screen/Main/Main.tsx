import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '../../components/Card/Card';
import { Typeography } from '../../components/Typeography/Typeography';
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
      <Typeography size="l">Nando's Restaurants</Typeography>
      <Typeography size="s">{`Version ${getAppVersion()}`}</Typeography>
      <Card title="Putney" description="24 Marconi Way\nSt Albans\nAL4 0JG" />
    </View>
  );
};
