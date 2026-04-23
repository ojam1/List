import { renderHook, waitFor } from '@testing-library/react-native';

import { useRestaurants } from './useRestaurants';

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

describe('useRestaurants', () => {
  afterEach(() => {
    fetchSpy.mockReset();
  });

  afterAll(() => {
    fetchSpy.mockRestore();
  });

  it('returns loading state initially', () => {
    fetchSpy.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useRestaurants());

    expect(result.current.status).toBe('loading');
  });

  it('returns restaurants on success', async () => {
    fetchSpy.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    const { result } = renderHook(() => useRestaurants());

    await waitFor(() => expect(result.current.status).toBe('success'));

    if (result.current.status === 'success') {
      expect(result.current.restaurants).toEqual([mockRestaurant]);
    }
  });

  it('returns error on non-ok response', async () => {
    fetchSpy.mockResolvedValue({ ok: false, status: 500 } as Response);

    const { result } = renderHook(() => useRestaurants());

    await waitFor(() => expect(result.current.status).toBe('error'));

    if (result.current.status === 'error') {
      expect(result.current.error).toBe('HTTP 500');
    }
  });

  it('returns error on network failure', async () => {
    fetchSpy.mockRejectedValue(new Error('Network Error'));

    const { result } = renderHook(() => useRestaurants());

    await waitFor(() => expect(result.current.status).toBe('error'));

    if (result.current.status === 'error') {
      expect(result.current.error).toBe('Network Error');
    }
  });
});
