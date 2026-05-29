const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const Database = require('better-sqlite3')

let db = null

function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'todolist.db')
  db = new Database(dbPath)
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')
  db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      completed INTEGER DEFAULT 0,
      priority TEXT DEFAULT 'normal',
      date TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now', 'localtime')),
      updated_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
  `)
}

function getDb() {
  if (!db) initDatabase()
  return db
}

function closeDatabase() {
  if (db) { db.close(); db = null }
}

function registerIpcHandlers() {
  ipcMain.handle('todos:getByDate', (_event, date) => {
    const stmt = getDb().prepare('SELECT * FROM todos WHERE date = ? ORDER BY priority DESC, created_at ASC')
    return stmt.all(date)
  })

  ipcMain.handle('todos:getByMonth', (_event, yearMonth) => {
    const stmt = getDb().prepare("SELECT date, COUNT(*) as count, SUM(completed) as done FROM todos WHERE date LIKE ? GROUP BY date")
    return stmt.all(`${yearMonth}%`)
  })

  ipcMain.handle('todos:getAll', () => {
    const stmt = getDb().prepare('SELECT * FROM todos ORDER BY date DESC, priority DESC, created_at ASC')
    return stmt.all()
  })

  ipcMain.handle('todos:add', (_event, todo) => {
    const stmt = getDb().prepare('INSERT INTO todos (title, description, priority, date) VALUES (@title, @description, @priority, @date)')
    const result = stmt.run({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority || 'normal',
      date: todo.date
    })
    return getDb().prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid)
  })

  ipcMain.handle('todos:update', (_event, id, updates) => {
    const fields = []
    const params = { id }
    const allowedFields = ['title', 'description', 'completed', 'priority', 'date']
    for (const field of allowedFields) {
      if (updates[field] !== undefined) {
        fields.push(`${field} = @${field}`)
        params[field] = updates[field]
      }
    }
    if (fields.length === 0) return null
    fields.push("updated_at = datetime('now', 'localtime')")
    getDb().prepare(`UPDATE todos SET ${fields.join(', ')} WHERE id = @id`).run(params)
    return getDb().prepare('SELECT * FROM todos WHERE id = ?').get(id)
  })

  ipcMain.handle('todos:delete', (_event, id) => {
    const result = getDb().prepare('DELETE FROM todos WHERE id = ?').run(id)
    return result.changes > 0
  })

  ipcMain.handle('todos:getStats', (_event, date) => {
    const stmt = getDb().prepare('SELECT COUNT(*) as total, SUM(completed) as done FROM todos WHERE date = ?')
    return stmt.get(date)
  })
}

let mainWindow = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false
  })
  mainWindow.on('ready-to-show', () => { mainWindow.show() })
  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  initDatabase()
  registerIpcHandlers()
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  closeDatabase()
  if (process.platform !== 'darwin') app.quit()
})