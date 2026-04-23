import { View } from 'react-native';

import { styles } from './Card.styles';
import type { Props } from './Card.types';
import { Typeography } from '../Typeography/Typeography';

export const Card = ({ address, name }: Props) => {
  const { streetAddress, addressLocality, postalCode } = address;

  return (
    <View style={styles.container}>
      <Typeography size="l" style={styles.name}>
        {name}
      </Typeography>
      <Typeography size="m">{streetAddress}</Typeography>
      <Typeography size="m">{addressLocality}</Typeography>
      <Typeography size="m">{postalCode}</Typeography>
    </View>
  );
};
