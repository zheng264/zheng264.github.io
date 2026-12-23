"use strict";

var __awaiter = this && this.__awaiter || function(n, t, e, r) {
function o(n) {
return n instanceof e ? n : new e(function(t) {
t(n);
});
}
return new (e || (e = Promise))(function(e, i) {
function u(n) {
try {
c(r.next(n));
} catch (n) {
i(n);
}
}
function a(n) {
try {
c(r.throw(n));
} catch (n) {
i(n);
}
}
function c(n) {
n.done ? e(n.value) : o(n.value).then(u, a);
}
c((r = r.apply(n, t || [])).next());
});
}, __generator = this && this.__generator || function(n, t) {
var e, r, o, i, u = {
label: 0,
sent: function() {
if (1 & o[0]) throw o[1];
return o[1];
},
trys: [],
ops: []
};
return i = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function a(n) {
return function(t) {
return c([ n, t ]);
};
}
function c(i) {
if (e) throw new TypeError("Generator is already executing.");
for (;u; ) try {
if (e = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return) && o.call(r), 
0) : r.next) && !(o = o.call(r, i[1])).done) return o;
(r = 0, o) && (i = [ 2 & i[0], o.value ]);
switch (i[0]) {
case 0:
case 1:
o = i;
break;

case 4:
u.label++;
return {
value: i[1],
done: !1
};

case 5:
u.label++;
r = i[1];
i = [ 0 ];
continue;

case 7:
i = u.ops.pop();
u.trys.pop();
continue;

default:
if (!(o = u.trys, o = o.length > 0 && o[o.length - 1]) && (6 === i[0] || 2 === i[0])) {
u = 0;
continue;
}
if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
u.label = i[1];
break;
}
if (6 === i[0] && u.label < o[1]) {
u.label = o[1];
o = i;
break;
}
if (o && u.label < o[2]) {
u.label = o[2];
u.ops.push(i);
break;
}
o[2] && u.ops.pop();
u.trys.pop();
continue;
}
i = t.call(n, u);
} catch (n) {
i = [ 6, n ];
r = 0;
} finally {
e = o = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
}, GameSubLogic = function() {
function n() {}
Object.defineProperty(n, "inst", {
get: function() {
null == this._inst && (this._inst = new n());
return this._inst;
},
enumerable: !0,
configurable: !0
});
n.prototype.enterGame = function() {
return __awaiter(this, void 0, void 0, function() {
return __generator(this, function(n) {
console.log("GameSubLogic enterGame!");
return [ 2 ];
});
});
};
n._inst = null;
return n;
}();

function main() {
try {
GameSubLogic.inst.enterGame();
} catch (n) {
console.log(n);
}
}

window.GameSubLogic || (window.GameSubLogic = {});

window.GameSubLogic.entry = main;