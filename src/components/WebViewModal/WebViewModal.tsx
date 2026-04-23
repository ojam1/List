import { Modal, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

import { Typeography } from '../Typeography/Typeography';

import { styles } from './WebViewModal.styles';
import type { Props } from './WebViewModal.types';

export const WebViewModal = ({ close, url, visible }: Props) => {
  const { top, bottom } = useSafeAreaInsets();

  return (
    <Modal visible={visible} animationType="slide">
      <View
        style={[styles.container, { paddingTop: top, paddingBottom: bottom }]}
      >
        <TouchableOpacity style={styles.closeButton} onPress={close}>
          <Typeography size="m">Close</Typeography>
        </TouchableOpacity>
        <WebView source={{ uri: url }} style={styles.webView} />
      </View>
    </Modal>
  );
};
