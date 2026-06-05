# Build resources

This directory holds platform-specific build assets that
`electron-builder` looks up by file name. None are committed; you
should drop your own assets in here.

| File            | Purpose                                          |
| --------------- | ------------------------------------------------ |
| `icon.ico`      | Windows app / installer icon (≥ 256×256)         |
| `icon.icns`     | macOS app icon                                   |
| `icon.png`      | Linux AppIcon (≥ 512×512, transparent)           |
| `installerIcon.ico` | NSIS installer icon                          |
| `uninstallerIcon.ico` | NSIS uninstaller icon                      |

If you don't supply icons, `electron-builder` will print a warning
and fall back to Electron's default icon. The build still succeeds;
your packaged app just won't be branded.

## Generating icons

A fast way to bootstrap:

```bash
# from a 1024×1024 source PNG named `icon.png`:
npx electron-icon-builder --input=icon.png --output=build
```

Or use `@electron-forge/maker-*` if you migrate off electron-builder.
