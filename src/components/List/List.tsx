import { memo, useCallback } from 'react';
import { FlatList, ListRenderItem, TouchableOpacity } from 'react-native';

import { Card } from '../Card/Card';
import type { Restaurant } from '../../types/app.types';

import { styles } from './List.styles';
import type { ItemListProps, ItemRowProps } from './List.types';

const ItemRow = memo(({ item, onPress }: ItemRowProps) => {
  const handlePress = useCallback(() => onPress(item.url), [item.url, onPress]);

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Card name={item.name} address={item.geo.address} />
    </TouchableOpacity>
  );
});

const keyExtractor = (item: Restaurant): string => item.name;

export const ItemList = ({ items }: ItemListProps) => {
  const renderItem: ListRenderItem<Restaurant> = useCallback(
    ({ item }) => (
      <ItemRow item={item} onPress={(url: string) => console.log(url)} />
    ),
    [],
  );

  return (
    <FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      removeClippedSubviews
      initialNumToRender={5}
      maxToRenderPerBatch={10}
      windowSize={5}
      showsVerticalScrollIndicator={false}
    />
  );
};
