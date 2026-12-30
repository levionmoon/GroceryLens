# GroceryLens development log

## Current status

The Expo starter is in place. No GroceryLens screens, recognition features or retailer integrations have been built. The starter launched successfully on a physical iPhone through Expo Go. Physical Android testing remains pending and does not block initial UI development.

## Completed milestones

- Verified the starter on a physical iPhone using Expo Go.
- Established the Expo SDK 58 starter with strict TypeScript and a committed npm lockfile.
- Initial environment inspection found no missing dependencies. TypeScript passed and Expo Doctor passed 20 of 20 checks.
- Documented the product requirements, [development guidelines](AGENTS.md) and [local setup](README.md).

## Next development task

Begin the Home screen and test it on the iPhone using Expo Go. Track physical Android testing separately.

## Pending milestones

1. Test on a physical Android phone using Expo Go and configure ESLint for repeatable code checks.
2. Set up Expo Router, system appearance and the four tabs. Build and test Home first.
3. Add manual search, barcode scanning and photo recognition one input method at a time. Verify uncertain matches with the shopper.
4. Connect authorized store and flyer sources. Validate exact comparisons, offer eligibility and price freshness.
5. Add flyer browsing, potential price matches, shopping lists and favourites. Defer price drop alerts to a later release.

## Known issues from the initial inspection

- **Android** — Device testing is outstanding. The Android SDK was absent from its usual location and the adb device tool was unavailable on the command path.
- **iOS simulator** — The smoke check stopped before launch because Xcode's simctl simulator tool was unavailable. Install or select full Xcode for simulator testing.
- **Linting** — ESLint setup is pending. Expo lint automatically installed tooling during inspection. Those changes were reverted. Plan an explicit setup task.
- **Dependency audit** — npm reported three moderate findings along one dependency chain, Expo 58.1.5 → @expo/fingerprint 0.22.0 → minimatch 10.2.6. Two advisories cover [excessive resource use](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [incorrect pattern escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4). The proposed forced fix would downgrade Expo to 52.0.49. No fix was applied. Recheck for a compatible patch before changing versions.
- **Configuration** — Appearance is currently fixed to light. Expo Router is absent. Android package and iOS bundle identifiers remain unset for native builds.
- **Licence** — The existing MIT licence credits Expo. Review licensing for original commercial code before distribution while preserving applicable notices.

## Technical decisions

- Keep the locked versions and strict TypeScript to catch mistakes early. Use Expo Router under `src/app/` when navigation begins. Let Expo generate native projects.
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
