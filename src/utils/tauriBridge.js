export function initTauriBridge() {
  if (typeof window === 'undefined') return;
  const inv =
    (window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke) ||
    (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke);
  if (inv && !window.electronAPI) {
    window.electronAPI = {
      getMachineGuid: () => inv('get_machine_guid'),
      getAppVersion: () => inv('get_app_version'),
      saveBackup: (fileName, dataStr) => inv('save_backup_file', { fileName, content: dataStr }),
    };
  }
}

initTauriBridge();
