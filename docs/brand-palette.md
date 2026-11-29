# Recorda brand palette

Decided 27 Nov 2026. The app leads: the website (recorda.io) uses the same palette.

Everything is one indigo family, plus iOS system colours for ratings and standard iOS neutrals. Teal (`#154051`) and the old Wix purples are retired.

## Colours

| Token | Light | Dark | Used for | Contrast |
|---|---|---|---|---|
| Brand indigo (`BrandStyle.tint`) | `#5B45C8` | `#7560E8` | Filled buttons, toggles, selected tab, selected chip, cluster pins | White text 6.7:1 light, 4.6:1 dark |
| Brand indigo text (new) | `#5B45C8` | `#9A8CF5` | Indigo text and icons on backgrounds (Explore icons, Settings icons, map controls) | 6.0:1 on `#F2F2F7`; 6.0:1 on `#1C1C1E` |
| Header indigo (replaces `BrandStyle.teal`) | `#2B2272` | `#352A8C` | Home, Records and Profile banners and nav bar, Map logo pill | White text 13.3:1 light, 11.3:1 dark |
| Header subtitle | `#D6D0F5` | `#D6D0F5` | Second line in banners (tagline, record count) | 9.0:1 light, 7.6:1 dark |
| Tint background (`BrandStyle.background`) | indigo 12% | indigo 22% | Icon tiles, selected chip fill | n/a |

### Ratings (system colours, unchanged except Bookmark)

| Rating | SwiftUI | Light | Dark |
|---|---|---|---|
| Good | `.green` | `#34C759` | `#30D158` |
| OK | `.orange` | `#FF9500` | `#FF9F0A` |
| Bad | `.red` | `#FF3B30` | `#FF453A` |
| Bookmark | `.cyan` (was `.blue`) | `#32ADE6` | `#64D2FF` |

Bookmark moves from system blue to system cyan because blue (`#007AFF`) sits too close to brand indigo (1.7:1 apart) to tell them apart at a glance. Like all the iOS system rating colours, cyan is under 3:1 on white, so each rating also has its own symbol (thumbs up, hand, thumbs down, bookmark) and colour is never the only signal.

### Neutrals

Standard iOS semantic colours: `systemGroupedBackground`, `secondarySystemGroupedBackground`, `label`, `secondaryLabel`, `separator`. No custom greys.

## Rules

- Header indigo is only for banners and the bar above them. Never use it for buttons.
- Brand indigo is never placed on header indigo (only 2.0:1). Controls on a banner are white: the Records "+" is a white circle with a header-indigo plus.
- In dark mode, indigo text and icons use `#9A8CF5`. `#7560E8` is only for filled shapes with white on them (it is 3.7:1 as text on `#1C1C1E`).
- System blue is not used in the app's own controls. The Map recenter button is brand indigo.
- Titles in banners use Montserrat Alternates Bold (`BrandStyle.titleFont`); everything else uses the system font.
