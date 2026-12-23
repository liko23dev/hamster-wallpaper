# Hamster wallpaper

An animated wallpaper for Claude Code that shows whether Claude is busy.

- **Idle:** a moonlit room, with the hamster sitting in its wheel and nibbling a seed.
- **Working:** the lights come on and the hamster runs until Claude finishes.

It draws in the Claude desktop and mobile apps. The terminal can't show wallpapers. It also recolors the app, always in dark mode.

## Install

**Desktop app:** click + next to the prompt box, then Plugins, then Add marketplace with `liko23dev/hamster-wallpaper`, then Add plugin.

**Terminal session:** type this at the prompt, answer `y` to add the marketplace, then pick the user scope.

```
/plugin install hamster --marketplace liko23dev/hamster-wallpaper
```

**Shell:**

```
claude plugin install hamster --marketplace liko23dev/hamster-wallpaper
```

If this repository is private, the computer you install on needs access to it on GitHub.

## Change it

The drawing is in `hooks/scene.ts` and the app colors are in `hooks/register.tsx`. Keep the movement small: scenes that move across the whole window can freeze.
