# At Home Cards

Custom Lovelace cards for Home Assistant, adapted from the [HAD dashboard](https://github.com/SamerBerjawi/had-homeassistantdashboard): HAD's overview widgets, room tiles, entity tiles and whole pages, plus an **At Home** dashboard that builds itself from your home.

![Overview](https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/desktop-overview.png)

| Rooms | Energy | Security |
| --- | --- | --- |
| ![Rooms](https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/desktop-rooms.png) | ![Energy](https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/desktop-energy.png) | ![Security](https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/desktop-security.png) |

| Overview on a phone | Rooms on a phone | Energy on a phone |
| --- | --- | --- |
| <img src="https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/mobile-overview.png" width="260" alt="Overview on a phone"> | <img src="https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/mobile-rooms.png" width="260" alt="Rooms on a phone"> | <img src="https://raw.githubusercontent.com/SamerBerjawi/at-home-cards/main/images/mobile-energy.png" width="260" alt="Energy on a phone"> |

## Install

1. In Home Assistant 2026.11 or later, open **Settings → Marketplace → Add from link** and connect GitHub if prompted.
2. Enter `SamerBerjawi/at-home-cards` and choose **Dashboard** if asked for a type.
3. Open **At Home Cards**, select **Install**, then reload Home Assistant in your browser.
4. Create the **At Home** dashboard (below), or edit any dashboard, select **Add card** and search for **At Home**.

If you manage dashboard resources in YAML, add the JavaScript module URL shown by Marketplace during installation.

The cards run in Home Assistant using its current session. Settings you change inside a card (room appearance, photos, page options) are saved to your Home Assistant user, so they follow you to every device and the Companion app.

## At Home dashboard

Open **Settings → Dashboards → Add dashboard** and choose **At Home**. The dashboard has:

- **Overview**: HAD's sections (Rooms, Climate, People, Lights, Security, Energy, Media and more) with only the cards your home can use.
- **Rooms**: a room tile per area, grouped by floor. Each room opens its own view with the whole HAD Room page.
- **Pages**: Energy, Security, Media, Mobility, Health, Vacuums, System and Network, each added only when your home has what it needs (HA Energy set up, an alarm or lock, a media player, a vehicle, a phone with health sensors, a vacuum, System Monitor or a NAS, a router or AdGuard Home).

Select **Edit dashboard** (the pencil) to customise it without YAML:

- **Pages**: drag to reorder, remove with ✕. The Overview always comes first.
- **Room tiles**: drag to reorder rooms or remove one to hide its tile (its view stays), the size of every room tile, and what each tile shows (primary reading, status, counts, area pictures, quick actions).
- **Use my Home Assistant theme colour**: every card takes your theme's primary colour instead of HAD's page colours.

To customise a page, open it and select **Customize page** at the top (in a room, **Customize room**): show, hide, move and resize each card, from the room sizes up to full width. In a room you can also rename tiles, add sections and set visibility rules. The Overview works the same way. Media keeps its fixed layout. Each page's layout is saved to your Home Assistant user.

The dashboard keeps updating as you add devices and areas. To change single cards, select **Take control** in the same dialog: the dashboard becomes a regular one, and every card opens in its visual editor.

In YAML the same options are:

```yaml
strategy:
  type: custom:at-home
  hide_views: [network]
  view_order: [media, energy]
  hide_rooms: [garage]
  room_order: [living_room]
  room_size: 2x1
  room_options: {metric: humidity, showCounts: false}
  ha_theme: true
```

## Cards

Search for **At Home** in the card picker. Every card has a visual editor with an optional title and **Use my Home Assistant theme colour**.

| Group | Cards |
| --- | --- |
| Overview | People, Car, Lighting, Switches, Fans, Scenes, Areas, Doors & windows, Weather, Thermostat, Media, Vacuums, Cameras |
| Security | Alarm, Locks, Motion, Safety |
| Energy | Energy now, Energy today, Energy flow (they use your HA Energy setup) |
| Rooms | Room, Room page |
| Entity tiles | Light, Fan, Switch, Scene, Climate, Cover, Sensor reading, Media player, Vacuum, Camera, Opening |
| Pages | Overview, Energy, Security, Media, Mobility, Health, Vacuums, System, Network (for a panel view) |

Overview cards find their entities on their own. Pick entities or rooms in the editor to limit them. Tap a card's corner arrow to open its details sheet. The Car card finds the car's battery, range and location sensors itself.

## Sizes

Choose a tile size in the card editor: 1×1, 2×1, 1×2 or 2×2 (one unit is six Home Assistant columns and three rows). Selecting a preset clears your Layout-tab overrides.

In a Sections dashboard you can also drag any card down to **3 columns × 1 row** in the **Layout** tab. Smaller than its design, a card turns into a tile like Home Assistant's own: icon, name and state in one row, stacked at two rows or three columns, and the icon alone at 3 × 1. A tap opens its details. Entity tiles and the Room tile switch to HAD's compact tile instead.

## Rooms

**At Home Room** shows one area with HAD's Rooms tile; **At Home Areas** shows several. In the editor, **Open rooms** chooses a pop-up with the HAD Room page or the room's own view (the subviews the At Home dashboard creates, path `room-<area id>`).

The Room card's editor also sets the primary reading (temperature or humidity), what the tile shows (readings, status, activity, counts) and which quick actions it offers. They are saved under `room_options`. Enable **Area pictures** to use the picture assigned to the area in Home Assistant. Use the Room-only `2x0.5` preset for a compact horizontal tile.

## Camera streams

Cameras use the WebRTC Camera card's player when it is installed, and Home Assistant's own player otherwise. With WebRTC Camera installed, the Cameras and Camera entity editors show **Camera streams**: one field per camera for a go2rtc stream name or camera URL. Leave it empty to play the camera entity itself. Other WebRTC Camera options go in YAML under the same camera:

```yaml
type: custom:at-home-cameras-card
webrtc:
  camera.front_door:
    url: front_door_hd
    mode: webrtc
```

## Entity tiles

Choose an **At Home** entity card and one entity. Larger sizes show more controls when the device supports them.

- **Light, Fan, Switch, Scene**: the editor can ask for confirmation before a power toggle or scene run. Switch accepts switches and input booleans and can be shown as a switch, plug, helper or light. Scene accepts scenes, scripts and buttons.
- **Climate**: HAD's target ruler and HVAC mode selector, in the entity's temperature step and unit.
- **Cover**: a position ladder, or open and close for covers without a position; Stop while moving.
- **Sensor reading**: a numeric sensor with its unit and HAD's comfort bands.
- **Media player**: artwork and track; transport controls and progress in larger sizes.
- **Vacuum**: state, battery, and Start, Pause, Resume or Retry; Dock in larger sizes.
- **Camera**: a snapshot; tap to go live and tap again to stop.
- **Opening**: a door, window or garage sensor with its state, battery and a 24-hour timeline.

## Source & license

The compiled files in `dist/` are built automatically from tagged commits (`cards-vX.Y.Z`) in the [HAD-HomeAssistantDashboard](https://github.com/SamerBerjawi/HAD-HomeAssistantDashboard) repository (see [`packages/lovelace-cards`](https://github.com/SamerBerjawi/HAD-HomeAssistantDashboard/tree/feature/pro-ui/packages/lovelace-cards), [`src/pro`](https://github.com/SamerBerjawi/HAD-HomeAssistantDashboard/tree/feature/pro-ui/src/pro), and the release workflow [`.github/workflows/ahc-release.yml`](https://github.com/SamerBerjawi/HAD-HomeAssistantDashboard/blob/feature/pro-ui/.github/workflows/ahc-release.yml)). Each release commit and GitHub Release notes the exact source commit SHA it was built from.

Both At Home Cards and HAD are licensed under the [MIT License](LICENSE). Third-party copyright and MIT license notices for adapted UI components (Kokonut UI, bklit UI, Magic UI) are included in [NOTICE](NOTICE).
