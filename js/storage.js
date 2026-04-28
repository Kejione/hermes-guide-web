/**
 * Hermes Agent Guide - Storage Manager
 * Safe LocalStorage operations with try-catch error handling
 */

const StorageManager = {
  PREFIX: 'hermes_guide_',

  _getKey(key) {
    return this.PREFIX + key;
  },

  _isAvailable() {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  },

  get(key, defaultValue) {
    try {
      if (!this._isAvailable()) return defaultValue !== undefined ? defaultValue : null;
      const raw = localStorage.getItem(this._getKey(key));
      if (raw === null) return defaultValue !== undefined ? defaultValue : null;
      return JSON.parse(raw);
    } catch (e) {
      console.warn('StorageManager.get error:', e);
      return defaultValue !== undefined ? defaultValue : null;
    }
  },

  set(key, value) {
    try {
      if (!this._isAvailable()) return false;
      localStorage.setItem(this._getKey(key), JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('StorageManager.set error:', e);
      return false;
    }
  },

  remove(key) {
    try {
      if (!this._isAvailable()) return false;
      localStorage.removeItem(this._getKey(key));
      return true;
    } catch (e) {
      console.warn('StorageManager.remove error:', e);
      return false;
    }
  },

  clear() {
    try {
      if (!this._isAvailable()) return false;
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(this.PREFIX)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach(function(k) { localStorage.removeItem(k); });
      return true;
    } catch (e) {
      console.warn('StorageManager.clear error:', e);
      return false;
    }
  },

  // --- Progress Tracking ---

  markChapterRead(chapterId) {
    try {
      var readChapters = this.get('read_chapters', []);
      if (!Array.isArray(readChapters)) readChapters = [];
      if (readChapters.indexOf(chapterId) === -1) {
        readChapters.push(chapterId);
        this.set('read_chapters', readChapters);
      }
      return true;
    } catch (e) {
      console.warn('StorageManager.markChapterRead error:', e);
      return false;
    }
  },

  isChapterRead(chapterId) {
    try {
      var readChapters = this.get('read_chapters', []);
      if (!Array.isArray(readChapters)) return false;
      return readChapters.indexOf(chapterId) !== -1;
    } catch (e) {
      return false;
    }
  },

  getReadChapters() {
    try {
      var readChapters = this.get('read_chapters', []);
      return Array.isArray(readChapters) ? readChapters : [];
    } catch (e) {
      return [];
    }
  },

  getProgress(total) {
    var readChapters = this.getReadChapters();
    var totalChapters = total || 10;
    return {
      read: readChapters.length,
      total: totalChapters,
      percentage: totalChapters > 0 ? Math.round((readChapters.length / totalChapters) * 100) : 0
    };
  },

  resetProgress() {
    return this.remove('read_chapters');
  },

  // --- Flashcard Progress ---

  getFlashcardIndex() {
    return this.get('flashcard_index', 0);
  },

  setFlashcardIndex(index) {
    return this.set('flashcard_index', index);
  },

  // --- Settings ---

  getSetting(key, defaultValue) {
    return this.get('setting_' + key, defaultValue);
  },

  setSetting(key, value) {
    return this.set('setting_' + key, value);
  }
};

// Toast notification system
function showToast(message, type) {
  type = type || 'info';
  var container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(function() {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3000);
}
