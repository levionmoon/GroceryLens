# GroceryLens development log

## Current status

Phase 3A replaces the welcome screen with Home and four Expo Router tabs. Home searches six illustrative CAD offers. Sample city selection lasts for the session and does not verify location or affect prices. The scanner only explains its unavailability. Flyers, Shopping List and Saved show availability messages.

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

- Implemented Home, sample search, city selection and the four tab routes.
- Configured Expo ESLint and added shared theme tokens, Screen, ThemedText, PrimaryButton and a temporary WelcomeScreen.
- Verified the starter on a physical iPhone using Expo Go.
- Established the Expo SDK 58 starter with strict TypeScript and a committed npm lockfile.
- Initial environment inspection found no missing dependencies. TypeScript passed and Expo Doctor passed 20 of 20 checks.
- Documented the product requirements, [development guidelines](AGENTS.md) and [local setup](README.md).

## Next development task

Continue iPhone checks in Expo Go. Check both themes, larger text, VoiceOver, scrolling, keyboard dismissal and tab switching. Confirm the query and city survive tab changes and that tapping the scanner shows only its availability notice.

## Pending milestones

1. Test Home on a physical Android phone and measure performance on supported devices. Test disabled and loading states separately, including repeated taps.
2. Verify tab behaviour and accessibility on both platforms.
3. Add real catalogue search, barcode scanning and photo recognition one input method at a time. Verify uncertain matches with the shopper.
4. Connect authorized store and flyer sources. Validate exact comparisons, offer eligibility and price freshness.
5. Add flyer browsing, potential price matches, shopping lists and favourites. Defer price drop alerts to a later release.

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
