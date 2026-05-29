const { contextBridge, ipcRenderer } = require('electron')

const todoAPI = {
  getByDate: (date) => ipcRenderer.invoke('todos:getByDate', date),
  getByMonth: (yearMonth) => ipcRenderer.invoke('todos:getByMonth', yearMonth),
  getAll: () => ipcRenderer.invoke('todos:getAll'),
  add: (todo) => ipcRenderer.invoke('todos:add', todo),
  update: (id, updates) => ipcRenderer.invoke('todos:update', id, updates),
  delete: (id) => ipcRenderer.invoke('todos:delete', id),
  getStats: (date) => ipcRenderer.invoke('todos:getStats', date)
}

contextBridge.exposeInMainWorld('todoAPI', todoAPI)