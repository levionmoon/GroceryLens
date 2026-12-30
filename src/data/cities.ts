// City reference points adapted from GeoNames cities15000 and cities5000.
// https://download.geonames.org/export/dump/ • CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
import type { Point } from '../location/geo';

export const centres: Record<string, Point> = {
  'Nanaimo, BC': { latitude: 49.16638, longitude: -123.94003 },
  'Victoria, BC': { latitude: 48.4359, longitude: -123.35155 },
  'Vancouver, BC': { latitude: 49.24966, longitude: -123.11934 },
  'Burnaby, BC': { latitude: 49.26636, longitude: -122.95263 },
  'Surrey, BC': { latitude: 49.10635, longitude: -122.82509 },
  'Richmond, BC': { latitude: 49.17003, longitude: -123.13683 },
  'Kelowna, BC': { latitude: 49.88307, longitude: -119.48568 },
  'Abbotsford, BC': { latitude: 49.05798, longitude: -122.25257 },
  'Coquitlam, BC': { latitude: 49.2846, longitude: -122.78217 },
  'Calgary, AB': { latitude: 51.05011, longitude: -114.08529 },
  'Edmonton, AB': { latitude: 53.55014, longitude: -113.46871 },
  'Saskatoon, SK': { latitude: 52.13238, longitude: -106.66892 },
  'Regina, SK': { latitude: 50.45008, longitude: -104.6178 },
  'Winnipeg, MB': { latitude: 49.8844, longitude: -97.14704 },
  'Toronto, ON': { latitude: 43.65333, longitude: -79.38389 },
  'Ottawa, ON': { latitude: 45.41117, longitude: -75.69812 },
  'Mississauga, ON': { latitude: 43.5789, longitude: -79.6583 },
  'Hamilton, ON': { latitude: 43.25011, longitude: -79.84963 },
  'London, ON': { latitude: 42.98339, longitude: -81.23304 },
  'Montréal, QC': { latitude: 45.50884, longitude: -73.58781 },
  'Québec City, QC': { latitude: 46.81228, longitude: -71.21454 },
  'Halifax, NS': { latitude: 44.64269, longitude: -63.57688 },
  'Moncton, NB': { latitude: 46.09454, longitude: -64.7965 },
  'Charlottetown, PE': { latitude: 46.23459, longitude: -63.1256 },
  'St. John’s, NL': { latitude: 47.56494, longitude: -52.70931 },
  'Whitehorse, YT': { latitude: 60.71611, longitude: -135.05375 },
  'Yellowknife, NT': { latitude: 62.45411, longitude: -114.37248 },
  'Iqaluit, NU': { latitude: 63.74697, longitude: -68.51727 },
};

export const cities = Object.keys(centres);
