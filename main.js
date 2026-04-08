const { app, BrowserWindow } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icon.png'),
    show: false, // Ocultar inicialmente para evitar parpadeo al maximizar
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.maximize();
  mainWindow.show();

  mainWindow.loadURL('https://samsungfind.samsung.com');

  // Opcional: Quitar el menú por defecto
  mainWindow.setMenuBarVisibility(false);
}

app.whenReady().then(() => {
  createWindow();

  // Iniciar búsqueda de actualizaciones
  autoUpdater.checkForUpdatesAndNotify();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Mostrar progreso en la barra de tareas
autoUpdater.on('download-progress', (progressObj) => {
  if (mainWindow) {
    mainWindow.setProgressBar(progressObj.percent / 100);
  }
});

autoUpdater.on('update-downloaded', () => {
  if (mainWindow) mainWindow.setProgressBar(-1); // Quitar barra de progreso
  autoUpdater.quitAndInstall();
});

autoUpdater.on('error', (err) => {
  console.error('Error en el actualizador automático:', err);
});