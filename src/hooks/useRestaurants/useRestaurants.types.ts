import type { Restaurant } from '../../types/app.types';

export type State =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; restaurants: Restaurant[] };

export type Data = { data: { restaurant: { items: Restaurant[] } } };
