import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Action } from '../../components/Action';
import { Screen } from '../../components/Screen';
import { ThemedText } from '../../components/ThemedText';
import { byId, money, size } from '../../data/catalogue';
import { useShopping } from '../../state/Shopping';
import { clean, sameName, totals, type Item } from '../../state/list';
import { radius, space, touch, typography } from '../../theme/tokens';
import { useColors } from '../../theme/useColors';

const price = (id: string) => byId.get(id)?.offers[0]?.priceCents;

function ItemEditor({ item, close }: { item?: Item; close?: () => void }) {
  const { data, dispatch } = useShopping();
  const [value, setValue] = useState(item?.name ?? '');
  const colors = useColors();
  const name = clean(value);
  const duplicate = data.items.some(i => i.id !== item?.id && i.name && sameName(i.name, name));

  function submit() {
    if (duplicate || !name) return;
    dispatch({ type: 'custom', id: item?.id ?? 'custom-' + Date.now(), name });
    setValue('');
    Keyboard.dismiss();
    close?.();
  }

  return (
    <View style={{ gap: space.xs }}>
      <TextInput
        accessibilityLabel={item ? 'Edit custom item' : 'New custom item'}
        placeholder="Custom item"
        placeholderTextColor={colors.secondary}
        autoFocus={!!item}
        maxLength={100}
        returnKeyType="done"
        value={value}
        onChangeText={setValue}
        onSubmitEditing={submit}
        style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
      />
      {duplicate && <ThemedText accessibilityRole="alert">Already on your list.</ThemedText>}
      <View style={styles.controls}>
        {close && <Action label="Cancel" onPress={close} />}
        <Action
          label={item ? 'Save changes' : 'Add custom item'}
          icon={item ? 'check' : 'plus'}
          disabled={!name || duplicate}
          onPress={submit}
        />
      </View>
    </View>
  );
}

function ListRow({ item }: { item: Item }) {
  const { dispatch } = useShopping();
  const colors = useColors();
  const [editing, setEditing] = useState(false);
  const { id, quantity, done } = item;
  const product = item.productId ? byId.get(item.productId) : undefined;
  const title = product
    ? [product.brand === 'Fresh produce' ? '' : product.brand, product.name].filter(Boolean).join(' ')
    : item.name;
  const detail = product ? [size(product), product.variant].join(' · ') : '';
  const label = [title, detail].filter(Boolean).join(', ');
  const cents = product?.offers[0]?.priceCents;
  return (
    <View style={[styles.row, { borderColor: colors.divider }]}>
      {editing ? <ItemEditor item={item} close={() => setEditing(false)} /> : (
        <>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: done }}
            accessibilityLabel={label}
            onPress={() => dispatch({ type: 'check', id })}
            style={styles.check}
          >
            <Icon name={done ? 'checkbox-marked-circle' : 'checkbox-blank-circle-outline'}
              size={26} color={done ? colors.savings : colors.primary} />
            <View style={{ flex: 1, gap: space.xs }}>
              <ThemedText variant="button" style={{ textDecorationLine: done ? 'line-through' : 'none' }}>
                {title}
              </ThemedText>
              {!!detail && <ThemedText variant="detail" tone="secondary">{detail}</ThemedText>}
            </View>
          </Pressable>
          <ThemedText variant="detail" tone="secondary">
            {cents === undefined ? 'No price · excluded from estimate' :
              `${money(cents)} × ${quantity} = ${money(cents * quantity)} · Sample CAD`}
          </ThemedText>
          <View style={styles.controls}>
            <Action iconOnly icon="minus" label={'Decrease quantity for ' + label} disabled={quantity === 1}
              onPress={() => dispatch({ type: 'quantity', id, delta: -1 })} />
            <ThemedText accessibilityLabel={'Quantity ' + quantity}>{quantity}</ThemedText>
            <Action iconOnly icon="plus" label={'Increase quantity for ' + label} disabled={quantity === 999}
              onPress={() => dispatch({ type: 'quantity', id, delta: 1 })} />
            {item.name && <Action iconOnly icon="pencil-outline" label={'Edit ' + label} onPress={() => setEditing(true)} />}
            <Action iconOnly icon="trash-can-outline" label={'Remove ' + label} onPress={() => dispatch({ type: 'remove', id })} />
          </View>
        </>
      )}
    </View>
  );
}

export default function ShoppingList() {
  const { data, removed, dispatch } = useShopping();
  const colors = useColors();
  const { cents, quantity, done, unknown } = totals(data.items, price);
  return (
    <Screen footer={removed.length > 0 && (
      <View style={{ backgroundColor: colors.tint }}>
        <Action label={`Undo removal (${removed.length})`} icon="undo" onPress={() => dispatch({ type: 'undo' })} />
      </View>
    )}>
      <View style={{ gap: space.md }}>
        <ThemedText variant="brand" accessibilityRole="header">Shopping List</ThemedText>
        {quantity ? (
          <View style={[styles.summary, { backgroundColor: colors.tint }]}>
            <ThemedText variant="button">{done} of {quantity} checked</ThemedText>
            <ThemedText variant="heading">{quantity === unknown ? 'No priced items' : money(cents) + ' CAD'}</ThemedText>
            <ThemedText variant="detail">Sample estimate using the lowest price per product, including checked items.</ThemedText>
            {unknown > 0 && <ThemedText variant="detail">{unknown} without a price excluded.</ThemedText>}
          </View>
        ) : (
          <ThemedText tone="secondary">Add a product from Home or Saved, or type your own grocery item below.</ThemedText>
        )}
        <ItemEditor />
      </View>
      {data.items.map(item => <ListRow key={item.id} item={item} />)}
      {done > 0 && <Action label="Clear completed" onPress={() => dispatch({ type: 'clear' })} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { gap: space.sm, paddingVertical: space.sm, borderTopWidth: 1 },
  controls: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' },
  check: { minHeight: touch.minimum, flexDirection: 'row', gap: space.sm, alignItems: 'center' },
  summary: { padding: space.md, gap: space.sm, borderRadius: radius.control },
  input: {
    ...typography.body, minHeight: touch.minimum, borderWidth: 1,
    borderRadius: radius.control, paddingHorizontal: space.md, paddingVertical: space.sm,
  },
});
