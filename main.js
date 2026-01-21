const { app, BrowserWindow } = require("electron");
const windowStateKeeper = require("electron-window-state");

app.whenReady().then(() => {
  // Load the previous state with fallback to defaults
  const mainWindowState = windowStateKeeper({
    defaultWidth: 430,
    defaultHeight: 932,
    file: 'window-state.json'
  });

  const Window = new BrowserWindow({
    width: mainWindowState.width,
    height: mainWindowState.height,
    x: mainWindowState.x,
    y: mainWindowState.y,
    resizable: false, // Prevent resizing to keep fixed size
    maximizable: false // Prevent maximizing
  });

  // Let us register listeners on the window, so we can update the state
  // automatically (the listeners will be removed when the window is closed)
  // and restore the maximized or minimized state
  mainWindowState.manage(Window);

  Window.loadFile("index.html");
});
