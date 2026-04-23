import type { TextStyle } from 'react-native';
import type { ReactNode } from 'react';

export type TypeographyProps = {
  size: 's' | 'm' | 'l';
  children: ReactNode;
  style?: TextStyle
};
