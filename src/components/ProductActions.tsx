import { View } from 'react-native';
import { useShopping } from '../state/Shopping';
import { Action } from './Action';
import { PrimaryButton } from './PrimaryButton';

export function ProductActions({ id, compact }: { id: string; compact?: boolean }) {
  const { data, dispatch } = useShopping();
  const saved = data.saved.includes(id);
  const added = data.items.some(i => i.productId === id);
  const add = () => dispatch({ type: 'add', id });
  return (
    <View style={compact ? { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' } : undefined}>
      {compact ? (
        <Action icon={added ? 'check' : 'plus'} label={added ? 'On list' : 'Add to list'} disabled={added} onPress={add} />
      ) : (
        <PrimaryButton label={added ? 'On shopping list' : 'Add to Shopping List'} disabled={added} onPress={add} />
      )}
      <Action
        icon={saved ? 'bookmark' : 'bookmark-outline'}
        label={saved ? 'Unsave' : 'Save product'}
        onPress={() => dispatch({ type: 'save', id })}
      />
    </View>
  );
}
