import { useEffect, useState } from 'react';

import type { Data, State } from './useRestaurants.types';

const URL =
  'https://storage.googleapis.com/nandos-engineering-public/coding-challenge-rn/restaurantlist.json';

export const useRestaurants = (): State => {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    fetch(URL)
      .then(result => {
        if (!result.ok) throw new Error(`HTTP ${result.status}`);
        return result.json();
      })
      .then((json: Data) => {
        if (!cancelled) {
          setState({
            status: 'success',
            restaurants: json.data.restaurant.items,
          });
        }
      })
      .catch((error: Error) => {
        if (!cancelled) {
          setState({ status: 'error', error: error.message });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};
