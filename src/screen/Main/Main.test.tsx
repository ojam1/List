import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { MainScreen } from './Main';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('react-native-webview', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: ({ source }: { source: { uri: string } }) => (
      <View testID="webview" accessibilityLabel={source.uri} />
    ),
  };
});

jest.mock('../../../specs/NativeAppVersion', () => ({
  __esModule: true,
  default: { getVersion: () => '1.0.0' },
}));

const mockRestaurant = {
  name: 'Aberdeen - Belmont Street',
  url: 'https://www.nandos.co.uk/eat/restaurants/aberdeen-belmont-street',
  geo: {
    address: {
      streetAddress: 'Unit 10, The Academy, Belmont St',
      addressLocality: 'Aberdeen, Aberdeen City',
      postalCode: 'AB10 1LB',
    },
  },
};

const mockResponse = {
  data: { restaurant: { items: [mockRestaurant] } },
};

const fetchSpy = jest.spyOn(globalThis, 'fetch');

describe('MainScreen', () => {
  beforeEach(() => {
    fetchSpy.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);
  });

  afterEach(() => fetchSpy.mockReset());
  afterAll(() => fetchSpy.mockRestore());

  it('opens the webview with the correct url when a restaurant is pressed', async () => {
    const { getByText, getByTestId, queryByTestId } = render(<MainScreen />);

    await waitFor(() => getByText('Aberdeen - Belmont Street'));

    expect(queryByTestId('webview')).toBeNull();

    fireEvent.press(getByText('Aberdeen - Belmont Street'));

    expect(getByTestId('webview').props.accessibilityLabel).toBe(
      mockRestaurant.url,
    );
  });

  it('closes the webview when the close button is pressed', async () => {
    const { getByText, getByTestId, queryByTestId } = render(<MainScreen />);

    await waitFor(() => getByText('Aberdeen - Belmont Street'));

    fireEvent.press(getByText('Aberdeen - Belmont Street'));
    expect(getByTestId('webview')).toBeTruthy();

    fireEvent.press(getByText('Close'));
    expect(queryByTestId('webview')).toBeNull();
  });
});
