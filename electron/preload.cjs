const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isElectron: true,
  platform: process.platform,
  onOpenFiles: (callback) => {
    const handler = (_event, filePaths) => callback(filePaths);
    ipcRenderer.on('pixelmesh:open-files', handler);
    return () => ipcRenderer.removeListener('pixelmesh:open-files', handler);
  },
  readSelectedFile: (filePath) =>
    ipcRenderer.invoke('pixelmesh:read-selected-file', filePath),
});
