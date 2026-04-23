import { Text } from 'react-native';

import type { TypeographyProps } from './Typeography.types';

import { fonts } from '../../styles/text';

export const Typeography = ({ children, size, style }: TypeographyProps) => {
  return <Text style={[fonts('#262626')[size], style]}>{children}</Text>;
};
