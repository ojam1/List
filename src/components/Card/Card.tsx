import { Text, View } from 'react-native';

import { styles } from './Card.styles';
import type { Props } from './Card.types';

export const Card = ({ description, title }: Props) => (
  <View style={styles.container}>
    <Text>{title}</Text>
    <Text>{description}</Text>
  </View>
);
