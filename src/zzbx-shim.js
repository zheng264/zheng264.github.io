/* Web/iOS bridge for 正中靶心·GM版 (replaces Android JNI bridge) */
(function () {
  'use strict';

  // 2.4 engine stores raw binary on BufferAsset._nativeAsset; FairyGUI (1.x API) reads .rawBuffer
  if (window.cc && cc.BufferAsset && !Object.getOwnPropertyDescriptor(cc.BufferAsset.prototype, 'rawBuffer')) {
    Object.defineProperty(cc.BufferAsset.prototype, 'rawBuffer', {
      configurable: true,
      get: function () { return this._nativeAsset; }
    });
  }

  // Huawei quick-app desktop shortcut bridge (called unguarded by GameLogic)
  window.HwFastappObject = window.HwFastappObject || {
    install: function () {},
    uninstall: function () {},
    hasInstalled: function () {
      var cb = this.onHasInstalledResult;
      if (typeof cb === 'function') {
        try { cb({ code: 0, hasInstalled: false }); } catch (e) {}
      }
    }
  };

  // Native-only class referenced by Native.js
  if (window.cc && !cc.Pipeline) {
    cc.Pipeline = function () {};
    cc.Pipeline.prototype = {};
  }

  var GM = {
    seq: 0,
    pending: {},
    listeners: [],
    lastReply: null
  };
  window.ZzbxGM = GM;

  function deliver(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { data = { message: String(text) }; }
    if (data && data.seq !== undefined && GM.pending[data.seq]) {
      var cb = GM.pending[data.seq];
      delete GM.pending[data.seq];
      try { cb(data); } catch (e) { console.error('[GM] reply handler error', e); }
    }
    GM.lastReply = data;
    for (var i = 0; i < GM.listeners.length; i++) {
      try { GM.listeners[i](data); } catch (e) {}
    }
  }

  window.jsb = window.jsb || {};
  window.jsb.reflection = window.jsb.reflection || {};
  window.jsb.reflection.callStaticMethod = function (cls, method, sig) {
    if (cls === 'com/zzbx/local/GameActivity') {
      if (method === 'payload') return window.__ZZBX_GM_PAYLOAD || '';
      if (method === 'deliver') { deliver(arguments[3]); return; }
    }
    // Harmless fallbacks for any platform-specific calls that reach JS in a browser
    if (sig === '()Ljava/lang/String;' || sig === 'Ljava/lang/String;') return '';
    if (typeof sig === 'string' && /\)Z$/.test(sig)) return false;
    if (typeof sig === 'string' && /\)V$/.test(sig)) return;
    return '';
  };
  window.jsb.fileUtils = window.jsb.fileUtils || {
    getWritablePath: function () { return '/'; },
    getSearchPaths: function () { return []; },
    setSearchPaths: function () {}
  };
  window.jsb.NativeCall = window.jsb.NativeCall || { callNative: function () { return false; } };

  GM.dispatch = function (command, args, cb) {
    var seq = ++GM.seq;
    GM.pending[seq] = cb || function () {};
    var payload = JSON.stringify({ seq: seq, command: command, args: args || {} });
    try {
      if (!window.LocalGM || typeof window.LocalGM.dispatch !== 'function') {
        throw new Error('GM 尚未就绪，请等待游戏加载完成');
      }
      window.LocalGM.dispatch(payload);
    } catch (e) {
      delete GM.pending[seq];
      (cb || function () {})({ message: (e && e.message) || String(e) });
    }
  };

  // Engine 2.4.2 bug: EventTarget.clear() iterates callbackInfos while off() shrinks it,
  // throwing when a node has 2+ bubbling listeners. Make it iterate over a copy.
  if (window.cc && cc.EventTarget && cc.EventTarget.prototype) {
    cc.EventTarget.prototype.clear = function () {
      var table = this._callbackTable;
      if (!table) return;
      for (var key in table) {
        var list = table[key];
        if (!list || !list.callbackInfos) continue;
        var infos = list.callbackInfos.slice();
        for (var i = 0; i < infos.length; i++) {
          var info = infos[i];
          if (info && info.callback) {
            try { this.off(key, info.callback, info.target); } catch (e) {}
          }
        }
      }
    };
  }
// FGUI image components (GLoader/GImage/MovieClip) manage their own node size. Their cc.Sprite
  // may auto-resize to the raw spriteFrame size if _applySpriteSize fires before fgui.Image.onLoad
  // switches sizeMode to CUSTOM, which shrinks stretched loaders (e.g. battle background stayed
  // 480x1000 instead of 960x2400 and got clipped/offset off-screen). Skip auto-size for FGUI images.
  if (window.cc && cc.Sprite && cc.Sprite.prototype && typeof cc.Sprite.prototype._applySpriteSize === 'function') {
    var __origApplySpriteSize = cc.Sprite.prototype._applySpriteSize;
    cc.Sprite.prototype._applySpriteSize = function () {
      if (window.fgui && fgui.Image && this instanceof fgui.Image) {
        if (typeof this.setVertsDirty === 'function') this.setVertsDirty();
        return;
      }
      return __origApplySpriteSize.apply(this, arguments);
    };
  }

  // Engine's Material ctor keeps `loaded=false` and nothing flips it on web; game code
  // (e.g. GaussBlur mask, ShaderFactory materials) checks material.loaded before using it.
  if (window.cc && cc.Material && cc.Material.prototype && typeof cc.Material.prototype.onLoad === 'function') {
    var __matOnLoad = cc.Material.prototype.onLoad;
    cc.Material.prototype.onLoad = function () {
      __matOnLoad.call(this);
      this.loaded = true;
    };
  }
})();