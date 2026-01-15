const { app, BrowserWindow } = require("electron");

app.whenReady().then(() => {
  const Window = new BrowserWindow();
  Window.loadFile("index.html");
});
