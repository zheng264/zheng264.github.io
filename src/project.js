window.__require = function e(t, i, o) {
function n(r, s) {
if (!i[r]) {
if (!t[r]) {
var c = r.split("/");
c = c[c.length - 1];
if (!t[c]) {
var l = "function" == typeof __require && __require;
if (!s && l) return l(c, !0);
if (a) return a(c, !0);
throw new Error("Cannot find module '" + r + "'");
}
}
var d = i[r] = {
exports: {}
};
t[r][0].call(d.exports, function(e) {
return n(t[r][1][e] || e);
}, d, d.exports, e, t, i, o);
}
return i[r].exports;
}
for (var a = "function" == typeof __require && __require, r = 0; r < o.length; r++) n(o[r]);
return n;
}({
"3DCamera": [ function(e, t, i) {
"use strict";
cc._RF.push(t, "f7b35jgUZdGorkk9XPMUfR8", "3DCamera");
cc.Class({
extends: cc.Component,
properties: {},
onLoad: function() {
this.adjustViewPort();
window.GameLogic || (window.GameLogic = {});
var e = this;
window.GameLogic.adjust3DCamera = function() {
e.adjustViewPort();
};
},
adjustViewPort: function() {
var e = cc.view.getCanvasSize();
e.width /= cc.view.getScaleX();
e.height /= cc.view.getScaleY();
var t = this.node.z / 800 * e.height;
this.node.z = t;
this.node.is3DNode = !0;
console.log("[3DCamera] ", e, t);
},
start: function() {}
});
cc._RF.pop();
}, {} ],
Entry: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "e8175O/dcRBF4KjZ3tFPt5A", "Entry");
cc.Class({
extends: cc.Component,
properties: {
progressBar: cc.ProgressBar,
progressText: cc.Label,
bgSprite: cc.Sprite,
bgLandsSprite: cc.Sprite,
logoName: cc.Sprite,
bgChar: cc.Sprite,
logText: cc.Label,
bgMask: cc.Sprite
},
checkServerAvailable: function(callback) { callback(true, ""); },
showResetResDialog: function() {
if (cc.sys.os == cc.sys.OS_ANDROID) {
var e = function() {
jsb.reflection.callStaticMethod("com/openew/game/utils/NativeCall", "cleanRes", "()V");
setTimeout(function() {
cc.audioEngine.stopAll();
cc.game.restart();
}, 1e3);
};
cc.loader.loadRes("Prefabs/alertPanel", function(t, i) {
if (t) {
cc.log("载入预制资源失败, 原因:" + t);
e();
} else if (i instanceof cc.Prefab) {
var o = cc.instantiate(i);
o.x = 0;
o.y = 0;
cc.find("Canvas").addChild(o);
var n = o.getComponent("alertPanel");
n.setHint("确定");
n.setTitle("游戏资源加载失败，现进行清除缓存并重新启动？(如果资源加载依然失败，请先退出游戏，并且进行手动清除缓存操作)");
n.setCallback(e);
if (cc.sys.platform != cc.sys.WECHAT_GAME) {
o.scale = 0;
var a = cc.scaleTo(.4, .5).easing(cc.easeBackOut());
o.runAction(a);
}
} else {
cc.log("你载入的不是预制资源!");
e();
}
});
}
},
showServerUnavailbleAlertPanel: function(e, t, i) {
cc.loader.loadRes("Prefabs/alertPanel", function(o, n) {
if (o) {
cc.log("载入预制资源失败, 原因:" + o);
i(!0);
} else if (n instanceof cc.Prefab) {
var a = cc.instantiate(n);
a.x = 0;
a.y = 0;
cc.find("Canvas").addChild(a);
var r = a.getComponent("alertPanel"), s = window.GameLogic.confirmLoginFailed().tip;
r.setHint(e);
r.setTitle(t);
r.setCallback(i);
r.setTip(s);
if (cc.sys.platform != cc.sys.WECHAT_GAME) {
a.scale = 0;
var c = cc.scaleTo(.4, .5).easing(cc.easeBackOut());
a.runAction(c);
}
} else {
cc.log("你载入的不是预制资源!");
i(!0);
}
});
},
wxLoadSubpackage: function(t) {
this.updateLoadingProgress(0, "载入中");
var i = this;
(function(t, o) {
if (wx.loadSubpackage) wx.loadSubpackage({
name: t,
success: function(e) {
o && o();
},
fail: function(e) {
console.error(e);
}
}).onProgressUpdate(function(e) {
console.log("下载进度", t, e.progress);
console.log("已经下载的数据长度", t, e.totalBytesWritten);
console.log("预期需要下载的数据总长度", t, e.totalBytesExpectedToWrite);
i.updateLoadingProgress(e.progress / 100, "载入中");
}); else {
e("subpackages/" + t + "/game.js");
o && o();
}
})("GameLogic", function() {
i.updateLoadingProgress(0, "载入完成");
t();
});
},
jdLoadSubpackage: function(t) {
this.updateLoadingProgress(0, "载入中");
var i = this;
(function(t, o) {
if (jd.loadSubpackage) {
console.log("jd.loadSubpackage");
jd.loadSubpackage({
name: t,
success: function(e) {
o && o();
},
fail: function(e) {
console.error(e);
}
}).onProgressUpdate(function(e) {
console.log("下载进度", t, e.progress);
console.log("已经下载的数据长度", t, e.totalBytesWritten);
console.log("预期需要下载的数据总长度", t, e.totalBytesExpectedToWrite);
i.updateLoadingProgress(e.progress / 100, "载入中");
});
} else {
e("subpackages/" + t + "/game.js");
o && o();
}
})("GameLogic", function() {
i.updateLoadingProgress(0, "载入完成");
t();
});
},
checkSvrAndLoadGame: function() { this.startGame(); },
startGame: function() {
console.log("startGame....");
this.updateLoadingProgress(0);
if ((!cc.sys.isNative || cc.sys.platform == cc.sys.OPPO_GAME || cc.sys.platform == cc.sys.HUAWEI_GAME || cc.sys.platform == cc.sys.VIVO_GAME) && cc.sys.platform == cc.sys.WECHAT_GAME) {
cc.macro.ENABLE_CULLING = !1;
cc.game.once(cc.game.EVENT_RENDERER_INITED, function() {
var e = cc.Texture2D.prototype.handleLoadedTexture;
cc.Texture2D.prototype.handleLoadedTexture = function(t) {
e.call(this, t);
this._image.src = "";
};
});
}
window.GameLogic.entry();
},
shouldLoadSubPackage: function() {
return cc.sys.platform == cc.sys.WECHAT_GAME && (!(window.GameLogic && window.GameLogic.isTTGame && window.GameLogic.isTTGame()) && (window._isJdGame || window._isMtGame, 
!0));
},
uploadLaunchOptions: function() {},
fillLogo: function(e) {
var t = this, i = e;
i || (i = window.GameLogic.getLocale());
var o = window.GameLogic.getChannel(), n = window.GameLogic.getSubChannel();
if ("td_openew_aborad" == o) {
var a = "logo/logo_openew_en";
"hk" == i && (i = "tw");
"tw" != i && "kr" != i || (a = "logo/logo_openew_" + i);
cc.loader.loadRes(a, cc.SpriteFrame, function(e, i) {
if (e) console.error(e); else {
t.logoName.spriteFrame = i;
t.logoName.node.opacity = 255;
console.log(i);
}
});
} else if ("td_openew_jp" == o) {
a = "logo/logo_openew_jp";
cc.loader.loadRes(a, cc.SpriteFrame, function(e, i) {
if (e) console.error(e); else {
t.logoName.spriteFrame = i;
t.logoName.node.opacity = 255;
console.log(i);
}
});
} else if ("td_openew_ru" == o) {
a = "logo/logo_openew_ru";
cc.loader.loadRes(a, cc.SpriteFrame, function(e, i) {
if (e) console.error(e); else {
t.logoName.spriteFrame = i;
t.logoName.node.opacity = 255;
console.log(i);
}
});
} else if ("td_openew_dameng" == o) {
var r = this, s = window.GameLogic.getExtraGameId();
if ("openew" == s || "mofa" == s) {
a = "logo/logo_" + s;
cc.loader.loadRes(a, cc.SpriteFrame, function(e, t) {
if (e) console.error(e); else {
r.logoName.spriteFrame = t;
r.logoName.node.opacity = 255;
console.log(t);
}
});
} else r.logoName.node.opacity = 255;
} else if ("td_openew_tianjing" == o) {
r = this, a = "logo/logo_tianjing_xiaoxiao";
var c = window.GameLogic.getGameId();
console.log("gameId: " + c);
if (c) if ("20085" == c || "20094" == c || "20097" == c || "20100" == c || "20112" == c || "20115" == c || "20142" == c) {
a = "logo/logo_tianjing_xiaoxiao";
r.bgSprite.node.opacity = 255;
} else if ("20088" == c || "20091" == c || "20109" == c) {
a = "logo/logo_tianjing_shilaimu";
r.bgSprite.node.opacity = 255;
} else if ("20118" == c || "20124" == c || "20130" == c || "20136" == c) {
a = "logo/logo_tianjing_zhijian";
r.bgSprite.node.opacity = 255;
} else if ("20121" == c || "20127" == c || "20133" == c || "20139" == c) {
a = "logo/logo_tianjing_baowei";
r.bgSprite.node.opacity = 255;
} else if ("20175" == c) {
a = "logo/logo_tianjing_mofawudi";
cc.loader.loadRes("logo/loading_tianjing_mofawudi", cc.SpriteFrame, function(e, t) {
if (e) console.error(e); else {
r.bgSprite.spriteFrame = t;
r.bgSprite.node.opacity = 255;
console.log(t);
}
});
} else r.bgSprite.node.opacity = 255;
cc.loader.loadRes(a, cc.SpriteFrame, function(e, t) {
if (e) console.error(e); else {
r.logoName.spriteFrame = t;
r.logoName.node.opacity = 255;
console.log(t);
}
});
} else if ("td_openew_qianguo" == o) {
var l = window.GameLogic.getApkVersion();
"qghard" == n ? this.logoName.node.opacity = 255 : l > 200 && (this.logoName.node.opacity = 255);
} else if ("td_openew_hgame" == o) {
r = this;
if (cc.sys.isMobile) {
r.bgLandsSprite.node.opacity = 0;
r.bgSprite.node.opacity = 255;
r.logoName.node.opacity = 255;
} else {
r.bgLandsSprite.node.opacity = 255;
r.bgSprite.node.opacity = 0;
r.logoName.node.opacity = 0;
r.progressText.node.opacity = 0;
var d = cc.view.getCanvasSize();
d.width /= cc.view.getScaleX();
d.height /= cc.view.getScaleY();
var u = r.bgLandsSprite.node.width, g = r.bgLandsSprite.node.height, f = d.width / u, m = d.height / g, p = f > m ? m : f;
r.bgLandsSprite.node.scaleX = p;
r.bgLandsSprite.node.scaleY = p;
}
}
this.checkSvrAndLoadGame();
},
onLoad: function() {
this.uploadLaunchOptions();
cc.sys.HUAWEI_GAME || (cc.sys.HUAWEI_GAME = 110);
this.updateLoadingProgress(0);
this.adjustBg();
setTimeout(function() {
var e = JSON.stringify({
msg: "onShowLoading",
args: {}
});
cc.native.callNative(e);
}, 1);
window.GameLogic || (window.GameLogic = {});
window.GameLogic.updateLoadingProgress = this.updateLoadingProgress.bind(this);
window.GameLogic.updateLoadingHint = this.updateLoadingHint.bind(this);
window.GameLogic.destroyLoading = this.destroyLoading.bind(this);
window.GameLogic.checkServerAvailable = this.checkServerAvailable.bind(this);
window.GameLogic.showResetResDialog = this.showResetResDialog.bind(this);
if (this.shouldLoadSubPackage()) {
var e = this;
window._isJdGame ? this.jdLoadSubpackage(function() {
window.GameLogic.prepareUpdate(e.fillLogo.bind(e));
}) : this.wxLoadSubpackage(function() {
window.GameLogic.prepareUpdate(e.fillLogo.bind(e));
});
} else window.GameLogic.prepareUpdate(this.fillLogo.bind(this));
},
start: function() {
window.GameLogic && window.GameLogic.start && window.GameLogic.start();
},
update: function(e) {
window.GameLogic && window.GameLogic.update && window.GameLogic.update(e);
},
onDestroy: function() {
window.GameLogic && window.GameLogic.destroy && window.GameLogic.destroy();
},
adjustBg: function() {
var e = cc.view.getCanvasSize();
e.width /= cc.view.getScaleX();
e.height /= cc.view.getScaleY();
var t = this.bgSprite.node.width, i = this.bgSprite.node.height, o = e.width / t, n = e.height / i, a = o > n ? o : n;
this.bgSprite.node.scaleX = a;
this.bgSprite.node.scaleY = a;
console.log(this.bgSprite, e, o, n);
var r = e.width / this.bgChar.node.width;
this.bgChar.node.scaleX = r;
this.bgChar.node.scaleY = r;
},
updateLoadingProgress: function(e, t) {
if (void 0 != e) if (e >= 1 || e <= 0) {
this.progressBar.progress = 0;
this.progressBar.node.opacity = 0;
this.progressText.string = t || "";
} else {
this.progressBar.progress = e;
this.progressBar.node.opacity = 255;
this.progressText.string = t || Math.floor(100 * e) + "%";
}
},
updateLoadingHint: function(e) {
this.progressText.string = e;
},
destroyLoading: function() {
var e = cc.find("Canvas");
if (this.progressBar) {
this.progressBar.destroy();
this.progressBar = null;
}
if (this.progressText) {
this.progressText.destroy();
this.progressText = null;
}
if (this.bgSprite) {
this.bgSprite.destroy();
this.bgSprite = null;
}
if (this.bgLandsSprite) {
this.bgLandsSprite.destroy();
this.bgLandsSprite = null;
}
if (this.logText) {
this.logText.destroy();
this.logText = null;
}
if (this.logoName) {
this.logoName.destroy();
this.logoName = null;
}
if (this.bgChar) {
this.bgChar.destroy();
this.bgChar = null;
}
if (this.bgMask) {
this.bgMask.destroy();
this.bgMask = null;
}
console.log("destroy loading " + e.children.length);
}
});
cc._RF.pop();
}, {} ],
MyLog: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "7882fCVVAVC2b5+8qt2ndzs", "MyLog");
cc.Class({
extends: cc.Component,
properties: {
label: cc.Node,
view: cc.Node
},
onLoad: function() {
console.log("查看执行顺序mylog");
window.GameLogic.addText = this.AddLog.bind(this);
},
start: function() {
cc.systemEvent.on("keydown", this.onKeyDown, this);
},
onKeyDown: function(e) {
e.keyCode == cc.macro.KEY.j && window.GameLogic.addText("----");
},
AddLog: function(e) {
if (this.label) try {
var t = cc.instantiate(this.label);
t.getComponent(cc.Label).string = e;
t.active = !0;
this.view.addChild(t);
t.setSiblingIndex(0);
this.view.setContentSize(this.view.width, t.height * this.view.childrenCount);
} catch (e) {
console.error(e);
} else console.log("没绑自己啊");
},
update: function(e) {}
});
cc._RF.pop();
}, {} ],
alertPanel: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "f4046kZcFdIYb/TcQLNq/1M", "alertPanel");
cc.Class({
extends: cc.Component,
properties: {
hint: cc.Label,
title: cc.Label,
tip: cc.Label,
confirmBtn: cc.Button,
_callback: Function
},
onConfirm: function() {
if (this._callback) {
this._callback();
this._callback = null;
}
this.node.parent.removeChild(this.node);
},
setHint: function(e) {
this.hint.string = e;
},
setTitle: function(e) {
this.title.string = e;
},
setCallback: function(e) {
this._callback = e;
},
setTip: function(e) {
this.tip.string = e;
}
});
cc._RF.pop();
}, {} ]
}, {}, ["3DCamera", "Entry", "MyLog", "alertPanel"]);
