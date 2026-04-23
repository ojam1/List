import { PixelRatio, StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';

import { Typeography } from './Typeography';

describe('Typeography', () => {
  const fontScaleSpy = jest
    .spyOn(PixelRatio, 'getFontScale')
    .mockReturnValue(1);

  afterAll(() => {
    fontScaleSpy.mockRestore();
  });

  it('renders text with the expected colour and size', () => {
    const { getByText } = render(<Typeography size="l">Hello</Typeography>);

    const style = StyleSheet.flatten(getByText('Hello').props.style);

    expect(style.color).toBe('#262626');
    expect(style.fontSize).toBe(24);
  });
});
