# GÜN SAYAR for Windows

The first desktop target is Windows 10/11 x64. The Electron shell loads the shared local web interface. External streaming and game links open in the system browser.

## Run in development

```bash
cd pc
npm install
npm start
```

## Build installer locally

```bash
cd pc
npm install
npm run dist
```

The NSIS installer is written to `pc/dist/`. The GitHub Actions workflow `.github/workflows/build-windows.yml` builds the installer on Windows and uploads it as a workflow artifact.

## Release status

The installer is not committed yet. Run the workflow from the GitHub Actions tab to produce a Windows installer, then download its artifact.

## Netflix and copyright

The app links to Netflix's official Turkey catalog and selected title pages. It does not download, copy, embed or redistribute Netflix video. Watching requires a Netflix account, and availability changes by country and date.
