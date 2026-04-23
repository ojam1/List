import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Typeography } from '../../components/Typeography/Typeography';
import { ItemList } from '../../components/List/List';
import { WebViewModal } from '../../components/WebViewModal/WebViewModal';
import { useRestaurants } from '../../hooks/useRestaurants/useRestaurants';
import { appStyles } from '../../styles/app.styles';
import { getAppVersion } from '../../utils/appVersion';

import { styles } from './Main.styles';

export const MainScreen = () => {
  const [visible, setVisible] = useState(false);
  const [currentURL, setCurrentURL] = useState('');
  const { bottom, top } = useSafeAreaInsets();
  const state = useRestaurants();

  return (
    <View
      style={[
        appStyles.container,
        {
          paddingTop: top,
          paddingBottom: bottom,
        },
      ]}
    >
      <Typeography size="l" style={styles.header}>
        Nando's Restaurants
      </Typeography>
      <Typeography size="s">{`Version ${getAppVersion()}`}</Typeography>
      {state.status === 'loading' && <ActivityIndicator />}
      {state.status === 'error' && (
        <Typeography size="m">{state.error}</Typeography>
      )}
      {state.status === 'success' && (
        <ItemList
          items={state.restaurants}
          onPress={url => {
            setCurrentURL(url);
            setVisible(true);
          }}
        />
      )}
      <WebViewModal
        visible={visible}
        close={() => setVisible(false)}
        url={currentURL}
      />
    </View>
  );
};
