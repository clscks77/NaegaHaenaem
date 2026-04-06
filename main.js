const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

let mainWindow;

function getDataPath() {
  return path.join(app.getPath('userData'), 'haenaem-data.json');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 520,
    height: 1160,
    minWidth: 420,
    minHeight: 960,
    title: '내가 해냄 🍇',
    backgroundColor: '#1a0033',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.setMenuBarVisibility(false);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// 풀스크린 토글
ipcMain.on('set-fullscreen', (event, flag) => {
  if (mainWindow) mainWindow.setFullScreen(flag);
});

// 데이터 불러오기
ipcMain.handle('load-data', () => {
  const fp = getDataPath();
  if (!fs.existsSync(fp)) return null;
  try { return JSON.parse(fs.readFileSync(fp, 'utf-8')); } catch { return null; }
});

// 데이터 저장
ipcMain.handle('save-data', (event, data) => {
  fs.writeFileSync(getDataPath(), JSON.stringify(data), 'utf-8');
});
