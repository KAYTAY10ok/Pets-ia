const { app, BrowserWindow, screen } = require('electron');
const path = require('path');

// Fix for transparent windows on Linux
if (process.platform === 'linux') {
  app.commandLine.appendSwitch('enable-transparent-visuals');
  app.disableHardwareAcceleration();
}

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  const mainWindow = new BrowserWindow({
    width: 450,
    height: 350,
    x: width - 470, // Position: Bottom Right
    y: height - 400,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    },
    transparent: true,    // Transparent background
    frame: false,         // No OS title bar
    hasShadow: false,     // Clean look
    alwaysOnTop: true,    // Stays above other apps (widget style)
    resizable: false,
    skipTaskbar: false,
    icon: path.join(__dirname, '../public/icon.png') // Optional icon
  });

  // Load the React app. 
  // For development: localhost:3000
  // For production build: index.html
  const startUrl = process.env.ELECTRON_START_URL || 'http://localhost:3000';
  
  mainWindow.loadURL(startUrl);

  // Open DevTools automatically (remove in production)
  // mainWindow.webContents.openDevTools({ mode: 'detach' });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});