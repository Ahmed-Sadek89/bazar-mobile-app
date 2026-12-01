import { useMemo, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { countryCodes } from 'react-native-country-codes-picker';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

export type Country = {
  code: string;
  dial_code: string;
  flag: string;
  name: string;
  aliases: string[];
};

const COUNTRY_ALIASES: Record<string, string[]> = {
  SA: ['ksa', 'kingdom of saudi arabia'],
  US: ['usa', 'u.s.a.', 'america'],
};

export const getCountryFlag = (countryCode: string) =>
  countryCode
    .toUpperCase()
    .replace(/[A-Z]/g, (letter) => String.fromCodePoint(127397 + letter.charCodeAt(0)));

const COUNTRIES: Country[] = (countryCodes as any[]).map((c) => ({
  code: c.code,
  dial_code: c.dial_code,
  // The package's bundled flag strings are incorrectly encoded on some platforms.
  flag: getCountryFlag(c.code),
  name: c.name?.en ?? c.code,
  aliases: COUNTRY_ALIASES[c.code] ?? [],
}));

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (country: Country) => void;
};

export const CountryPickerDialog = ({ open, onOpenChange, onSelect }: Props) => {
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '');
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dial_code.replace('+', '').includes(q) ||
        c.aliases.some((alias) => alias.includes(q))
    );
  }, [query]);

  const handleOpenChange = (next: boolean) => {
    if (!next) setQuery(''); // reset search when closing
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="h-[520px] w-[96%] max-w-[640px] p-5">
        <DialogHeader>
          <DialogTitle>Select country</DialogTitle>
        </DialogHeader>

        <View className="flex-1   gap-y-4 " >
          <Input
            value={query}
            onChangeText={setQuery}
            placeholder="Search country or code"
            autoCorrect={false}
            className="w-full"
          />

          <FlatList
            className="flex-1 w-full"
            data={data}
            keyExtractor={(item) => item.code}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentContainerStyle={{ paddingBottom: 8 }}
            ListEmptyComponent={
              <Text className="py-6 text-center text-gray-500">No country found</Text>
            }
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  onSelect(item);
                  handleOpenChange(false);
                }}
                className="flex-row items-center gap-x-3 border-b border-gray-100 py-3 w-full active:bg-gray-50">
                <Text className="text-xl">{item.flag}</Text>
                <Text className="flex-1 text-gray-900" numberOfLines={1}>
                  {item.name}
                </Text>
                <Text className="text-gray-500">{item.dial_code}</Text>
              </Pressable>
            )}
          />
        </View>
      </DialogContent>
    </Dialog>
  );
};
