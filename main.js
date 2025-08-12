const { app, BrowserWindow } = require('electron');
const path = require('path');
const { exec } = require('child_process');

// Deshabilitamos la caché de GPU
app.commandLine.appendSwitch('disable-gpu');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      nodeIntegration: true
    }
  });

  // Esperar 3 segundos antes de cargar la URL para asegurar que Flask esté listo
  setTimeout(() => {
    mainWindow.loadURL('http://127.0.0.1:5000');
  }, 3000);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  // Start the Flask server
  const flaskProcess = exec('python app.py', { cwd: path.join(__dirname) });

  flaskProcess.stdout.on('data', (data) => {
    console.log(`Flask: ${data}`);
  });

  flaskProcess.stderr.on('data', (data) => {
    console.error(`Flask Error: ${data}`);
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});
