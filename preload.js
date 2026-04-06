const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setFullscreen: (flag) => ipcRenderer.send('set-fullscreen', flag),
  loadData:      ()     => ipcRenderer.invoke('load-data'),
  saveData:      (data) => ipcRenderer.invoke('save-data', data),
});
