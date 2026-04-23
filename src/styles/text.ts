import { TextStyle, PixelRatio } from 'react-native';

type Font = {
  fontSize: number;
  fontWeight: TextStyle['fontWeight'];
  lineHeight: number;
  color: string;
};

const getFont = (
  fontSize: number,
  fontWeight: TextStyle['fontWeight'],
  colour: string,
): Font => ({
  fontSize,
  fontWeight,
  lineHeight: fontSize * 1.3,
  color: colour,
});

export const fonts = (colour: string) => ({
  l: getFont(24 * PixelRatio.getFontScale(), 700, colour),
  m: getFont(20 * PixelRatio.getFontScale(), 600, colour),
  s: getFont(16 * PixelRatio.getFontScale(), 600, colour),
});
