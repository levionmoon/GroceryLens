# GroceryLens development log

## Current status

Phase 3B was pushed to master at `1f66b57` after owner review. Phase 4A was reviewed on iPhone. All prices remain illustrative CAD amounts. No verified stores, live prices, scanning or flyers are connected.

## Phase 4A implementation and verification

- The shopping area screen supports city search, tapping the map, dragging the centre pin and a 2, 5, 10, 15, 25 or 50 km straight-line radius. Default is 10 km. Only Apply changes the shopping preference. Cancel cannot reverse a device permission decision.
- Foreground detection uses a one-time balanced accuracy fix. Only an explicit current-location request may prompt. Automatic mode checks existing permission at startup and when returning to the foreground, with a five-minute cooldown. City lookup may fail or be approximate. Manual mode does not refresh.
- Version 1 storage accepts the previous city-only format as manual. An applied area stores mode and radius. Only manual selections retain a centre rounded to three decimal places. Automatic fixes remain in memory. No location history or analytics are added.
- The [GeoNames dataset](https://download.geonames.org/export/dump/) supplied reference points for the existing 28 cities, adapted from cities15000 and cities5000 under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). These are city reference points, not store addresses.
- Expo Go includes both packages. The native default on iOS uses Apple Maps. Before a standalone Android release, follow [Expo’s Google Maps setup](https://docs.expo.dev/versions/v58.0.0/sdk/map-view/) for a restricted key and package/signing credentials. Review provider costs before enabling services. No key was added.
- Shopping list rows now separate name and brand from package and variant. Controls, totals and undo remain in place.
- TypeScript, both lint commands, Expo Doctor (20/20) and 20 automated tests passed. Tests use simulated location inputs. Development and production bundles compiled for Android and iOS. Expo config inspection showed only foreground location permissions. Device launch checks stopped at missing simctl and adb. The owner confirmed iPhone map rendering, visual radius changes at 2 and 10 km, the applied radius on Home and working product search. There were no verified stores to filter. GPS permission scenarios, restart persistence, accessibility and Android remain unverified.

## Phase 3B verification

- Strict TypeScript, ESLint and Expo Doctor (20/20) passed. Both Android and iOS development and production bundles compiled. Simulator smoke checks stopped at device startup due to missing simctl and adb.
- All 13 automated tests passed with `node --test tests/*.mjs` on Node 26. Coverage includes multi-term search, units, exact offer grouping, savings, list operations, estimates, validation and write failures.
- The owner confirmed satisfactory catalogue branding, product details and comparisons, list quantity controls, checking and deleting items, saving and unsaving, manual city selection and general interaction smoothness on iPhone. Restart persistence, accessibility, Android and measured performance remain unverified.

## Phase 3B implementation notes

- The 30 products and 42 sample offers join by stable product ID. Search can display a matching retailer. Details always sort all sample offers for that exact identity. Savings compare the lowest and highest sample offer. Unit prices round to cents for display.
- The list uses the lowest sample price per product and includes checked units until cleared. Custom items have no price and are excluded. Undo restores the most recent removal or cleared batch during the current session.
- AsyncStorage 2.2.0 stores a versioned list, saved IDs and city. Startup validates before rendering the shopping session. Invalid or unsupported data blocks loading with a retry option and is left intact. Future schema or catalogue ID changes require migration. Failed writes show a retry prompt.

## Phase 3A verification

- Strict TypeScript, Expo lint, project ESLint and Expo Doctor (20/20) passed. Five search tests passed with `node --test tests/search.test.mjs`, including clearing, no results, optional brands and package units.
- Both development and production bundles compiled for iOS and Android. Restart Metro after the Router entry change with `npm start -- --clear`. The old server could not resolve the new route directory.
- Simulator checks stopped at device startup because simctl and adb were unavailable. The owner tested on iPhone and found search, sample city selection, price alignment and interaction smoothness satisfactory. Android, accessibility and measured performance remain unverified.
- Tab labels use a limited text scale and a two-line Shopping List label on compact layouts. Check readability on small devices. Product rows stack at larger text sizes.

## Phase 2 verification

- The owner confirmed light and dark rendering, automatic system appearance switching, “Show a shopping tip” and “Back to welcome”. The owner approved the colours and typography.
- Strict TypeScript, ESLint (`npm run lint`) and Expo Doctor (20/20) passed. Both iOS and Android JavaScript bundles compiled.
- Calculated contrast across both palettes was at least 5.18:1 for text, 6.59:1 for button labels and 3.60:1 for borders on the intended backgrounds.
- Both simulator checks stopped at device startup because the tools listed below were unavailable. Android device testing, accessibility font scaling and performance remain unverified.

## Completed milestones

- Implemented sample catalogue search, product comparisons, list editing, Saved, city search and local storage.
- Implemented Home, sample search, city selection and the four tab routes.
- Configured Expo ESLint and added shared theme tokens, Screen, ThemedText, PrimaryButton and a temporary WelcomeScreen.
- Verified the starter on a physical iPhone using Expo Go.
- Established the Expo SDK 58 starter with strict TypeScript and a committed npm lockfile.
- Initial environment inspection found no missing dependencies. TypeScript passed and Expo Doctor passed 20 of 20 checks.
- Documented the product requirements, [development guidelines](AGENTS.md) and [local setup](README.md).

## Next development task

Review Phase 4A on iPhone in Expo Go. Verify the previous city and list survive, test manual selection without location permission, compare Cancel with Apply and restart. Test approximate access, denial, disabled services and returning after five minutes. Check map and circle gestures, large text, VoiceOver, both themes and shopping list controls.

## Pending milestones

1. Test Home on a physical Android phone and measure performance on supported devices. Test disabled and loading states separately, including repeated taps.
2. Verify tab behaviour and accessibility on both platforms.
3. Add real catalogue search, barcode scanning and photo recognition one input method at a time. Verify uncertain matches with the shopper.
4. Connect authorized store and flyer sources. Validate exact comparisons, offer eligibility and price freshness.
5. Add flyer browsing and potential price matching opportunities. Defer price drop alerts to a later release.

## Known issues and constraints

- **Android** — Device testing is outstanding. The Android SDK was absent from its usual location and the adb device tool was unavailable on the command path.
- **iOS simulator** — The smoke check stopped before launch because Xcode's simctl simulator tool was unavailable. Install or select full Xcode for simulator testing.
- **Dependency audit** — npm reported three moderate findings along one dependency chain, Expo 58.1.5 → @expo/fingerprint 0.22.0 → minimatch 10.2.6. Two advisories cover [excessive resource use](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [incorrect pattern escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4). The proposed forced fix would downgrade Expo to 52.0.49. No fix was applied. Recheck for a compatible patch before changing versions.
- **Configuration** — Android package and iOS bundle identifiers remain unset for native builds.
- **Licence** — The existing MIT licence credits Expo. Review licensing for original commercial code before distribution while preserving applicable notices.

## Technical decisions

- Keep the locked versions and strict TypeScript to catch mistakes early. Expo Router JavaScript tabs under `src/app/` use React Navigation bottom tabs. The react-dom override keeps Router’s indirect dependency aligned with React 19.3.0. Let Expo generate native projects.
- Use free tools where possible. Review pricing and authorization before selecting data providers.
- Compare only verified exact products. Show store, CAD price, freshness and offer type so shoppers can judge whether a deal applies.

## Testing checklist

Use this checklist for each relevant change. Record actual results, including skipped checks and blockers, alongside the milestone.

- [ ] Run typecheck and lint as described in AGENTS.md. Run Expo Doctor after dependency or configuration changes.
- [ ] Verify startup and changed flows on Android and iOS. Check performance on older supported devices.
- [ ] Check light and dark appearance, larger text, contrast, touch targets and repeated taps.
- [ ] Test loading, empty, offline, permission denial, error and retry states.
- [ ] Reject mismatched sizes, counts and variations. Confirm uncertain scans.
- [ ] Verify store, CAD amount, freshness, promotion and membership conditions. Keep sample prices clearly labelled.
- [ ] Check that logs and tracked files contain no credentials or sensitive customer data.
