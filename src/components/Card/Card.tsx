import { View } from 'react-native';

import { styles } from './Card.styles';
import type { Props } from './Card.types';
import { Typeography } from '../Typeography/Typeography';

export const Card = ({ address, name }: Props) => {
  const { addressLine1, addressLine2, addressLine3 } = address;

  return (
    <View style={styles.container}>
      <Typeography size="l" style={styles.name}>
        {name}
      </Typeography>
      <Typeography size="m">{addressLine1}</Typeography>
      <Typeography size="m">{addressLine2}</Typeography>
      <Typeography size="m">{addressLine3}</Typeography>
    </View>
  );
};
