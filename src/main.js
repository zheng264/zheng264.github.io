(function () {
  'use strict';

  // GameLogic's FairyGUI build calls fgui.addLoadHandler() which relies on the old
  // cc.loader.downloader.extMap API removed in 2.4. The default .bin downloader/parser
  // already yields a cc.BufferAsset (with our rawBuffer getter), so skip that hook.
  if (window.fgui && typeof window.fgui.addLoadHandler === 'function') {
    window.fgui.addLoadHandler = function () {};
  }

  window.boot = function () {
    var settings = window._CCSettings;
    window._CCSettings = undefined;

    if (!settings) return;

    if (!settings.debug) {
      var uuids = settings.uuids || [];
      var rawAssets = settings.rawAssets;
      var assetTypes = settings.assetTypes;
      var realRawAssets = settings.rawAssets = {};
      for (var mount in rawAssets) {
        var entries = rawAssets[mount];
        var realEntries = realRawAssets[mount] = {};
        for (var id in entries) {
          var entry = entries[id];
          var type = entry[1];
          if (typeof type === 'number') entry[1] = assetTypes[type];
          realEntries[uuids[id] || id] = entry;
        }
      }
      var scenes = settings.scenes;
      for (var i = 0; i < scenes.length; ++i) {
        if (typeof scenes[i].uuid === 'number') scenes[i].uuid = uuids[scenes[i].uuid];
      }
      var packedAssets = settings.packedAssets || {};
      for (var packId in packedAssets) {
        var packedIds = packedAssets[packId];
        for (var j = 0; j < packedIds.length; ++j) {
          if (typeof packedIds[j] === 'number') packedIds[j] = uuids[packedIds[j]];
        }
      }
      var subpackages = settings.subpackages || {};
      for (var subId in subpackages) {
        var uuidArray = subpackages[subId].uuids;
        if (uuidArray) {
          for (var k = 0; k < uuidArray.length; k++) {
            if (typeof uuidArray[k] === 'number') uuidArray[k] = uuids[uuidArray[k]];
          }
        }
      }
    }

    var onStart = function () {
      if (cc.loader && cc.loader.downloader) {
        cc.loader.downloader._subpackages = settings.subpackages;
      }

      cc.view.enableRetina(true);
      cc.view.resizeWithBrowserSize(true);

      function loadScene(launchScene) {
        cc.director.loadScene(launchScene, function (err) {
          if (!err) {
            var canvas = document.getElementById('GameCanvas');
            if (canvas) canvas.style.visibility = '';
            var loading = document.getElementById('zzbx-loading');
            if (loading) loading.style.display = 'none';
            console.log('Success to load scene: ' + launchScene);
          } else {
            console.error('load scene failed: ' + launchScene, err);
            setTimeout(function () { loadScene(launchScene); }, 1000);
          }
        });
      }

      loadScene(settings.launchScene);
    };

    var option = {
      id: 'GameCanvas',
      scenes: settings.scenes,
      debugMode: settings.debug ? cc.debug.DebugMode.INFO : cc.debug.DebugMode.ERROR,
      showFPS: false,
      frameRate: 60,
      jsList: [],
      groupList: settings.groupList,
      collisionMatrix: settings.collisionMatrix,
      renderMode: 0,
      registerSystemEvent: true
    };

    cc.assetManager.init({
      importBase: 'res/import',
      nativeBase: 'res/raw-assets'
    });

    var rawAssets = settings.rawAssets.assets;
    // Android/native builds store resource paths with file extensions (e.g. "UI/loading.bin",
    // "sound/loadingbg.mp3"), while Cocos 2.4's Bundle path lookup expects extension-less paths:
    // the real extension comes from each asset's import JSON (`_native`: ".bin" / ".mp3" ...).
    function stripExt(p) {
      var slash = p.lastIndexOf('/');
      var dot = p.lastIndexOf('.');
      if (dot > slash + 1 && dot < p.length - 1) return p.slice(0, dot);
      return p;
    }
    var bundlePaths = {};
    for (var pk in rawAssets) {
      var pinfo = rawAssets[pk];
      var clean = stripExt(pinfo[0]);
      bundlePaths[pk] = clean === pinfo[0] ? pinfo : (pinfo.length === 3 ? [clean, pinfo[1], pinfo[2]] : [clean, pinfo[1]]);
    }

    var sceneMap = {};
    var mainUuids = Object.keys(rawAssets);
    for (var s = 0; s < settings.scenes.length; s++) {
      sceneMap[settings.scenes[s].url] = settings.scenes[s].uuid;
      if (mainUuids.indexOf(settings.scenes[s].uuid) < 0) mainUuids.push(settings.scenes[s].uuid);
    }

    var mainBundle = new cc.AssetManager.Bundle();
    mainBundle.init({
      name: cc.AssetManager.BuiltinBundleName.MAIN,
      importBase: 'res/import',
      nativeBase: 'res/raw-assets',
      paths: bundlePaths,
      uuids: mainUuids,
      scenes: sceneMap,
      packs: settings.packedAssets || {},
      deps: []
    });

    var resources = new cc.AssetManager.Bundle();
    resources.init({
      name: cc.AssetManager.BuiltinBundleName.RESOURCES,
      importBase: 'res/import',
      nativeBase: 'res/raw-assets',
      paths: bundlePaths,
      uuids: Object.keys(rawAssets),
      deps: []
    });

    // Internal builtin bundle (effects + materials). cc.game's builtins.init() loads
    // them via cc.assetManager.internal.loadDir('effects'/'materials').
    var internalAssets = settings.rawAssets.internal || {};
    // Android native builds strip builtin-2d-graphics (cc.Graphics draws many UI panels);
    // register our own copy so cc.Graphics gets a valid default material.
    internalAssets['a1ssPUERFCIoMzRERVVWZm'] = ['effects/builtin-2d-graphics.effect', 2];
    internalAssets['b2w9TlIiJDM4REVVVmZnd3'] = ['materials/builtin-2d-graphics.mtl', 3];
    var internalPaths = {};
    for (var ik in internalAssets) {
      var iinfo = internalAssets[ik];
      var iclean = stripExt(iinfo[0]);
      internalPaths[ik] = iclean === iinfo[0] ? iinfo : [iclean, iinfo[1]];
    }
    var internalBundle = new cc.AssetManager.Bundle();
    internalBundle.init({
      name: cc.AssetManager.BuiltinBundleName.INTERNAL,
      importBase: 'res/import',
      nativeBase: 'res/raw-assets',
      paths: internalPaths,
      uuids: Object.keys(internalAssets),
      deps: []
    });

    cc.game.run(option, onStart);
  };

  window.boot();
})();