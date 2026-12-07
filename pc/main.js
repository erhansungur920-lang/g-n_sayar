const { app, BrowserWindow, shell } = require("electron");
const path = require("node:path");

function createWindow() {
  const isPackaged = app.isPackaged;
  const webRoot = isPackaged
    ? path.join(process.resourcesPath, "web")
    : path.join(__dirname, "..", "web");

  const window = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 760,
    minHeight: 600,
    title: "GÜN SAYAR",
    backgroundColor: "#0d1018",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) shell.openExternal(url);
    return { action: "deny" };
  });
  window.loadFile(path.join(webRoot, "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
