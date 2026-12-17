# Folder structure

- `src` - source code for your kaplay project
- `dist` - distribution folder, contains your index.html, built js bundle and static assets

## Development

```sh
$ bun run dev
```

will start a dev server at http://localhost:5173

## Distribution

```sh
$ bun run build
```

will build your js files into `dist/`

```sh
$ bun run zip
```

will build your game and package into a .zip file, you can upload to your server or itch.io / newground etc.

## Enemy targeting

`EnemySpawning` moves enemies through the route passed to it. Enemies receive
the shared `enemy` tag and route progress, so towers can lock onto the most
advanced enemy in range. To use another enemy sprite or shape, pass a factory
with the same `(k, x, y, stats)` signature as the fourth argument to
`EnemySpawning`.

Placed towers fire a projectile at their selected target once per second.
Enemies start with one health point, so the current one-point projectile
defeats them on contact. Adjust `ATTACK_INTERVAL`, `PROJECTILE_SPEED`, and
`TOWER_DAMAGE` in `src/game/towers/towerAttack.js` to tune the attack.
