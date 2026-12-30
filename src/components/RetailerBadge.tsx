import { memo } from 'react';
import { Image, Text, View } from 'react-native';

type Brand = { initials: string; background: string; logo?: { asset: number; source: string; rights: string } };
const brands: Record<string, Brand> = {
  walmart: { initials: 'WM', background: '#225388' },
  superstore: { initials: 'SS', background: '#2D4878' },
  costco: { initials: 'CO', background: '#95344C' },
  'save-on-foods': { initials: 'SO', background: '#18634E' },
  thrifty: { initials: 'TF', background: '#405785' },
  'country-grocer': { initials: 'CG', background: '#804530' },
  'quality-foods': { initials: 'QF', background: '#624585' },
  'no-frills': { initials: 'NF', background: '#745414' },
};

// Each badge has an adjacent name or a labelled map marker.
export const RetailerBadge = memo(function RetailerBadge({ retailer }: { retailer: string }) {
  const key = retailer.toLowerCase().replace(/\s+/g, '-');
  const brand = brands[key] ?? { initials: retailer.slice(0, 2).toUpperCase(), background: '#24558A' };
  return (
    <View collapsable={false} accessible={false} style={{
      backgroundColor: brand.background, alignItems: 'center', justifyContent: 'center',
      borderColor: '#FFFFFF', borderWidth: 2, borderRadius: 12, width: 36, height: 36,
    }}>
      {brand.logo ? <Image source={brand.logo.asset} style={{ width: 26, height: 26 }} /> :
        <Text allowFontScaling={false} style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>
          {brand.initials}
        </Text>}
    </View>
  );
});
