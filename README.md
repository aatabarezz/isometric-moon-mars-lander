# Isometric Moon and Mars Lander

A browser game built in one HTML file (`moon_lander.html`) with an isometric 3D look, simple physics, terrain generation, retro sound, and two world modes.

## Game Development Process

This game evolved step by step from a simple request into a richer simulation:

1. Started as a basic 2D Moon Lander with thrust, gravity, terrain, and landing checks.
2. Improved readability and feel with high-contrast HUD and 8-bit style thrust/crash audio.
3. Added crash particle effects and tuned fuel for better playability.
4. Converted to an isometric 3D gameplay style with X/Z movement and altitude-based landing.
5. Added world selection and themed terrain generation for Moon and Mars.
6. Expanded world identity with Moon craters + mountains, and Mars valleys + mountain chains + dust haze.
7. Updated vehicle visual style to a Starship-inspired lander silhouette.

## Prompt Summary

Key user prompts that shaped the final version:

- "give me a moon lander game in 2d"
- "HUD should have contrast with background ... add 8 bit sound"
- "increase fuel ... basic explosion animation"
- "turn it into a 3d isometric game"
- "reset as moon or reset as mars ... mars orange, valleys, no craters"
- "add lower gravity for moon, dustier Mars ... lander should look like Elon Musk's starship"

## Features

- Isometric 3D-rendered terrain using canvas projection
- Two planets with different visual identity and terrain rules
  - Moon: low gravity, crater fields, mountain bumps
  - Mars: orange palette, dust/haze atmosphere, moons in sky, ridges and valleys
- Physics-based lander controls (strafe, forward/back, thrust)
- Fuel system and landing safety thresholds
- Starship-inspired lander body style
- Crash particle explosion + retro sound effects
- Planet selection overlay + quick reset shortcuts (`R`, `M`, `N`)
- Touch controls and keyboard controls

## Controls

- `A/D` or `Left/Right`: strafe
- `W/S`: forward/back
- `Up` or `Space`: main thrust
- `R`: reset current world
- `M`: reset as Moon
- `N`: reset as Mars

## Screenshots

### Moon

![Moon mode screenshot](screenshots/moon.png)

### Mars

![Mars mode screenshot](screenshots/mars.png)

## Run

Open `moon_lander.html` directly in your browser.

## GitHub Pages

After GitHub Actions finishes deployment, the live game is available at:

`https://aatabarezz.github.io/isometric-moon-mars-lander/`
