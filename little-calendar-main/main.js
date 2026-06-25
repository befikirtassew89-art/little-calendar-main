const { app, BrowserWindow } = require("electron");

async function createWindow() {
  const win = new BrowserWindow({
    title: "My little calendar",
    width: 214,
    height: 228,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false, 
    transparent: true,
    background: "#00000000",
    webPreferences: {
      contextIsolation: true
    }
  });

  // Clear cache so CSS/file changes are loaded during development
  try {
    await win.webContents.session.clearCache();
  } catch (e) {
    console.warn('Failed to clear cache', e);
  }

  await win.loadFile("index.html");
  // Open DevTools to help inspect CSS during development
  win.webContents.openDevTools({ mode: "detach" });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
