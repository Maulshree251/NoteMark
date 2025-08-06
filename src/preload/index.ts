import { contextBridge } from 'electron'
// import { electronAPI } from '@electron-toolkit/preload'
import { contextIsolated } from 'process'

if(!contextIsolated){
  throw new Error('Context isolation is not enabled. Please enable it in your Electron app.')
}

try{
  contextBridge.exposeInMainWorld('context', {

  })
}
catch (error) {
  console.error('Failed to expose context:', error)
}