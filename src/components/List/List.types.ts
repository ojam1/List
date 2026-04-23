import type { Restaurant } from '../../types/app.types';

export type ItemListProps = {
  items: Restaurant[];
};

export type ItemRowProps = {
  item: Restaurant;
  onPress: (url: string) => void;
};
