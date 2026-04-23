import type { Restaurant } from '../../types/app.types';

export type ItemListProps = {
  items: Restaurant[];
  onPress: (url: string) => void;
};

export type ItemRowProps = {
  item: Restaurant;
  onPress: (url: string) => void;
};
