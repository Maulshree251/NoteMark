/// <reference types="vite/client" />

interface Window {
  electron: {
    ipcRenderer: {
      send(channel: string, ...args: any[]): void
      // Add other methods if needed
    }
  }
}

declare var window: Window
