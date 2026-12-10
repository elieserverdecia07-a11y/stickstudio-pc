const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('stickStudioWin', {
  minimize: () => ipcRenderer.send('win-minimize'),
  toggleMaximize: () => ipcRenderer.send('win-toggle-maximize'),
  close: () => ipcRenderer.send('win-close')
});
