import type { Store } from '../location/geo';

// Contains information licenced under the Open Government Licence – Nanaimo.
// https://www.nanaimo.ca/your-government/maps-data/open-data-catalogue/open-data-catalogue-licence
// Coordinates are civic address points (WGS84), not mall parcel centroids or entrances.
function nanaimo(
  licence: number, retailerId: string, name: string, streetAddress: string,
  postalCode: string, pointId: number, latitude: number, longitude: number,
): Store {
  return {
    id: 'bc-nanaimo-' + licence, retailerId, name, streetAddress, postalCode,
    city: 'Nanaimo', province: 'BC', latitude, longitude,
    verification: 'verified', verifiedOn: '2026-12-30',
    sourceReference: 'https://www.nanaimo.ca/business_report/bus_details.aspx?licence=' + licence,
    coordinateSource: 'https://nanmap.nanaimo.ca/arcgis/rest/services/NanMap/Points/MapServer/0/' + pointId,
  };
}

export const stores: readonly Store[] = [
  nanaimo(107198, 'walmart', 'Walmart Supercentre #3059', '6801 Island Highway N',
    'V9T 4T7', 1202, 49.23776597, -124.05199327),
  nanaimo(115020, 'superstore', 'Real Canadian Superstore', '6435 Metral Drive',
    'V9T 2L9', 12056, 49.23057270, -124.04521010),
  nanaimo(105199, 'costco', 'Costco Wholesale #155', '6700 Island Highway N',
    'V9V 1K8', 11637, 49.23683987, -124.04456240),
  nanaimo(116253, 'save-on-foods', 'Save-On-Foods Woodgrove', '6901 Island Highway N',
    'V9T 4T7', 17211, 49.23930781, -124.05349528),
  nanaimo(100395, 'thrifty', 'Thrifty Foods Port Place', '1-650 Terminal Avenue',
    'V9R 5E2', 6785, 49.16462058, -123.93294744),
  nanaimo(112329, 'thrifty', 'Thrifty Foods #16', '5801 Turner Road',
    'V9T 6L8', 12119, 49.22380345, -124.03560940),
  nanaimo(124182, 'country-grocer', 'Country Grocer', '1800 Dufferin Crescent',
    'V9S 0A9', 30682, 49.18421903, -123.98414381),
  nanaimo(120755, 'country-grocer', 'Country Grocer', '72 Twelfth Street',
    'V9R 6R6', 29778, 49.12903984, -123.92275901),
  nanaimo(133476, 'quality-foods', 'Quality Foods Bowen Road', '7-2220 Bowen Road',
    'V9S 1H9', 20211, 49.19320430, -123.99237430),
  nanaimo(133478, 'quality-foods', 'Quality Foods Harewood', '867 Bruce Avenue',
    'V9R 4A1', 29447, 49.14472965, -123.95114742),
  nanaimo(133474, 'save-on-foods', 'Save-On-Foods #951', '3200 Island Highway N',
    'V9T 1W1', 3378, 49.20513485, -124.00555083),
  nanaimo(125347, 'save-on-foods', 'Save-On-Foods', '130-2000 Island Highway N',
    'V9S 5W3', 15901, 49.19095242, -123.96813104),
];
