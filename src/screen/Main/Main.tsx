import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '../../components/Card/Card';
import { Typeography } from '../../components/Typeography/Typeography';
import { appStyles } from '../../styles/app.styles';
import { getAppVersion } from '../../utils/appVersion';
import { styles } from './Main.styles';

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
      <Typeography size="l" style={styles.header}>
        Nando's Restaurants
      </Typeography>
      <Typeography size="s">{`Version ${getAppVersion()}`}</Typeography>
      <Card
        name="Putney"
        address={{
          addressLine1: '24 Marconi Way',
          addressLine2: 'St Albans',
          addressLine3: 'AL4 0JG',
        }}
      />
    </View>
  );
};
