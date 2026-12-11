"use strict";
var ReactlogViewer = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/lodash/_listCacheClear.js
  var require_listCacheClear = __commonJS({
    "node_modules/lodash/_listCacheClear.js"(exports, module) {
      function listCacheClear() {
        this.__data__ = [];
        this.size = 0;
      }
      module.exports = listCacheClear;
    }
  });

  // node_modules/lodash/eq.js
  var require_eq = __commonJS({
    "node_modules/lodash/eq.js"(exports, module) {
      function eq(value, other) {
        return value === other || value !== value && other !== other;
      }
      module.exports = eq;
    }
  });

  // node_modules/lodash/_assocIndexOf.js
  var require_assocIndexOf = __commonJS({
    "node_modules/lodash/_assocIndexOf.js"(exports, module) {
      var eq = require_eq();
      function assocIndexOf(array, key) {
        var length = array.length;
        while (length--) {
          if (eq(array[length][0], key)) {
            return length;
          }
        }
        return -1;
      }
      module.exports = assocIndexOf;
    }
  });

  // node_modules/lodash/_listCacheDelete.js
  var require_listCacheDelete = __commonJS({
    "node_modules/lodash/_listCacheDelete.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      var arrayProto = Array.prototype;
      var splice = arrayProto.splice;
      function listCacheDelete(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          return false;
        }
        var lastIndex = data.length - 1;
        if (index == lastIndex) {
          data.pop();
        } else {
          splice.call(data, index, 1);
        }
        --this.size;
        return true;
      }
      module.exports = listCacheDelete;
    }
  });

  // node_modules/lodash/_listCacheGet.js
  var require_listCacheGet = __commonJS({
    "node_modules/lodash/_listCacheGet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheGet(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        return index < 0 ? void 0 : data[index][1];
      }
      module.exports = listCacheGet;
    }
  });

  // node_modules/lodash/_listCacheHas.js
  var require_listCacheHas = __commonJS({
    "node_modules/lodash/_listCacheHas.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheHas(key) {
        return assocIndexOf(this.__data__, key) > -1;
      }
      module.exports = listCacheHas;
    }
  });

  // node_modules/lodash/_listCacheSet.js
  var require_listCacheSet = __commonJS({
    "node_modules/lodash/_listCacheSet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheSet(key, value) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          ++this.size;
          data.push([key, value]);
        } else {
          data[index][1] = value;
        }
        return this;
      }
      module.exports = listCacheSet;
    }
  });

  // node_modules/lodash/_ListCache.js
  var require_ListCache = __commonJS({
    "node_modules/lodash/_ListCache.js"(exports, module) {
      var listCacheClear = require_listCacheClear();
      var listCacheDelete = require_listCacheDelete();
      var listCacheGet = require_listCacheGet();
      var listCacheHas = require_listCacheHas();
      var listCacheSet = require_listCacheSet();
      function ListCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      ListCache.prototype.clear = listCacheClear;
      ListCache.prototype["delete"] = listCacheDelete;
      ListCache.prototype.get = listCacheGet;
      ListCache.prototype.has = listCacheHas;
      ListCache.prototype.set = listCacheSet;
      module.exports = ListCache;
    }
  });

  // node_modules/lodash/_stackClear.js
  var require_stackClear = __commonJS({
    "node_modules/lodash/_stackClear.js"(exports, module) {
      var ListCache = require_ListCache();
      function stackClear() {
        this.__data__ = new ListCache();
        this.size = 0;
      }
      module.exports = stackClear;
    }
  });

  // node_modules/lodash/_stackDelete.js
  var require_stackDelete = __commonJS({
    "node_modules/lodash/_stackDelete.js"(exports, module) {
      function stackDelete(key) {
        var data = this.__data__, result = data["delete"](key);
        this.size = data.size;
        return result;
      }
      module.exports = stackDelete;
    }
  });

  // node_modules/lodash/_stackGet.js
  var require_stackGet = __commonJS({
    "node_modules/lodash/_stackGet.js"(exports, module) {
      function stackGet(key) {
        return this.__data__.get(key);
      }
      module.exports = stackGet;
    }
  });

  // node_modules/lodash/_stackHas.js
  var require_stackHas = __commonJS({
    "node_modules/lodash/_stackHas.js"(exports, module) {
      function stackHas(key) {
        return this.__data__.has(key);
      }
      module.exports = stackHas;
    }
  });

  // node_modules/lodash/_freeGlobal.js
  var require_freeGlobal = __commonJS({
    "node_modules/lodash/_freeGlobal.js"(exports, module) {
      var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
      module.exports = freeGlobal;
    }
  });

  // node_modules/lodash/_root.js
  var require_root = __commonJS({
    "node_modules/lodash/_root.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeSelf = typeof self == "object" && self && self.Object === Object && self;
      var root = freeGlobal || freeSelf || Function("return this")();
      module.exports = root;
    }
  });

  // node_modules/lodash/_Symbol.js
  var require_Symbol = __commonJS({
    "node_modules/lodash/_Symbol.js"(exports, module) {
      var root = require_root();
      var Symbol2 = root.Symbol;
      module.exports = Symbol2;
    }
  });

  // node_modules/lodash/_getRawTag.js
  var require_getRawTag = __commonJS({
    "node_modules/lodash/_getRawTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var nativeObjectToString = objectProto.toString;
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function getRawTag(value) {
        var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
        try {
          value[symToStringTag] = void 0;
          var unmasked = true;
        } catch (e) {
        }
        var result = nativeObjectToString.call(value);
        if (unmasked) {
          if (isOwn) {
            value[symToStringTag] = tag;
          } else {
            delete value[symToStringTag];
          }
        }
        return result;
      }
      module.exports = getRawTag;
    }
  });

  // node_modules/lodash/_objectToString.js
  var require_objectToString = __commonJS({
    "node_modules/lodash/_objectToString.js"(exports, module) {
      var objectProto = Object.prototype;
      var nativeObjectToString = objectProto.toString;
      function objectToString(value) {
        return nativeObjectToString.call(value);
      }
      module.exports = objectToString;
    }
  });

  // node_modules/lodash/_baseGetTag.js
  var require_baseGetTag = __commonJS({
    "node_modules/lodash/_baseGetTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var getRawTag = require_getRawTag();
      var objectToString = require_objectToString();
      var nullTag = "[object Null]";
      var undefinedTag = "[object Undefined]";
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function baseGetTag(value) {
        if (value == null) {
          return value === void 0 ? undefinedTag : nullTag;
        }
        return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
      }
      module.exports = baseGetTag;
    }
  });

  // node_modules/lodash/isObject.js
  var require_isObject = __commonJS({
    "node_modules/lodash/isObject.js"(exports, module) {
      function isObject(value) {
        var type = typeof value;
        return value != null && (type == "object" || type == "function");
      }
      module.exports = isObject;
    }
  });

  // node_modules/lodash/isFunction.js
  var require_isFunction = __commonJS({
    "node_modules/lodash/isFunction.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObject = require_isObject();
      var asyncTag = "[object AsyncFunction]";
      var funcTag = "[object Function]";
      var genTag = "[object GeneratorFunction]";
      var proxyTag = "[object Proxy]";
      function isFunction(value) {
        if (!isObject(value)) {
          return false;
        }
        var tag = baseGetTag(value);
        return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
      }
      module.exports = isFunction;
    }
  });

  // node_modules/lodash/_coreJsData.js
  var require_coreJsData = __commonJS({
    "node_modules/lodash/_coreJsData.js"(exports, module) {
      var root = require_root();
      var coreJsData = root["__core-js_shared__"];
      module.exports = coreJsData;
    }
  });

  // node_modules/lodash/_isMasked.js
  var require_isMasked = __commonJS({
    "node_modules/lodash/_isMasked.js"(exports, module) {
      var coreJsData = require_coreJsData();
      var maskSrcKey = (function() {
        var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
        return uid ? "Symbol(src)_1." + uid : "";
      })();
      function isMasked(func) {
        return !!maskSrcKey && maskSrcKey in func;
      }
      module.exports = isMasked;
    }
  });

  // node_modules/lodash/_toSource.js
  var require_toSource = __commonJS({
    "node_modules/lodash/_toSource.js"(exports, module) {
      var funcProto = Function.prototype;
      var funcToString = funcProto.toString;
      function toSource(func) {
        if (func != null) {
          try {
            return funcToString.call(func);
          } catch (e) {
          }
          try {
            return func + "";
          } catch (e) {
          }
        }
        return "";
      }
      module.exports = toSource;
    }
  });

  // node_modules/lodash/_baseIsNative.js
  var require_baseIsNative = __commonJS({
    "node_modules/lodash/_baseIsNative.js"(exports, module) {
      var isFunction = require_isFunction();
      var isMasked = require_isMasked();
      var isObject = require_isObject();
      var toSource = require_toSource();
      var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
      var reIsHostCtor = /^\[object .+?Constructor\]$/;
      var funcProto = Function.prototype;
      var objectProto = Object.prototype;
      var funcToString = funcProto.toString;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var reIsNative = RegExp(
        "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
      );
      function baseIsNative(value) {
        if (!isObject(value) || isMasked(value)) {
          return false;
        }
        var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
        return pattern.test(toSource(value));
      }
      module.exports = baseIsNative;
    }
  });

  // node_modules/lodash/_getValue.js
  var require_getValue = __commonJS({
    "node_modules/lodash/_getValue.js"(exports, module) {
      function getValue(object, key) {
        return object == null ? void 0 : object[key];
      }
      module.exports = getValue;
    }
  });

  // node_modules/lodash/_getNative.js
  var require_getNative = __commonJS({
    "node_modules/lodash/_getNative.js"(exports, module) {
      var baseIsNative = require_baseIsNative();
      var getValue = require_getValue();
      function getNative(object, key) {
        var value = getValue(object, key);
        return baseIsNative(value) ? value : void 0;
      }
      module.exports = getNative;
    }
  });

  // node_modules/lodash/_Map.js
  var require_Map = __commonJS({
    "node_modules/lodash/_Map.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Map2 = getNative(root, "Map");
      module.exports = Map2;
    }
  });

  // node_modules/lodash/_nativeCreate.js
  var require_nativeCreate = __commonJS({
    "node_modules/lodash/_nativeCreate.js"(exports, module) {
      var getNative = require_getNative();
      var nativeCreate = getNative(Object, "create");
      module.exports = nativeCreate;
    }
  });

  // node_modules/lodash/_hashClear.js
  var require_hashClear = __commonJS({
    "node_modules/lodash/_hashClear.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      function hashClear() {
        this.__data__ = nativeCreate ? nativeCreate(null) : {};
        this.size = 0;
      }
      module.exports = hashClear;
    }
  });

  // node_modules/lodash/_hashDelete.js
  var require_hashDelete = __commonJS({
    "node_modules/lodash/_hashDelete.js"(exports, module) {
      function hashDelete(key) {
        var result = this.has(key) && delete this.__data__[key];
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = hashDelete;
    }
  });

  // node_modules/lodash/_hashGet.js
  var require_hashGet = __commonJS({
    "node_modules/lodash/_hashGet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashGet(key) {
        var data = this.__data__;
        if (nativeCreate) {
          var result = data[key];
          return result === HASH_UNDEFINED ? void 0 : result;
        }
        return hasOwnProperty.call(data, key) ? data[key] : void 0;
      }
      module.exports = hashGet;
    }
  });

  // node_modules/lodash/_hashHas.js
  var require_hashHas = __commonJS({
    "node_modules/lodash/_hashHas.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashHas(key) {
        var data = this.__data__;
        return nativeCreate ? data[key] !== void 0 : hasOwnProperty.call(data, key);
      }
      module.exports = hashHas;
    }
  });

  // node_modules/lodash/_hashSet.js
  var require_hashSet = __commonJS({
    "node_modules/lodash/_hashSet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      function hashSet(key, value) {
        var data = this.__data__;
        this.size += this.has(key) ? 0 : 1;
        data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
        return this;
      }
      module.exports = hashSet;
    }
  });

  // node_modules/lodash/_Hash.js
  var require_Hash = __commonJS({
    "node_modules/lodash/_Hash.js"(exports, module) {
      var hashClear = require_hashClear();
      var hashDelete = require_hashDelete();
      var hashGet = require_hashGet();
      var hashHas = require_hashHas();
      var hashSet = require_hashSet();
      function Hash(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      Hash.prototype.clear = hashClear;
      Hash.prototype["delete"] = hashDelete;
      Hash.prototype.get = hashGet;
      Hash.prototype.has = hashHas;
      Hash.prototype.set = hashSet;
      module.exports = Hash;
    }
  });

  // node_modules/lodash/_mapCacheClear.js
  var require_mapCacheClear = __commonJS({
    "node_modules/lodash/_mapCacheClear.js"(exports, module) {
      var Hash = require_Hash();
      var ListCache = require_ListCache();
      var Map2 = require_Map();
      function mapCacheClear() {
        this.size = 0;
        this.__data__ = {
          "hash": new Hash(),
          "map": new (Map2 || ListCache)(),
          "string": new Hash()
        };
      }
      module.exports = mapCacheClear;
    }
  });

  // node_modules/lodash/_isKeyable.js
  var require_isKeyable = __commonJS({
    "node_modules/lodash/_isKeyable.js"(exports, module) {
      function isKeyable(value) {
        var type = typeof value;
        return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
      }
      module.exports = isKeyable;
    }
  });

  // node_modules/lodash/_getMapData.js
  var require_getMapData = __commonJS({
    "node_modules/lodash/_getMapData.js"(exports, module) {
      var isKeyable = require_isKeyable();
      function getMapData(map, key) {
        var data = map.__data__;
        return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
      }
      module.exports = getMapData;
    }
  });

  // node_modules/lodash/_mapCacheDelete.js
  var require_mapCacheDelete = __commonJS({
    "node_modules/lodash/_mapCacheDelete.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheDelete(key) {
        var result = getMapData(this, key)["delete"](key);
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = mapCacheDelete;
    }
  });

  // node_modules/lodash/_mapCacheGet.js
  var require_mapCacheGet = __commonJS({
    "node_modules/lodash/_mapCacheGet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheGet(key) {
        return getMapData(this, key).get(key);
      }
      module.exports = mapCacheGet;
    }
  });

  // node_modules/lodash/_mapCacheHas.js
  var require_mapCacheHas = __commonJS({
    "node_modules/lodash/_mapCacheHas.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheHas(key) {
        return getMapData(this, key).has(key);
      }
      module.exports = mapCacheHas;
    }
  });

  // node_modules/lodash/_mapCacheSet.js
  var require_mapCacheSet = __commonJS({
    "node_modules/lodash/_mapCacheSet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheSet(key, value) {
        var data = getMapData(this, key), size = data.size;
        data.set(key, value);
        this.size += data.size == size ? 0 : 1;
        return this;
      }
      module.exports = mapCacheSet;
    }
  });

  // node_modules/lodash/_MapCache.js
  var require_MapCache = __commonJS({
    "node_modules/lodash/_MapCache.js"(exports, module) {
      var mapCacheClear = require_mapCacheClear();
      var mapCacheDelete = require_mapCacheDelete();
      var mapCacheGet = require_mapCacheGet();
      var mapCacheHas = require_mapCacheHas();
      var mapCacheSet = require_mapCacheSet();
      function MapCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      MapCache.prototype.clear = mapCacheClear;
      MapCache.prototype["delete"] = mapCacheDelete;
      MapCache.prototype.get = mapCacheGet;
      MapCache.prototype.has = mapCacheHas;
      MapCache.prototype.set = mapCacheSet;
      module.exports = MapCache;
    }
  });

  // node_modules/lodash/_stackSet.js
  var require_stackSet = __commonJS({
    "node_modules/lodash/_stackSet.js"(exports, module) {
      var ListCache = require_ListCache();
      var Map2 = require_Map();
      var MapCache = require_MapCache();
      var LARGE_ARRAY_SIZE = 200;
      function stackSet(key, value) {
        var data = this.__data__;
        if (data instanceof ListCache) {
          var pairs = data.__data__;
          if (!Map2 || pairs.length < LARGE_ARRAY_SIZE - 1) {
            pairs.push([key, value]);
            this.size = ++data.size;
            return this;
          }
          data = this.__data__ = new MapCache(pairs);
        }
        data.set(key, value);
        this.size = data.size;
        return this;
      }
      module.exports = stackSet;
    }
  });

  // node_modules/lodash/_Stack.js
  var require_Stack = __commonJS({
    "node_modules/lodash/_Stack.js"(exports, module) {
      var ListCache = require_ListCache();
      var stackClear = require_stackClear();
      var stackDelete = require_stackDelete();
      var stackGet = require_stackGet();
      var stackHas = require_stackHas();
      var stackSet = require_stackSet();
      function Stack(entries) {
        var data = this.__data__ = new ListCache(entries);
        this.size = data.size;
      }
      Stack.prototype.clear = stackClear;
      Stack.prototype["delete"] = stackDelete;
      Stack.prototype.get = stackGet;
      Stack.prototype.has = stackHas;
      Stack.prototype.set = stackSet;
      module.exports = Stack;
    }
  });

  // node_modules/lodash/_arrayEach.js
  var require_arrayEach = __commonJS({
    "node_modules/lodash/_arrayEach.js"(exports, module) {
      function arrayEach(array, iteratee) {
        var index = -1, length = array == null ? 0 : array.length;
        while (++index < length) {
          if (iteratee(array[index], index, array) === false) {
            break;
          }
        }
        return array;
      }
      module.exports = arrayEach;
    }
  });

  // node_modules/lodash/_defineProperty.js
  var require_defineProperty = __commonJS({
    "node_modules/lodash/_defineProperty.js"(exports, module) {
      var getNative = require_getNative();
      var defineProperty = (function() {
        try {
          var func = getNative(Object, "defineProperty");
          func({}, "", {});
          return func;
        } catch (e) {
        }
      })();
      module.exports = defineProperty;
    }
  });

  // node_modules/lodash/_baseAssignValue.js
  var require_baseAssignValue = __commonJS({
    "node_modules/lodash/_baseAssignValue.js"(exports, module) {
      var defineProperty = require_defineProperty();
      function baseAssignValue(object, key, value) {
        if (key == "__proto__" && defineProperty) {
          defineProperty(object, key, {
            "configurable": true,
            "enumerable": true,
            "value": value,
            "writable": true
          });
        } else {
          object[key] = value;
        }
      }
      module.exports = baseAssignValue;
    }
  });

  // node_modules/lodash/_assignValue.js
  var require_assignValue = __commonJS({
    "node_modules/lodash/_assignValue.js"(exports, module) {
      var baseAssignValue = require_baseAssignValue();
      var eq = require_eq();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function assignValue(object, key, value) {
        var objValue = object[key];
        if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) || value === void 0 && !(key in object)) {
          baseAssignValue(object, key, value);
        }
      }
      module.exports = assignValue;
    }
  });

  // node_modules/lodash/_copyObject.js
  var require_copyObject = __commonJS({
    "node_modules/lodash/_copyObject.js"(exports, module) {
      var assignValue = require_assignValue();
      var baseAssignValue = require_baseAssignValue();
      function copyObject(source, props, object, customizer) {
        var isNew = !object;
        object || (object = {});
        var index = -1, length = props.length;
        while (++index < length) {
          var key = props[index];
          var newValue = customizer ? customizer(object[key], source[key], key, object, source) : void 0;
          if (newValue === void 0) {
            newValue = source[key];
          }
          if (isNew) {
            baseAssignValue(object, key, newValue);
          } else {
            assignValue(object, key, newValue);
          }
        }
        return object;
      }
      module.exports = copyObject;
    }
  });

  // node_modules/lodash/_baseTimes.js
  var require_baseTimes = __commonJS({
    "node_modules/lodash/_baseTimes.js"(exports, module) {
      function baseTimes(n, iteratee) {
        var index = -1, result = Array(n);
        while (++index < n) {
          result[index] = iteratee(index);
        }
        return result;
      }
      module.exports = baseTimes;
    }
  });

  // node_modules/lodash/isObjectLike.js
  var require_isObjectLike = __commonJS({
    "node_modules/lodash/isObjectLike.js"(exports, module) {
      function isObjectLike(value) {
        return value != null && typeof value == "object";
      }
      module.exports = isObjectLike;
    }
  });

  // node_modules/lodash/_baseIsArguments.js
  var require_baseIsArguments = __commonJS({
    "node_modules/lodash/_baseIsArguments.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObjectLike = require_isObjectLike();
      var argsTag = "[object Arguments]";
      function baseIsArguments(value) {
        return isObjectLike(value) && baseGetTag(value) == argsTag;
      }
      module.exports = baseIsArguments;
    }
  });

  // node_modules/lodash/isArguments.js
  var require_isArguments = __commonJS({
    "node_modules/lodash/isArguments.js"(exports, module) {
      var baseIsArguments = require_baseIsArguments();
      var isObjectLike = require_isObjectLike();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var propertyIsEnumerable = objectProto.propertyIsEnumerable;
      var isArguments = baseIsArguments(/* @__PURE__ */ (function() {
        return arguments;
      })()) ? baseIsArguments : function(value) {
        return isObjectLike(value) && hasOwnProperty.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
      };
      module.exports = isArguments;
    }
  });

  // node_modules/lodash/isArray.js
  var require_isArray = __commonJS({
    "node_modules/lodash/isArray.js"(exports, module) {
      var isArray = Array.isArray;
      module.exports = isArray;
    }
  });

  // node_modules/lodash/stubFalse.js
  var require_stubFalse = __commonJS({
    "node_modules/lodash/stubFalse.js"(exports, module) {
      function stubFalse() {
        return false;
      }
      module.exports = stubFalse;
    }
  });

  // node_modules/lodash/isBuffer.js
  var require_isBuffer = __commonJS({
    "node_modules/lodash/isBuffer.js"(exports, module) {
      var root = require_root();
      var stubFalse = require_stubFalse();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var Buffer2 = moduleExports ? root.Buffer : void 0;
      var nativeIsBuffer = Buffer2 ? Buffer2.isBuffer : void 0;
      var isBuffer = nativeIsBuffer || stubFalse;
      module.exports = isBuffer;
    }
  });

  // node_modules/lodash/_isIndex.js
  var require_isIndex = __commonJS({
    "node_modules/lodash/_isIndex.js"(exports, module) {
      var MAX_SAFE_INTEGER = 9007199254740991;
      var reIsUint = /^(?:0|[1-9]\d*)$/;
      function isIndex(value, length) {
        var type = typeof value;
        length = length == null ? MAX_SAFE_INTEGER : length;
        return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
      }
      module.exports = isIndex;
    }
  });

  // node_modules/lodash/isLength.js
  var require_isLength = __commonJS({
    "node_modules/lodash/isLength.js"(exports, module) {
      var MAX_SAFE_INTEGER = 9007199254740991;
      function isLength(value) {
        return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
      }
      module.exports = isLength;
    }
  });

  // node_modules/lodash/_baseIsTypedArray.js
  var require_baseIsTypedArray = __commonJS({
    "node_modules/lodash/_baseIsTypedArray.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isLength = require_isLength();
      var isObjectLike = require_isObjectLike();
      var argsTag = "[object Arguments]";
      var arrayTag = "[object Array]";
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var errorTag = "[object Error]";
      var funcTag = "[object Function]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var objectTag = "[object Object]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var weakMapTag = "[object WeakMap]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      var typedArrayTags = {};
      typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
      typedArrayTags[argsTag] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
      function baseIsTypedArray(value) {
        return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
      }
      module.exports = baseIsTypedArray;
    }
  });

  // node_modules/lodash/_baseUnary.js
  var require_baseUnary = __commonJS({
    "node_modules/lodash/_baseUnary.js"(exports, module) {
      function baseUnary(func) {
        return function(value) {
          return func(value);
        };
      }
      module.exports = baseUnary;
    }
  });

  // node_modules/lodash/_nodeUtil.js
  var require_nodeUtil = __commonJS({
    "node_modules/lodash/_nodeUtil.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var freeProcess = moduleExports && freeGlobal.process;
      var nodeUtil = (function() {
        try {
          var types = freeModule && freeModule.require && freeModule.require("util").types;
          if (types) {
            return types;
          }
          return freeProcess && freeProcess.binding && freeProcess.binding("util");
        } catch (e) {
        }
      })();
      module.exports = nodeUtil;
    }
  });

  // node_modules/lodash/isTypedArray.js
  var require_isTypedArray = __commonJS({
    "node_modules/lodash/isTypedArray.js"(exports, module) {
      var baseIsTypedArray = require_baseIsTypedArray();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
      var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
      module.exports = isTypedArray;
    }
  });

  // node_modules/lodash/_arrayLikeKeys.js
  var require_arrayLikeKeys = __commonJS({
    "node_modules/lodash/_arrayLikeKeys.js"(exports, module) {
      var baseTimes = require_baseTimes();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isIndex = require_isIndex();
      var isTypedArray = require_isTypedArray();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function arrayLikeKeys(value, inherited) {
        var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes(value.length, String) : [], length = result.length;
        for (var key in value) {
          if ((inherited || hasOwnProperty.call(value, key)) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
          (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
          isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
          isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
          isIndex(key, length)))) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = arrayLikeKeys;
    }
  });

  // node_modules/lodash/_isPrototype.js
  var require_isPrototype = __commonJS({
    "node_modules/lodash/_isPrototype.js"(exports, module) {
      var objectProto = Object.prototype;
      function isPrototype(value) {
        var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto;
        return value === proto;
      }
      module.exports = isPrototype;
    }
  });

  // node_modules/lodash/_overArg.js
  var require_overArg = __commonJS({
    "node_modules/lodash/_overArg.js"(exports, module) {
      function overArg(func, transform) {
        return function(arg) {
          return func(transform(arg));
        };
      }
      module.exports = overArg;
    }
  });

  // node_modules/lodash/_nativeKeys.js
  var require_nativeKeys = __commonJS({
    "node_modules/lodash/_nativeKeys.js"(exports, module) {
      var overArg = require_overArg();
      var nativeKeys = overArg(Object.keys, Object);
      module.exports = nativeKeys;
    }
  });

  // node_modules/lodash/_baseKeys.js
  var require_baseKeys = __commonJS({
    "node_modules/lodash/_baseKeys.js"(exports, module) {
      var isPrototype = require_isPrototype();
      var nativeKeys = require_nativeKeys();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseKeys(object) {
        if (!isPrototype(object)) {
          return nativeKeys(object);
        }
        var result = [];
        for (var key in Object(object)) {
          if (hasOwnProperty.call(object, key) && key != "constructor") {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = baseKeys;
    }
  });

  // node_modules/lodash/isArrayLike.js
  var require_isArrayLike = __commonJS({
    "node_modules/lodash/isArrayLike.js"(exports, module) {
      var isFunction = require_isFunction();
      var isLength = require_isLength();
      function isArrayLike(value) {
        return value != null && isLength(value.length) && !isFunction(value);
      }
      module.exports = isArrayLike;
    }
  });

  // node_modules/lodash/keys.js
  var require_keys = __commonJS({
    "node_modules/lodash/keys.js"(exports, module) {
      var arrayLikeKeys = require_arrayLikeKeys();
      var baseKeys = require_baseKeys();
      var isArrayLike = require_isArrayLike();
      function keys(object) {
        return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
      }
      module.exports = keys;
    }
  });

  // node_modules/lodash/_baseAssign.js
  var require_baseAssign = __commonJS({
    "node_modules/lodash/_baseAssign.js"(exports, module) {
      var copyObject = require_copyObject();
      var keys = require_keys();
      function baseAssign(object, source) {
        return object && copyObject(source, keys(source), object);
      }
      module.exports = baseAssign;
    }
  });

  // node_modules/lodash/_nativeKeysIn.js
  var require_nativeKeysIn = __commonJS({
    "node_modules/lodash/_nativeKeysIn.js"(exports, module) {
      function nativeKeysIn(object) {
        var result = [];
        if (object != null) {
          for (var key in Object(object)) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = nativeKeysIn;
    }
  });

  // node_modules/lodash/_baseKeysIn.js
  var require_baseKeysIn = __commonJS({
    "node_modules/lodash/_baseKeysIn.js"(exports, module) {
      var isObject = require_isObject();
      var isPrototype = require_isPrototype();
      var nativeKeysIn = require_nativeKeysIn();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseKeysIn(object) {
        if (!isObject(object)) {
          return nativeKeysIn(object);
        }
        var isProto = isPrototype(object), result = [];
        for (var key in object) {
          if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = baseKeysIn;
    }
  });

  // node_modules/lodash/keysIn.js
  var require_keysIn = __commonJS({
    "node_modules/lodash/keysIn.js"(exports, module) {
      var arrayLikeKeys = require_arrayLikeKeys();
      var baseKeysIn = require_baseKeysIn();
      var isArrayLike = require_isArrayLike();
      function keysIn2(object) {
        return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
      }
      module.exports = keysIn2;
    }
  });

  // node_modules/lodash/_baseAssignIn.js
  var require_baseAssignIn = __commonJS({
    "node_modules/lodash/_baseAssignIn.js"(exports, module) {
      var copyObject = require_copyObject();
      var keysIn2 = require_keysIn();
      function baseAssignIn(object, source) {
        return object && copyObject(source, keysIn2(source), object);
      }
      module.exports = baseAssignIn;
    }
  });

  // node_modules/lodash/_cloneBuffer.js
  var require_cloneBuffer = __commonJS({
    "node_modules/lodash/_cloneBuffer.js"(exports, module) {
      var root = require_root();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var Buffer2 = moduleExports ? root.Buffer : void 0;
      var allocUnsafe = Buffer2 ? Buffer2.allocUnsafe : void 0;
      function cloneBuffer(buffer, isDeep) {
        if (isDeep) {
          return buffer.slice();
        }
        var length = buffer.length, result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
        buffer.copy(result);
        return result;
      }
      module.exports = cloneBuffer;
    }
  });

  // node_modules/lodash/_copyArray.js
  var require_copyArray = __commonJS({
    "node_modules/lodash/_copyArray.js"(exports, module) {
      function copyArray(source, array) {
        var index = -1, length = source.length;
        array || (array = Array(length));
        while (++index < length) {
          array[index] = source[index];
        }
        return array;
      }
      module.exports = copyArray;
    }
  });

  // node_modules/lodash/_arrayFilter.js
  var require_arrayFilter = __commonJS({
    "node_modules/lodash/_arrayFilter.js"(exports, module) {
      function arrayFilter(array, predicate) {
        var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
        while (++index < length) {
          var value = array[index];
          if (predicate(value, index, array)) {
            result[resIndex++] = value;
          }
        }
        return result;
      }
      module.exports = arrayFilter;
    }
  });

  // node_modules/lodash/stubArray.js
  var require_stubArray = __commonJS({
    "node_modules/lodash/stubArray.js"(exports, module) {
      function stubArray() {
        return [];
      }
      module.exports = stubArray;
    }
  });

  // node_modules/lodash/_getSymbols.js
  var require_getSymbols = __commonJS({
    "node_modules/lodash/_getSymbols.js"(exports, module) {
      var arrayFilter = require_arrayFilter();
      var stubArray = require_stubArray();
      var objectProto = Object.prototype;
      var propertyIsEnumerable = objectProto.propertyIsEnumerable;
      var nativeGetSymbols = Object.getOwnPropertySymbols;
      var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
        if (object == null) {
          return [];
        }
        object = Object(object);
        return arrayFilter(nativeGetSymbols(object), function(symbol) {
          return propertyIsEnumerable.call(object, symbol);
        });
      };
      module.exports = getSymbols;
    }
  });

  // node_modules/lodash/_copySymbols.js
  var require_copySymbols = __commonJS({
    "node_modules/lodash/_copySymbols.js"(exports, module) {
      var copyObject = require_copyObject();
      var getSymbols = require_getSymbols();
      function copySymbols(source, object) {
        return copyObject(source, getSymbols(source), object);
      }
      module.exports = copySymbols;
    }
  });

  // node_modules/lodash/_arrayPush.js
  var require_arrayPush = __commonJS({
    "node_modules/lodash/_arrayPush.js"(exports, module) {
      function arrayPush(array, values) {
        var index = -1, length = values.length, offset = array.length;
        while (++index < length) {
          array[offset + index] = values[index];
        }
        return array;
      }
      module.exports = arrayPush;
    }
  });

  // node_modules/lodash/_getPrototype.js
  var require_getPrototype = __commonJS({
    "node_modules/lodash/_getPrototype.js"(exports, module) {
      var overArg = require_overArg();
      var getPrototype = overArg(Object.getPrototypeOf, Object);
      module.exports = getPrototype;
    }
  });

  // node_modules/lodash/_getSymbolsIn.js
  var require_getSymbolsIn = __commonJS({
    "node_modules/lodash/_getSymbolsIn.js"(exports, module) {
      var arrayPush = require_arrayPush();
      var getPrototype = require_getPrototype();
      var getSymbols = require_getSymbols();
      var stubArray = require_stubArray();
      var nativeGetSymbols = Object.getOwnPropertySymbols;
      var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
        var result = [];
        while (object) {
          arrayPush(result, getSymbols(object));
          object = getPrototype(object);
        }
        return result;
      };
      module.exports = getSymbolsIn;
    }
  });

  // node_modules/lodash/_copySymbolsIn.js
  var require_copySymbolsIn = __commonJS({
    "node_modules/lodash/_copySymbolsIn.js"(exports, module) {
      var copyObject = require_copyObject();
      var getSymbolsIn = require_getSymbolsIn();
      function copySymbolsIn(source, object) {
        return copyObject(source, getSymbolsIn(source), object);
      }
      module.exports = copySymbolsIn;
    }
  });

  // node_modules/lodash/_baseGetAllKeys.js
  var require_baseGetAllKeys = __commonJS({
    "node_modules/lodash/_baseGetAllKeys.js"(exports, module) {
      var arrayPush = require_arrayPush();
      var isArray = require_isArray();
      function baseGetAllKeys(object, keysFunc, symbolsFunc) {
        var result = keysFunc(object);
        return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
      }
      module.exports = baseGetAllKeys;
    }
  });

  // node_modules/lodash/_getAllKeys.js
  var require_getAllKeys = __commonJS({
    "node_modules/lodash/_getAllKeys.js"(exports, module) {
      var baseGetAllKeys = require_baseGetAllKeys();
      var getSymbols = require_getSymbols();
      var keys = require_keys();
      function getAllKeys(object) {
        return baseGetAllKeys(object, keys, getSymbols);
      }
      module.exports = getAllKeys;
    }
  });

  // node_modules/lodash/_getAllKeysIn.js
  var require_getAllKeysIn = __commonJS({
    "node_modules/lodash/_getAllKeysIn.js"(exports, module) {
      var baseGetAllKeys = require_baseGetAllKeys();
      var getSymbolsIn = require_getSymbolsIn();
      var keysIn2 = require_keysIn();
      function getAllKeysIn(object) {
        return baseGetAllKeys(object, keysIn2, getSymbolsIn);
      }
      module.exports = getAllKeysIn;
    }
  });

  // node_modules/lodash/_DataView.js
  var require_DataView = __commonJS({
    "node_modules/lodash/_DataView.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var DataView = getNative(root, "DataView");
      module.exports = DataView;
    }
  });

  // node_modules/lodash/_Promise.js
  var require_Promise = __commonJS({
    "node_modules/lodash/_Promise.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Promise2 = getNative(root, "Promise");
      module.exports = Promise2;
    }
  });

  // node_modules/lodash/_Set.js
  var require_Set = __commonJS({
    "node_modules/lodash/_Set.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Set2 = getNative(root, "Set");
      module.exports = Set2;
    }
  });

  // node_modules/lodash/_WeakMap.js
  var require_WeakMap = __commonJS({
    "node_modules/lodash/_WeakMap.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var WeakMap = getNative(root, "WeakMap");
      module.exports = WeakMap;
    }
  });

  // node_modules/lodash/_getTag.js
  var require_getTag = __commonJS({
    "node_modules/lodash/_getTag.js"(exports, module) {
      var DataView = require_DataView();
      var Map2 = require_Map();
      var Promise2 = require_Promise();
      var Set2 = require_Set();
      var WeakMap = require_WeakMap();
      var baseGetTag = require_baseGetTag();
      var toSource = require_toSource();
      var mapTag = "[object Map]";
      var objectTag = "[object Object]";
      var promiseTag = "[object Promise]";
      var setTag = "[object Set]";
      var weakMapTag = "[object WeakMap]";
      var dataViewTag = "[object DataView]";
      var dataViewCtorString = toSource(DataView);
      var mapCtorString = toSource(Map2);
      var promiseCtorString = toSource(Promise2);
      var setCtorString = toSource(Set2);
      var weakMapCtorString = toSource(WeakMap);
      var getTag = baseGetTag;
      if (DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag || Map2 && getTag(new Map2()) != mapTag || Promise2 && getTag(Promise2.resolve()) != promiseTag || Set2 && getTag(new Set2()) != setTag || WeakMap && getTag(new WeakMap()) != weakMapTag) {
        getTag = function(value) {
          var result = baseGetTag(value), Ctor = result == objectTag ? value.constructor : void 0, ctorString = Ctor ? toSource(Ctor) : "";
          if (ctorString) {
            switch (ctorString) {
              case dataViewCtorString:
                return dataViewTag;
              case mapCtorString:
                return mapTag;
              case promiseCtorString:
                return promiseTag;
              case setCtorString:
                return setTag;
              case weakMapCtorString:
                return weakMapTag;
            }
          }
          return result;
        };
      }
      module.exports = getTag;
    }
  });

  // node_modules/lodash/_initCloneArray.js
  var require_initCloneArray = __commonJS({
    "node_modules/lodash/_initCloneArray.js"(exports, module) {
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function initCloneArray(array) {
        var length = array.length, result = new array.constructor(length);
        if (length && typeof array[0] == "string" && hasOwnProperty.call(array, "index")) {
          result.index = array.index;
          result.input = array.input;
        }
        return result;
      }
      module.exports = initCloneArray;
    }
  });

  // node_modules/lodash/_Uint8Array.js
  var require_Uint8Array = __commonJS({
    "node_modules/lodash/_Uint8Array.js"(exports, module) {
      var root = require_root();
      var Uint8Array2 = root.Uint8Array;
      module.exports = Uint8Array2;
    }
  });

  // node_modules/lodash/_cloneArrayBuffer.js
  var require_cloneArrayBuffer = __commonJS({
    "node_modules/lodash/_cloneArrayBuffer.js"(exports, module) {
      var Uint8Array2 = require_Uint8Array();
      function cloneArrayBuffer(arrayBuffer) {
        var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
        new Uint8Array2(result).set(new Uint8Array2(arrayBuffer));
        return result;
      }
      module.exports = cloneArrayBuffer;
    }
  });

  // node_modules/lodash/_cloneDataView.js
  var require_cloneDataView = __commonJS({
    "node_modules/lodash/_cloneDataView.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      function cloneDataView(dataView, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
        return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
      }
      module.exports = cloneDataView;
    }
  });

  // node_modules/lodash/_cloneRegExp.js
  var require_cloneRegExp = __commonJS({
    "node_modules/lodash/_cloneRegExp.js"(exports, module) {
      var reFlags = /\w*$/;
      function cloneRegExp(regexp) {
        var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
        result.lastIndex = regexp.lastIndex;
        return result;
      }
      module.exports = cloneRegExp;
    }
  });

  // node_modules/lodash/_cloneSymbol.js
  var require_cloneSymbol = __commonJS({
    "node_modules/lodash/_cloneSymbol.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
      function cloneSymbol(symbol) {
        return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
      }
      module.exports = cloneSymbol;
    }
  });

  // node_modules/lodash/_cloneTypedArray.js
  var require_cloneTypedArray = __commonJS({
    "node_modules/lodash/_cloneTypedArray.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      function cloneTypedArray(typedArray, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
        return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
      }
      module.exports = cloneTypedArray;
    }
  });

  // node_modules/lodash/_initCloneByTag.js
  var require_initCloneByTag = __commonJS({
    "node_modules/lodash/_initCloneByTag.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      var cloneDataView = require_cloneDataView();
      var cloneRegExp = require_cloneRegExp();
      var cloneSymbol = require_cloneSymbol();
      var cloneTypedArray = require_cloneTypedArray();
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var symbolTag = "[object Symbol]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      function initCloneByTag(object, tag, isDeep) {
        var Ctor = object.constructor;
        switch (tag) {
          case arrayBufferTag:
            return cloneArrayBuffer(object);
          case boolTag:
          case dateTag:
            return new Ctor(+object);
          case dataViewTag:
            return cloneDataView(object, isDeep);
          case float32Tag:
          case float64Tag:
          case int8Tag:
          case int16Tag:
          case int32Tag:
          case uint8Tag:
          case uint8ClampedTag:
          case uint16Tag:
          case uint32Tag:
            return cloneTypedArray(object, isDeep);
          case mapTag:
            return new Ctor();
          case numberTag:
          case stringTag:
            return new Ctor(object);
          case regexpTag:
            return cloneRegExp(object);
          case setTag:
            return new Ctor();
          case symbolTag:
            return cloneSymbol(object);
        }
      }
      module.exports = initCloneByTag;
    }
  });

  // node_modules/lodash/_baseCreate.js
  var require_baseCreate = __commonJS({
    "node_modules/lodash/_baseCreate.js"(exports, module) {
      var isObject = require_isObject();
      var objectCreate = Object.create;
      var baseCreate = /* @__PURE__ */ (function() {
        function object() {
        }
        return function(proto) {
          if (!isObject(proto)) {
            return {};
          }
          if (objectCreate) {
            return objectCreate(proto);
          }
          object.prototype = proto;
          var result = new object();
          object.prototype = void 0;
          return result;
        };
      })();
      module.exports = baseCreate;
    }
  });

  // node_modules/lodash/_initCloneObject.js
  var require_initCloneObject = __commonJS({
    "node_modules/lodash/_initCloneObject.js"(exports, module) {
      var baseCreate = require_baseCreate();
      var getPrototype = require_getPrototype();
      var isPrototype = require_isPrototype();
      function initCloneObject(object) {
        return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
      }
      module.exports = initCloneObject;
    }
  });

  // node_modules/lodash/_baseIsMap.js
  var require_baseIsMap = __commonJS({
    "node_modules/lodash/_baseIsMap.js"(exports, module) {
      var getTag = require_getTag();
      var isObjectLike = require_isObjectLike();
      var mapTag = "[object Map]";
      function baseIsMap(value) {
        return isObjectLike(value) && getTag(value) == mapTag;
      }
      module.exports = baseIsMap;
    }
  });

  // node_modules/lodash/isMap.js
  var require_isMap = __commonJS({
    "node_modules/lodash/isMap.js"(exports, module) {
      var baseIsMap = require_baseIsMap();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsMap = nodeUtil && nodeUtil.isMap;
      var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
      module.exports = isMap;
    }
  });

  // node_modules/lodash/_baseIsSet.js
  var require_baseIsSet = __commonJS({
    "node_modules/lodash/_baseIsSet.js"(exports, module) {
      var getTag = require_getTag();
      var isObjectLike = require_isObjectLike();
      var setTag = "[object Set]";
      function baseIsSet(value) {
        return isObjectLike(value) && getTag(value) == setTag;
      }
      module.exports = baseIsSet;
    }
  });

  // node_modules/lodash/isSet.js
  var require_isSet = __commonJS({
    "node_modules/lodash/isSet.js"(exports, module) {
      var baseIsSet = require_baseIsSet();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsSet = nodeUtil && nodeUtil.isSet;
      var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
      module.exports = isSet;
    }
  });

  // node_modules/lodash/_baseClone.js
  var require_baseClone = __commonJS({
    "node_modules/lodash/_baseClone.js"(exports, module) {
      var Stack = require_Stack();
      var arrayEach = require_arrayEach();
      var assignValue = require_assignValue();
      var baseAssign = require_baseAssign();
      var baseAssignIn = require_baseAssignIn();
      var cloneBuffer = require_cloneBuffer();
      var copyArray = require_copyArray();
      var copySymbols = require_copySymbols();
      var copySymbolsIn = require_copySymbolsIn();
      var getAllKeys = require_getAllKeys();
      var getAllKeysIn = require_getAllKeysIn();
      var getTag = require_getTag();
      var initCloneArray = require_initCloneArray();
      var initCloneByTag = require_initCloneByTag();
      var initCloneObject = require_initCloneObject();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isMap = require_isMap();
      var isObject = require_isObject();
      var isSet = require_isSet();
      var keys = require_keys();
      var CLONE_DEEP_FLAG = 1;
      var CLONE_FLAT_FLAG = 2;
      var CLONE_SYMBOLS_FLAG = 4;
      var argsTag = "[object Arguments]";
      var arrayTag = "[object Array]";
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var errorTag = "[object Error]";
      var funcTag = "[object Function]";
      var genTag = "[object GeneratorFunction]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var objectTag = "[object Object]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var symbolTag = "[object Symbol]";
      var weakMapTag = "[object WeakMap]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      var cloneableTags = {};
      cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
      cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
      function baseClone(value, bitmask, customizer, key, object, stack) {
        var result, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
        if (customizer) {
          result = object ? customizer(value, key, object, stack) : customizer(value);
        }
        if (result !== void 0) {
          return result;
        }
        if (!isObject(value)) {
          return value;
        }
        var isArr = isArray(value);
        if (isArr) {
          result = initCloneArray(value);
          if (!isDeep) {
            return copyArray(value, result);
          }
        } else {
          var tag = getTag(value), isFunc = tag == funcTag || tag == genTag;
          if (isBuffer(value)) {
            return cloneBuffer(value, isDeep);
          }
          if (tag == objectTag || tag == argsTag || isFunc && !object) {
            result = isFlat || isFunc ? {} : initCloneObject(value);
            if (!isDeep) {
              return isFlat ? copySymbolsIn(value, baseAssignIn(result, value)) : copySymbols(value, baseAssign(result, value));
            }
          } else {
            if (!cloneableTags[tag]) {
              return object ? value : {};
            }
            result = initCloneByTag(value, tag, isDeep);
          }
        }
        stack || (stack = new Stack());
        var stacked = stack.get(value);
        if (stacked) {
          return stacked;
        }
        stack.set(value, result);
        if (isSet(value)) {
          value.forEach(function(subValue) {
            result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
          });
        } else if (isMap(value)) {
          value.forEach(function(subValue, key2) {
            result.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
          });
        }
        var keysFunc = isFull ? isFlat ? getAllKeysIn : getAllKeys : isFlat ? keysIn : keys;
        var props = isArr ? void 0 : keysFunc(value);
        arrayEach(props || value, function(subValue, key2) {
          if (props) {
            key2 = subValue;
            subValue = value[key2];
          }
          assignValue(result, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
        });
        return result;
      }
      module.exports = baseClone;
    }
  });

  // node_modules/lodash/clone.js
  var require_clone = __commonJS({
    "node_modules/lodash/clone.js"(exports, module) {
      var baseClone = require_baseClone();
      var CLONE_SYMBOLS_FLAG = 4;
      function clone(value) {
        return baseClone(value, CLONE_SYMBOLS_FLAG);
      }
      module.exports = clone;
    }
  });

  // node_modules/lodash/constant.js
  var require_constant = __commonJS({
    "node_modules/lodash/constant.js"(exports, module) {
      function constant(value) {
        return function() {
          return value;
        };
      }
      module.exports = constant;
    }
  });

  // node_modules/lodash/_createBaseFor.js
  var require_createBaseFor = __commonJS({
    "node_modules/lodash/_createBaseFor.js"(exports, module) {
      function createBaseFor(fromRight) {
        return function(object, iteratee, keysFunc) {
          var index = -1, iterable = Object(object), props = keysFunc(object), length = props.length;
          while (length--) {
            var key = props[fromRight ? length : ++index];
            if (iteratee(iterable[key], key, iterable) === false) {
              break;
            }
          }
          return object;
        };
      }
      module.exports = createBaseFor;
    }
  });

  // node_modules/lodash/_baseFor.js
  var require_baseFor = __commonJS({
    "node_modules/lodash/_baseFor.js"(exports, module) {
      var createBaseFor = require_createBaseFor();
      var baseFor = createBaseFor();
      module.exports = baseFor;
    }
  });

  // node_modules/lodash/_baseForOwn.js
  var require_baseForOwn = __commonJS({
    "node_modules/lodash/_baseForOwn.js"(exports, module) {
      var baseFor = require_baseFor();
      var keys = require_keys();
      function baseForOwn(object, iteratee) {
        return object && baseFor(object, iteratee, keys);
      }
      module.exports = baseForOwn;
    }
  });

  // node_modules/lodash/_createBaseEach.js
  var require_createBaseEach = __commonJS({
    "node_modules/lodash/_createBaseEach.js"(exports, module) {
      var isArrayLike = require_isArrayLike();
      function createBaseEach(eachFunc, fromRight) {
        return function(collection, iteratee) {
          if (collection == null) {
            return collection;
          }
          if (!isArrayLike(collection)) {
            return eachFunc(collection, iteratee);
          }
          var length = collection.length, index = fromRight ? length : -1, iterable = Object(collection);
          while (fromRight ? index-- : ++index < length) {
            if (iteratee(iterable[index], index, iterable) === false) {
              break;
            }
          }
          return collection;
        };
      }
      module.exports = createBaseEach;
    }
  });

  // node_modules/lodash/_baseEach.js
  var require_baseEach = __commonJS({
    "node_modules/lodash/_baseEach.js"(exports, module) {
      var baseForOwn = require_baseForOwn();
      var createBaseEach = require_createBaseEach();
      var baseEach = createBaseEach(baseForOwn);
      module.exports = baseEach;
    }
  });

  // node_modules/lodash/identity.js
  var require_identity = __commonJS({
    "node_modules/lodash/identity.js"(exports, module) {
      function identity(value) {
        return value;
      }
      module.exports = identity;
    }
  });

  // node_modules/lodash/_castFunction.js
  var require_castFunction = __commonJS({
    "node_modules/lodash/_castFunction.js"(exports, module) {
      var identity = require_identity();
      function castFunction(value) {
        return typeof value == "function" ? value : identity;
      }
      module.exports = castFunction;
    }
  });

  // node_modules/lodash/forEach.js
  var require_forEach = __commonJS({
    "node_modules/lodash/forEach.js"(exports, module) {
      var arrayEach = require_arrayEach();
      var baseEach = require_baseEach();
      var castFunction = require_castFunction();
      var isArray = require_isArray();
      function forEach(collection, iteratee) {
        var func = isArray(collection) ? arrayEach : baseEach;
        return func(collection, castFunction(iteratee));
      }
      module.exports = forEach;
    }
  });

  // node_modules/lodash/each.js
  var require_each = __commonJS({
    "node_modules/lodash/each.js"(exports, module) {
      module.exports = require_forEach();
    }
  });

  // node_modules/lodash/_baseFilter.js
  var require_baseFilter = __commonJS({
    "node_modules/lodash/_baseFilter.js"(exports, module) {
      var baseEach = require_baseEach();
      function baseFilter(collection, predicate) {
        var result = [];
        baseEach(collection, function(value, index, collection2) {
          if (predicate(value, index, collection2)) {
            result.push(value);
          }
        });
        return result;
      }
      module.exports = baseFilter;
    }
  });

  // node_modules/lodash/_setCacheAdd.js
  var require_setCacheAdd = __commonJS({
    "node_modules/lodash/_setCacheAdd.js"(exports, module) {
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      function setCacheAdd(value) {
        this.__data__.set(value, HASH_UNDEFINED);
        return this;
      }
      module.exports = setCacheAdd;
    }
  });

  // node_modules/lodash/_setCacheHas.js
  var require_setCacheHas = __commonJS({
    "node_modules/lodash/_setCacheHas.js"(exports, module) {
      function setCacheHas(value) {
        return this.__data__.has(value);
      }
      module.exports = setCacheHas;
    }
  });

  // node_modules/lodash/_SetCache.js
  var require_SetCache = __commonJS({
    "node_modules/lodash/_SetCache.js"(exports, module) {
      var MapCache = require_MapCache();
      var setCacheAdd = require_setCacheAdd();
      var setCacheHas = require_setCacheHas();
      function SetCache(values) {
        var index = -1, length = values == null ? 0 : values.length;
        this.__data__ = new MapCache();
        while (++index < length) {
          this.add(values[index]);
        }
      }
      SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
      SetCache.prototype.has = setCacheHas;
      module.exports = SetCache;
    }
  });

  // node_modules/lodash/_arraySome.js
  var require_arraySome = __commonJS({
    "node_modules/lodash/_arraySome.js"(exports, module) {
      function arraySome(array, predicate) {
        var index = -1, length = array == null ? 0 : array.length;
        while (++index < length) {
          if (predicate(array[index], index, array)) {
            return true;
          }
        }
        return false;
      }
      module.exports = arraySome;
    }
  });

  // node_modules/lodash/_cacheHas.js
  var require_cacheHas = __commonJS({
    "node_modules/lodash/_cacheHas.js"(exports, module) {
      function cacheHas(cache, key) {
        return cache.has(key);
      }
      module.exports = cacheHas;
    }
  });

  // node_modules/lodash/_equalArrays.js
  var require_equalArrays = __commonJS({
    "node_modules/lodash/_equalArrays.js"(exports, module) {
      var SetCache = require_SetCache();
      var arraySome = require_arraySome();
      var cacheHas = require_cacheHas();
      var COMPARE_PARTIAL_FLAG = 1;
      var COMPARE_UNORDERED_FLAG = 2;
      function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
        var isPartial = bitmask & COMPARE_PARTIAL_FLAG, arrLength = array.length, othLength = other.length;
        if (arrLength != othLength && !(isPartial && othLength > arrLength)) {
          return false;
        }
        var stacked = stack.get(array);
        if (stacked && stack.get(other)) {
          return stacked == other;
        }
        var index = -1, result = true, seen = bitmask & COMPARE_UNORDERED_FLAG ? new SetCache() : void 0;
        stack.set(array, other);
        stack.set(other, array);
        while (++index < arrLength) {
          var arrValue = array[index], othValue = other[index];
          if (customizer) {
            var compared = isPartial ? customizer(othValue, arrValue, index, other, array, stack) : customizer(arrValue, othValue, index, array, other, stack);
          }
          if (compared !== void 0) {
            if (compared) {
              continue;
            }
            result = false;
            break;
          }
          if (seen) {
            if (!arraySome(other, function(othValue2, othIndex) {
              if (!cacheHas(seen, othIndex) && (arrValue === othValue2 || equalFunc(arrValue, othValue2, bitmask, customizer, stack))) {
                return seen.push(othIndex);
              }
            })) {
              result = false;
              break;
            }
          } else if (!(arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
            result = false;
            break;
          }
        }
        stack["delete"](array);
        stack["delete"](other);
        return result;
      }
      module.exports = equalArrays;
    }
  });

  // node_modules/lodash/_mapToArray.js
  var require_mapToArray = __commonJS({
    "node_modules/lodash/_mapToArray.js"(exports, module) {
      function mapToArray(map) {
        var index = -1, result = Array(map.size);
        map.forEach(function(value, key) {
          result[++index] = [key, value];
        });
        return result;
      }
      module.exports = mapToArray;
    }
  });

  // node_modules/lodash/_setToArray.js
  var require_setToArray = __commonJS({
    "node_modules/lodash/_setToArray.js"(exports, module) {
      function setToArray(set) {
        var index = -1, result = Array(set.size);
        set.forEach(function(value) {
          result[++index] = value;
        });
        return result;
      }
      module.exports = setToArray;
    }
  });

  // node_modules/lodash/_equalByTag.js
  var require_equalByTag = __commonJS({
    "node_modules/lodash/_equalByTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var Uint8Array2 = require_Uint8Array();
      var eq = require_eq();
      var equalArrays = require_equalArrays();
      var mapToArray = require_mapToArray();
      var setToArray = require_setToArray();
      var COMPARE_PARTIAL_FLAG = 1;
      var COMPARE_UNORDERED_FLAG = 2;
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var errorTag = "[object Error]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var symbolTag = "[object Symbol]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
      function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
        switch (tag) {
          case dataViewTag:
            if (object.byteLength != other.byteLength || object.byteOffset != other.byteOffset) {
              return false;
            }
            object = object.buffer;
            other = other.buffer;
          case arrayBufferTag:
            if (object.byteLength != other.byteLength || !equalFunc(new Uint8Array2(object), new Uint8Array2(other))) {
              return false;
            }
            return true;
          case boolTag:
          case dateTag:
          case numberTag:
            return eq(+object, +other);
          case errorTag:
            return object.name == other.name && object.message == other.message;
          case regexpTag:
          case stringTag:
            return object == other + "";
          case mapTag:
            var convert = mapToArray;
          case setTag:
            var isPartial = bitmask & COMPARE_PARTIAL_FLAG;
            convert || (convert = setToArray);
            if (object.size != other.size && !isPartial) {
              return false;
            }
            var stacked = stack.get(object);
            if (stacked) {
              return stacked == other;
            }
            bitmask |= COMPARE_UNORDERED_FLAG;
            stack.set(object, other);
            var result = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
            stack["delete"](object);
            return result;
          case symbolTag:
            if (symbolValueOf) {
              return symbolValueOf.call(object) == symbolValueOf.call(other);
            }
        }
        return false;
      }
      module.exports = equalByTag;
    }
  });

  // node_modules/lodash/_equalObjects.js
  var require_equalObjects = __commonJS({
    "node_modules/lodash/_equalObjects.js"(exports, module) {
      var getAllKeys = require_getAllKeys();
      var COMPARE_PARTIAL_FLAG = 1;
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
        var isPartial = bitmask & COMPARE_PARTIAL_FLAG, objProps = getAllKeys(object), objLength = objProps.length, othProps = getAllKeys(other), othLength = othProps.length;
        if (objLength != othLength && !isPartial) {
          return false;
        }
        var index = objLength;
        while (index--) {
          var key = objProps[index];
          if (!(isPartial ? key in other : hasOwnProperty.call(other, key))) {
            return false;
          }
        }
        var stacked = stack.get(object);
        if (stacked && stack.get(other)) {
          return stacked == other;
        }
        var result = true;
        stack.set(object, other);
        stack.set(other, object);
        var skipCtor = isPartial;
        while (++index < objLength) {
          key = objProps[index];
          var objValue = object[key], othValue = other[key];
          if (customizer) {
            var compared = isPartial ? customizer(othValue, objValue, key, other, object, stack) : customizer(objValue, othValue, key, object, other, stack);
          }
          if (!(compared === void 0 ? objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack) : compared)) {
            result = false;
            break;
          }
          skipCtor || (skipCtor = key == "constructor");
        }
        if (result && !skipCtor) {
          var objCtor = object.constructor, othCtor = other.constructor;
          if (objCtor != othCtor && ("constructor" in object && "constructor" in other) && !(typeof objCtor == "function" && objCtor instanceof objCtor && typeof othCtor == "function" && othCtor instanceof othCtor)) {
            result = false;
          }
        }
        stack["delete"](object);
        stack["delete"](other);
        return result;
      }
      module.exports = equalObjects;
    }
  });

  // node_modules/lodash/_baseIsEqualDeep.js
  var require_baseIsEqualDeep = __commonJS({
    "node_modules/lodash/_baseIsEqualDeep.js"(exports, module) {
      var Stack = require_Stack();
      var equalArrays = require_equalArrays();
      var equalByTag = require_equalByTag();
      var equalObjects = require_equalObjects();
      var getTag = require_getTag();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isTypedArray = require_isTypedArray();
      var COMPARE_PARTIAL_FLAG = 1;
      var argsTag = "[object Arguments]";
      var arrayTag = "[object Array]";
      var objectTag = "[object Object]";
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
        var objIsArr = isArray(object), othIsArr = isArray(other), objTag = objIsArr ? arrayTag : getTag(object), othTag = othIsArr ? arrayTag : getTag(other);
        objTag = objTag == argsTag ? objectTag : objTag;
        othTag = othTag == argsTag ? objectTag : othTag;
        var objIsObj = objTag == objectTag, othIsObj = othTag == objectTag, isSameTag = objTag == othTag;
        if (isSameTag && isBuffer(object)) {
          if (!isBuffer(other)) {
            return false;
          }
          objIsArr = true;
          objIsObj = false;
        }
        if (isSameTag && !objIsObj) {
          stack || (stack = new Stack());
          return objIsArr || isTypedArray(object) ? equalArrays(object, other, bitmask, customizer, equalFunc, stack) : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
        }
        if (!(bitmask & COMPARE_PARTIAL_FLAG)) {
          var objIsWrapped = objIsObj && hasOwnProperty.call(object, "__wrapped__"), othIsWrapped = othIsObj && hasOwnProperty.call(other, "__wrapped__");
          if (objIsWrapped || othIsWrapped) {
            var objUnwrapped = objIsWrapped ? object.value() : object, othUnwrapped = othIsWrapped ? other.value() : other;
            stack || (stack = new Stack());
            return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
          }
        }
        if (!isSameTag) {
          return false;
        }
        stack || (stack = new Stack());
        return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
      }
      module.exports = baseIsEqualDeep;
    }
  });

  // node_modules/lodash/_baseIsEqual.js
  var require_baseIsEqual = __commonJS({
    "node_modules/lodash/_baseIsEqual.js"(exports, module) {
      var baseIsEqualDeep = require_baseIsEqualDeep();
      var isObjectLike = require_isObjectLike();
      function baseIsEqual(value, other, bitmask, customizer, stack) {
        if (value === other) {
          return true;
        }
        if (value == null || other == null || !isObjectLike(value) && !isObjectLike(other)) {
          return value !== value && other !== other;
        }
        return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
      }
      module.exports = baseIsEqual;
    }
  });

  // node_modules/lodash/_baseIsMatch.js
  var require_baseIsMatch = __commonJS({
    "node_modules/lodash/_baseIsMatch.js"(exports, module) {
      var Stack = require_Stack();
      var baseIsEqual = require_baseIsEqual();
      var COMPARE_PARTIAL_FLAG = 1;
      var COMPARE_UNORDERED_FLAG = 2;
      function baseIsMatch(object, source, matchData, customizer) {
        var index = matchData.length, length = index, noCustomizer = !customizer;
        if (object == null) {
          return !length;
        }
        object = Object(object);
        while (index--) {
          var data = matchData[index];
          if (noCustomizer && data[2] ? data[1] !== object[data[0]] : !(data[0] in object)) {
            return false;
          }
        }
        while (++index < length) {
          data = matchData[index];
          var key = data[0], objValue = object[key], srcValue = data[1];
          if (noCustomizer && data[2]) {
            if (objValue === void 0 && !(key in object)) {
              return false;
            }
          } else {
            var stack = new Stack();
            if (customizer) {
              var result = customizer(objValue, srcValue, key, object, source, stack);
            }
            if (!(result === void 0 ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG, customizer, stack) : result)) {
              return false;
            }
          }
        }
        return true;
      }
      module.exports = baseIsMatch;
    }
  });

  // node_modules/lodash/_isStrictComparable.js
  var require_isStrictComparable = __commonJS({
    "node_modules/lodash/_isStrictComparable.js"(exports, module) {
      var isObject = require_isObject();
      function isStrictComparable(value) {
        return value === value && !isObject(value);
      }
      module.exports = isStrictComparable;
    }
  });

  // node_modules/lodash/_getMatchData.js
  var require_getMatchData = __commonJS({
    "node_modules/lodash/_getMatchData.js"(exports, module) {
      var isStrictComparable = require_isStrictComparable();
      var keys = require_keys();
      function getMatchData(object) {
        var result = keys(object), length = result.length;
        while (length--) {
          var key = result[length], value = object[key];
          result[length] = [key, value, isStrictComparable(value)];
        }
        return result;
      }
      module.exports = getMatchData;
    }
  });

  // node_modules/lodash/_matchesStrictComparable.js
  var require_matchesStrictComparable = __commonJS({
    "node_modules/lodash/_matchesStrictComparable.js"(exports, module) {
      function matchesStrictComparable(key, srcValue) {
        return function(object) {
          if (object == null) {
            return false;
          }
          return object[key] === srcValue && (srcValue !== void 0 || key in Object(object));
        };
      }
      module.exports = matchesStrictComparable;
    }
  });

  // node_modules/lodash/_baseMatches.js
  var require_baseMatches = __commonJS({
    "node_modules/lodash/_baseMatches.js"(exports, module) {
      var baseIsMatch = require_baseIsMatch();
      var getMatchData = require_getMatchData();
      var matchesStrictComparable = require_matchesStrictComparable();
      function baseMatches(source) {
        var matchData = getMatchData(source);
        if (matchData.length == 1 && matchData[0][2]) {
          return matchesStrictComparable(matchData[0][0], matchData[0][1]);
        }
        return function(object) {
          return object === source || baseIsMatch(object, source, matchData);
        };
      }
      module.exports = baseMatches;
    }
  });

  // node_modules/lodash/isSymbol.js
  var require_isSymbol = __commonJS({
    "node_modules/lodash/isSymbol.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObjectLike = require_isObjectLike();
      var symbolTag = "[object Symbol]";
      function isSymbol(value) {
        return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
      }
      module.exports = isSymbol;
    }
  });

  // node_modules/lodash/_isKey.js
  var require_isKey = __commonJS({
    "node_modules/lodash/_isKey.js"(exports, module) {
      var isArray = require_isArray();
      var isSymbol = require_isSymbol();
      var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
      var reIsPlainProp = /^\w*$/;
      function isKey(value, object) {
        if (isArray(value)) {
          return false;
        }
        var type = typeof value;
        if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) {
          return true;
        }
        return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
      }
      module.exports = isKey;
    }
  });

  // node_modules/lodash/memoize.js
  var require_memoize = __commonJS({
    "node_modules/lodash/memoize.js"(exports, module) {
      var MapCache = require_MapCache();
      var FUNC_ERROR_TEXT = "Expected a function";
      function memoize(func, resolver) {
        if (typeof func != "function" || resolver != null && typeof resolver != "function") {
          throw new TypeError(FUNC_ERROR_TEXT);
        }
        var memoized = function() {
          var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
          if (cache.has(key)) {
            return cache.get(key);
          }
          var result = func.apply(this, args);
          memoized.cache = cache.set(key, result) || cache;
          return result;
        };
        memoized.cache = new (memoize.Cache || MapCache)();
        return memoized;
      }
      memoize.Cache = MapCache;
      module.exports = memoize;
    }
  });

  // node_modules/lodash/_memoizeCapped.js
  var require_memoizeCapped = __commonJS({
    "node_modules/lodash/_memoizeCapped.js"(exports, module) {
      var memoize = require_memoize();
      var MAX_MEMOIZE_SIZE = 500;
      function memoizeCapped(func) {
        var result = memoize(func, function(key) {
          if (cache.size === MAX_MEMOIZE_SIZE) {
            cache.clear();
          }
          return key;
        });
        var cache = result.cache;
        return result;
      }
      module.exports = memoizeCapped;
    }
  });

  // node_modules/lodash/_stringToPath.js
  var require_stringToPath = __commonJS({
    "node_modules/lodash/_stringToPath.js"(exports, module) {
      var memoizeCapped = require_memoizeCapped();
      var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
      var reEscapeChar = /\\(\\)?/g;
      var stringToPath = memoizeCapped(function(string) {
        var result = [];
        if (string.charCodeAt(0) === 46) {
          result.push("");
        }
        string.replace(rePropName, function(match, number, quote, subString) {
          result.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
        });
        return result;
      });
      module.exports = stringToPath;
    }
  });

  // node_modules/lodash/_arrayMap.js
  var require_arrayMap = __commonJS({
    "node_modules/lodash/_arrayMap.js"(exports, module) {
      function arrayMap(array, iteratee) {
        var index = -1, length = array == null ? 0 : array.length, result = Array(length);
        while (++index < length) {
          result[index] = iteratee(array[index], index, array);
        }
        return result;
      }
      module.exports = arrayMap;
    }
  });

  // node_modules/lodash/_baseToString.js
  var require_baseToString = __commonJS({
    "node_modules/lodash/_baseToString.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var arrayMap = require_arrayMap();
      var isArray = require_isArray();
      var isSymbol = require_isSymbol();
      var INFINITY = 1 / 0;
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolToString = symbolProto ? symbolProto.toString : void 0;
      function baseToString(value) {
        if (typeof value == "string") {
          return value;
        }
        if (isArray(value)) {
          return arrayMap(value, baseToString) + "";
        }
        if (isSymbol(value)) {
          return symbolToString ? symbolToString.call(value) : "";
        }
        var result = value + "";
        return result == "0" && 1 / value == -INFINITY ? "-0" : result;
      }
      module.exports = baseToString;
    }
  });

  // node_modules/lodash/toString.js
  var require_toString = __commonJS({
    "node_modules/lodash/toString.js"(exports, module) {
      var baseToString = require_baseToString();
      function toString(value) {
        return value == null ? "" : baseToString(value);
      }
      module.exports = toString;
    }
  });

  // node_modules/lodash/_castPath.js
  var require_castPath = __commonJS({
    "node_modules/lodash/_castPath.js"(exports, module) {
      var isArray = require_isArray();
      var isKey = require_isKey();
      var stringToPath = require_stringToPath();
      var toString = require_toString();
      function castPath(value, object) {
        if (isArray(value)) {
          return value;
        }
        return isKey(value, object) ? [value] : stringToPath(toString(value));
      }
      module.exports = castPath;
    }
  });

  // node_modules/lodash/_toKey.js
  var require_toKey = __commonJS({
    "node_modules/lodash/_toKey.js"(exports, module) {
      var isSymbol = require_isSymbol();
      var INFINITY = 1 / 0;
      function toKey(value) {
        if (typeof value == "string" || isSymbol(value)) {
          return value;
        }
        var result = value + "";
        return result == "0" && 1 / value == -INFINITY ? "-0" : result;
      }
      module.exports = toKey;
    }
  });

  // node_modules/lodash/_baseGet.js
  var require_baseGet = __commonJS({
    "node_modules/lodash/_baseGet.js"(exports, module) {
      var castPath = require_castPath();
      var toKey = require_toKey();
      function baseGet(object, path) {
        path = castPath(path, object);
        var index = 0, length = path.length;
        while (object != null && index < length) {
          object = object[toKey(path[index++])];
        }
        return index && index == length ? object : void 0;
      }
      module.exports = baseGet;
    }
  });

  // node_modules/lodash/get.js
  var require_get = __commonJS({
    "node_modules/lodash/get.js"(exports, module) {
      var baseGet = require_baseGet();
      function get(object, path, defaultValue) {
        var result = object == null ? void 0 : baseGet(object, path);
        return result === void 0 ? defaultValue : result;
      }
      module.exports = get;
    }
  });

  // node_modules/lodash/_baseHasIn.js
  var require_baseHasIn = __commonJS({
    "node_modules/lodash/_baseHasIn.js"(exports, module) {
      function baseHasIn(object, key) {
        return object != null && key in Object(object);
      }
      module.exports = baseHasIn;
    }
  });

  // node_modules/lodash/_hasPath.js
  var require_hasPath = __commonJS({
    "node_modules/lodash/_hasPath.js"(exports, module) {
      var castPath = require_castPath();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var isIndex = require_isIndex();
      var isLength = require_isLength();
      var toKey = require_toKey();
      function hasPath(object, path, hasFunc) {
        path = castPath(path, object);
        var index = -1, length = path.length, result = false;
        while (++index < length) {
          var key = toKey(path[index]);
          if (!(result = object != null && hasFunc(object, key))) {
            break;
          }
          object = object[key];
        }
        if (result || ++index != length) {
          return result;
        }
        length = object == null ? 0 : object.length;
        return !!length && isLength(length) && isIndex(key, length) && (isArray(object) || isArguments(object));
      }
      module.exports = hasPath;
    }
  });

  // node_modules/lodash/hasIn.js
  var require_hasIn = __commonJS({
    "node_modules/lodash/hasIn.js"(exports, module) {
      var baseHasIn = require_baseHasIn();
      var hasPath = require_hasPath();
      function hasIn(object, path) {
        return object != null && hasPath(object, path, baseHasIn);
      }
      module.exports = hasIn;
    }
  });

  // node_modules/lodash/_baseMatchesProperty.js
  var require_baseMatchesProperty = __commonJS({
    "node_modules/lodash/_baseMatchesProperty.js"(exports, module) {
      var baseIsEqual = require_baseIsEqual();
      var get = require_get();
      var hasIn = require_hasIn();
      var isKey = require_isKey();
      var isStrictComparable = require_isStrictComparable();
      var matchesStrictComparable = require_matchesStrictComparable();
      var toKey = require_toKey();
      var COMPARE_PARTIAL_FLAG = 1;
      var COMPARE_UNORDERED_FLAG = 2;
      function baseMatchesProperty(path, srcValue) {
        if (isKey(path) && isStrictComparable(srcValue)) {
          return matchesStrictComparable(toKey(path), srcValue);
        }
        return function(object) {
          var objValue = get(object, path);
          return objValue === void 0 && objValue === srcValue ? hasIn(object, path) : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
        };
      }
      module.exports = baseMatchesProperty;
    }
  });

  // node_modules/lodash/_baseProperty.js
  var require_baseProperty = __commonJS({
    "node_modules/lodash/_baseProperty.js"(exports, module) {
      function baseProperty(key) {
        return function(object) {
          return object == null ? void 0 : object[key];
        };
      }
      module.exports = baseProperty;
    }
  });

  // node_modules/lodash/_basePropertyDeep.js
  var require_basePropertyDeep = __commonJS({
    "node_modules/lodash/_basePropertyDeep.js"(exports, module) {
      var baseGet = require_baseGet();
      function basePropertyDeep(path) {
        return function(object) {
          return baseGet(object, path);
        };
      }
      module.exports = basePropertyDeep;
    }
  });

  // node_modules/lodash/property.js
  var require_property = __commonJS({
    "node_modules/lodash/property.js"(exports, module) {
      var baseProperty = require_baseProperty();
      var basePropertyDeep = require_basePropertyDeep();
      var isKey = require_isKey();
      var toKey = require_toKey();
      function property(path) {
        return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
      }
      module.exports = property;
    }
  });

  // node_modules/lodash/_baseIteratee.js
  var require_baseIteratee = __commonJS({
    "node_modules/lodash/_baseIteratee.js"(exports, module) {
      var baseMatches = require_baseMatches();
      var baseMatchesProperty = require_baseMatchesProperty();
      var identity = require_identity();
      var isArray = require_isArray();
      var property = require_property();
      function baseIteratee(value) {
        if (typeof value == "function") {
          return value;
        }
        if (value == null) {
          return identity;
        }
        if (typeof value == "object") {
          return isArray(value) ? baseMatchesProperty(value[0], value[1]) : baseMatches(value);
        }
        return property(value);
      }
      module.exports = baseIteratee;
    }
  });

  // node_modules/lodash/filter.js
  var require_filter = __commonJS({
    "node_modules/lodash/filter.js"(exports, module) {
      var arrayFilter = require_arrayFilter();
      var baseFilter = require_baseFilter();
      var baseIteratee = require_baseIteratee();
      var isArray = require_isArray();
      function filter(collection, predicate) {
        var func = isArray(collection) ? arrayFilter : baseFilter;
        return func(collection, baseIteratee(predicate, 3));
      }
      module.exports = filter;
    }
  });

  // node_modules/lodash/_baseHas.js
  var require_baseHas = __commonJS({
    "node_modules/lodash/_baseHas.js"(exports, module) {
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseHas(object, key) {
        return object != null && hasOwnProperty.call(object, key);
      }
      module.exports = baseHas;
    }
  });

  // node_modules/lodash/has.js
  var require_has = __commonJS({
    "node_modules/lodash/has.js"(exports, module) {
      var baseHas = require_baseHas();
      var hasPath = require_hasPath();
      function has(object, path) {
        return object != null && hasPath(object, path, baseHas);
      }
      module.exports = has;
    }
  });

  // node_modules/lodash/isEmpty.js
  var require_isEmpty = __commonJS({
    "node_modules/lodash/isEmpty.js"(exports, module) {
      var baseKeys = require_baseKeys();
      var getTag = require_getTag();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var isArrayLike = require_isArrayLike();
      var isBuffer = require_isBuffer();
      var isPrototype = require_isPrototype();
      var isTypedArray = require_isTypedArray();
      var mapTag = "[object Map]";
      var setTag = "[object Set]";
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function isEmpty(value) {
        if (value == null) {
          return true;
        }
        if (isArrayLike(value) && (isArray(value) || typeof value == "string" || typeof value.splice == "function" || isBuffer(value) || isTypedArray(value) || isArguments(value))) {
          return !value.length;
        }
        var tag = getTag(value);
        if (tag == mapTag || tag == setTag) {
          return !value.size;
        }
        if (isPrototype(value)) {
          return !baseKeys(value).length;
        }
        for (var key in value) {
          if (hasOwnProperty.call(value, key)) {
            return false;
          }
        }
        return true;
      }
      module.exports = isEmpty;
    }
  });

  // node_modules/lodash/isUndefined.js
  var require_isUndefined = __commonJS({
    "node_modules/lodash/isUndefined.js"(exports, module) {
      function isUndefined(value) {
        return value === void 0;
      }
      module.exports = isUndefined;
    }
  });

  // node_modules/lodash/_baseMap.js
  var require_baseMap = __commonJS({
    "node_modules/lodash/_baseMap.js"(exports, module) {
      var baseEach = require_baseEach();
      var isArrayLike = require_isArrayLike();
      function baseMap(collection, iteratee) {
        var index = -1, result = isArrayLike(collection) ? Array(collection.length) : [];
        baseEach(collection, function(value, key, collection2) {
          result[++index] = iteratee(value, key, collection2);
        });
        return result;
      }
      module.exports = baseMap;
    }
  });

  // node_modules/lodash/map.js
  var require_map = __commonJS({
    "node_modules/lodash/map.js"(exports, module) {
      var arrayMap = require_arrayMap();
      var baseIteratee = require_baseIteratee();
      var baseMap = require_baseMap();
      var isArray = require_isArray();
      function map(collection, iteratee) {
        var func = isArray(collection) ? arrayMap : baseMap;
        return func(collection, baseIteratee(iteratee, 3));
      }
      module.exports = map;
    }
  });

  // node_modules/lodash/_arrayReduce.js
  var require_arrayReduce = __commonJS({
    "node_modules/lodash/_arrayReduce.js"(exports, module) {
      function arrayReduce(array, iteratee, accumulator, initAccum) {
        var index = -1, length = array == null ? 0 : array.length;
        if (initAccum && length) {
          accumulator = array[++index];
        }
        while (++index < length) {
          accumulator = iteratee(accumulator, array[index], index, array);
        }
        return accumulator;
      }
      module.exports = arrayReduce;
    }
  });

  // node_modules/lodash/_baseReduce.js
  var require_baseReduce = __commonJS({
    "node_modules/lodash/_baseReduce.js"(exports, module) {
      function baseReduce(collection, iteratee, accumulator, initAccum, eachFunc) {
        eachFunc(collection, function(value, index, collection2) {
          accumulator = initAccum ? (initAccum = false, value) : iteratee(accumulator, value, index, collection2);
        });
        return accumulator;
      }
      module.exports = baseReduce;
    }
  });

  // node_modules/lodash/reduce.js
  var require_reduce = __commonJS({
    "node_modules/lodash/reduce.js"(exports, module) {
      var arrayReduce = require_arrayReduce();
      var baseEach = require_baseEach();
      var baseIteratee = require_baseIteratee();
      var baseReduce = require_baseReduce();
      var isArray = require_isArray();
      function reduce(collection, iteratee, accumulator) {
        var func = isArray(collection) ? arrayReduce : baseReduce, initAccum = arguments.length < 3;
        return func(collection, baseIteratee(iteratee, 4), accumulator, initAccum, baseEach);
      }
      module.exports = reduce;
    }
  });

  // node_modules/lodash/isString.js
  var require_isString = __commonJS({
    "node_modules/lodash/isString.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isArray = require_isArray();
      var isObjectLike = require_isObjectLike();
      var stringTag = "[object String]";
      function isString(value) {
        return typeof value == "string" || !isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag;
      }
      module.exports = isString;
    }
  });

  // node_modules/lodash/_asciiSize.js
  var require_asciiSize = __commonJS({
    "node_modules/lodash/_asciiSize.js"(exports, module) {
      var baseProperty = require_baseProperty();
      var asciiSize = baseProperty("length");
      module.exports = asciiSize;
    }
  });

  // node_modules/lodash/_hasUnicode.js
  var require_hasUnicode = __commonJS({
    "node_modules/lodash/_hasUnicode.js"(exports, module) {
      var rsAstralRange = "\\ud800-\\udfff";
      var rsComboMarksRange = "\\u0300-\\u036f";
      var reComboHalfMarksRange = "\\ufe20-\\ufe2f";
      var rsComboSymbolsRange = "\\u20d0-\\u20ff";
      var rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange;
      var rsVarRange = "\\ufe0e\\ufe0f";
      var rsZWJ = "\\u200d";
      var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboRange + rsVarRange + "]");
      function hasUnicode(string) {
        return reHasUnicode.test(string);
      }
      module.exports = hasUnicode;
    }
  });

  // node_modules/lodash/_unicodeSize.js
  var require_unicodeSize = __commonJS({
    "node_modules/lodash/_unicodeSize.js"(exports, module) {
      var rsAstralRange = "\\ud800-\\udfff";
      var rsComboMarksRange = "\\u0300-\\u036f";
      var reComboHalfMarksRange = "\\ufe20-\\ufe2f";
      var rsComboSymbolsRange = "\\u20d0-\\u20ff";
      var rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange;
      var rsVarRange = "\\ufe0e\\ufe0f";
      var rsAstral = "[" + rsAstralRange + "]";
      var rsCombo = "[" + rsComboRange + "]";
      var rsFitz = "\\ud83c[\\udffb-\\udfff]";
      var rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")";
      var rsNonAstral = "[^" + rsAstralRange + "]";
      var rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}";
      var rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]";
      var rsZWJ = "\\u200d";
      var reOptMod = rsModifier + "?";
      var rsOptVar = "[" + rsVarRange + "]?";
      var rsOptJoin = "(?:" + rsZWJ + "(?:" + [rsNonAstral, rsRegional, rsSurrPair].join("|") + ")" + rsOptVar + reOptMod + ")*";
      var rsSeq = rsOptVar + reOptMod + rsOptJoin;
      var rsSymbol = "(?:" + [rsNonAstral + rsCombo + "?", rsCombo, rsRegional, rsSurrPair, rsAstral].join("|") + ")";
      var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
      function unicodeSize(string) {
        var result = reUnicode.lastIndex = 0;
        while (reUnicode.test(string)) {
          ++result;
        }
        return result;
      }
      module.exports = unicodeSize;
    }
  });

  // node_modules/lodash/_stringSize.js
  var require_stringSize = __commonJS({
    "node_modules/lodash/_stringSize.js"(exports, module) {
      var asciiSize = require_asciiSize();
      var hasUnicode = require_hasUnicode();
      var unicodeSize = require_unicodeSize();
      function stringSize(string) {
        return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
      }
      module.exports = stringSize;
    }
  });

  // node_modules/lodash/size.js
  var require_size = __commonJS({
    "node_modules/lodash/size.js"(exports, module) {
      var baseKeys = require_baseKeys();
      var getTag = require_getTag();
      var isArrayLike = require_isArrayLike();
      var isString = require_isString();
      var stringSize = require_stringSize();
      var mapTag = "[object Map]";
      var setTag = "[object Set]";
      function size(collection) {
        if (collection == null) {
          return 0;
        }
        if (isArrayLike(collection)) {
          return isString(collection) ? stringSize(collection) : collection.length;
        }
        var tag = getTag(collection);
        if (tag == mapTag || tag == setTag) {
          return collection.size;
        }
        return baseKeys(collection).length;
      }
      module.exports = size;
    }
  });

  // node_modules/lodash/transform.js
  var require_transform = __commonJS({
    "node_modules/lodash/transform.js"(exports, module) {
      var arrayEach = require_arrayEach();
      var baseCreate = require_baseCreate();
      var baseForOwn = require_baseForOwn();
      var baseIteratee = require_baseIteratee();
      var getPrototype = require_getPrototype();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isFunction = require_isFunction();
      var isObject = require_isObject();
      var isTypedArray = require_isTypedArray();
      function transform(object, iteratee, accumulator) {
        var isArr = isArray(object), isArrLike = isArr || isBuffer(object) || isTypedArray(object);
        iteratee = baseIteratee(iteratee, 4);
        if (accumulator == null) {
          var Ctor = object && object.constructor;
          if (isArrLike) {
            accumulator = isArr ? new Ctor() : [];
          } else if (isObject(object)) {
            accumulator = isFunction(Ctor) ? baseCreate(getPrototype(object)) : {};
          } else {
            accumulator = {};
          }
        }
        (isArrLike ? arrayEach : baseForOwn)(object, function(value, index, object2) {
          return iteratee(accumulator, value, index, object2);
        });
        return accumulator;
      }
      module.exports = transform;
    }
  });

  // node_modules/lodash/_isFlattenable.js
  var require_isFlattenable = __commonJS({
    "node_modules/lodash/_isFlattenable.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var spreadableSymbol = Symbol2 ? Symbol2.isConcatSpreadable : void 0;
      function isFlattenable(value) {
        return isArray(value) || isArguments(value) || !!(spreadableSymbol && value && value[spreadableSymbol]);
      }
      module.exports = isFlattenable;
    }
  });

  // node_modules/lodash/_baseFlatten.js
  var require_baseFlatten = __commonJS({
    "node_modules/lodash/_baseFlatten.js"(exports, module) {
      var arrayPush = require_arrayPush();
      var isFlattenable = require_isFlattenable();
      function baseFlatten(array, depth, predicate, isStrict, result) {
        var index = -1, length = array.length;
        predicate || (predicate = isFlattenable);
        result || (result = []);
        while (++index < length) {
          var value = array[index];
          if (depth > 0 && predicate(value)) {
            if (depth > 1) {
              baseFlatten(value, depth - 1, predicate, isStrict, result);
            } else {
              arrayPush(result, value);
            }
          } else if (!isStrict) {
            result[result.length] = value;
          }
        }
        return result;
      }
      module.exports = baseFlatten;
    }
  });

  // node_modules/lodash/_apply.js
  var require_apply = __commonJS({
    "node_modules/lodash/_apply.js"(exports, module) {
      function apply(func, thisArg, args) {
        switch (args.length) {
          case 0:
            return func.call(thisArg);
          case 1:
            return func.call(thisArg, args[0]);
          case 2:
            return func.call(thisArg, args[0], args[1]);
          case 3:
            return func.call(thisArg, args[0], args[1], args[2]);
        }
        return func.apply(thisArg, args);
      }
      module.exports = apply;
    }
  });

  // node_modules/lodash/_overRest.js
  var require_overRest = __commonJS({
    "node_modules/lodash/_overRest.js"(exports, module) {
      var apply = require_apply();
      var nativeMax = Math.max;
      function overRest(func, start, transform) {
        start = nativeMax(start === void 0 ? func.length - 1 : start, 0);
        return function() {
          var args = arguments, index = -1, length = nativeMax(args.length - start, 0), array = Array(length);
          while (++index < length) {
            array[index] = args[start + index];
          }
          index = -1;
          var otherArgs = Array(start + 1);
          while (++index < start) {
            otherArgs[index] = args[index];
          }
          otherArgs[start] = transform(array);
          return apply(func, this, otherArgs);
        };
      }
      module.exports = overRest;
    }
  });

  // node_modules/lodash/_baseSetToString.js
  var require_baseSetToString = __commonJS({
    "node_modules/lodash/_baseSetToString.js"(exports, module) {
      var constant = require_constant();
      var defineProperty = require_defineProperty();
      var identity = require_identity();
      var baseSetToString = !defineProperty ? identity : function(func, string) {
        return defineProperty(func, "toString", {
          "configurable": true,
          "enumerable": false,
          "value": constant(string),
          "writable": true
        });
      };
      module.exports = baseSetToString;
    }
  });

  // node_modules/lodash/_shortOut.js
  var require_shortOut = __commonJS({
    "node_modules/lodash/_shortOut.js"(exports, module) {
      var HOT_COUNT = 800;
      var HOT_SPAN = 16;
      var nativeNow = Date.now;
      function shortOut(func) {
        var count = 0, lastCalled = 0;
        return function() {
          var stamp = nativeNow(), remaining = HOT_SPAN - (stamp - lastCalled);
          lastCalled = stamp;
          if (remaining > 0) {
            if (++count >= HOT_COUNT) {
              return arguments[0];
            }
          } else {
            count = 0;
          }
          return func.apply(void 0, arguments);
        };
      }
      module.exports = shortOut;
    }
  });

  // node_modules/lodash/_setToString.js
  var require_setToString = __commonJS({
    "node_modules/lodash/_setToString.js"(exports, module) {
      var baseSetToString = require_baseSetToString();
      var shortOut = require_shortOut();
      var setToString = shortOut(baseSetToString);
      module.exports = setToString;
    }
  });

  // node_modules/lodash/_baseRest.js
  var require_baseRest = __commonJS({
    "node_modules/lodash/_baseRest.js"(exports, module) {
      var identity = require_identity();
      var overRest = require_overRest();
      var setToString = require_setToString();
      function baseRest(func, start) {
        return setToString(overRest(func, start, identity), func + "");
      }
      module.exports = baseRest;
    }
  });

  // node_modules/lodash/_baseFindIndex.js
  var require_baseFindIndex = __commonJS({
    "node_modules/lodash/_baseFindIndex.js"(exports, module) {
      function baseFindIndex(array, predicate, fromIndex, fromRight) {
        var length = array.length, index = fromIndex + (fromRight ? 1 : -1);
        while (fromRight ? index-- : ++index < length) {
          if (predicate(array[index], index, array)) {
            return index;
          }
        }
        return -1;
      }
      module.exports = baseFindIndex;
    }
  });

  // node_modules/lodash/_baseIsNaN.js
  var require_baseIsNaN = __commonJS({
    "node_modules/lodash/_baseIsNaN.js"(exports, module) {
      function baseIsNaN(value) {
        return value !== value;
      }
      module.exports = baseIsNaN;
    }
  });

  // node_modules/lodash/_strictIndexOf.js
  var require_strictIndexOf = __commonJS({
    "node_modules/lodash/_strictIndexOf.js"(exports, module) {
      function strictIndexOf(array, value, fromIndex) {
        var index = fromIndex - 1, length = array.length;
        while (++index < length) {
          if (array[index] === value) {
            return index;
          }
        }
        return -1;
      }
      module.exports = strictIndexOf;
    }
  });

  // node_modules/lodash/_baseIndexOf.js
  var require_baseIndexOf = __commonJS({
    "node_modules/lodash/_baseIndexOf.js"(exports, module) {
      var baseFindIndex = require_baseFindIndex();
      var baseIsNaN = require_baseIsNaN();
      var strictIndexOf = require_strictIndexOf();
      function baseIndexOf(array, value, fromIndex) {
        return value === value ? strictIndexOf(array, value, fromIndex) : baseFindIndex(array, baseIsNaN, fromIndex);
      }
      module.exports = baseIndexOf;
    }
  });

  // node_modules/lodash/_arrayIncludes.js
  var require_arrayIncludes = __commonJS({
    "node_modules/lodash/_arrayIncludes.js"(exports, module) {
      var baseIndexOf = require_baseIndexOf();
      function arrayIncludes(array, value) {
        var length = array == null ? 0 : array.length;
        return !!length && baseIndexOf(array, value, 0) > -1;
      }
      module.exports = arrayIncludes;
    }
  });

  // node_modules/lodash/_arrayIncludesWith.js
  var require_arrayIncludesWith = __commonJS({
    "node_modules/lodash/_arrayIncludesWith.js"(exports, module) {
      function arrayIncludesWith(array, value, comparator) {
        var index = -1, length = array == null ? 0 : array.length;
        while (++index < length) {
          if (comparator(value, array[index])) {
            return true;
          }
        }
        return false;
      }
      module.exports = arrayIncludesWith;
    }
  });

  // node_modules/lodash/noop.js
  var require_noop = __commonJS({
    "node_modules/lodash/noop.js"(exports, module) {
      function noop() {
      }
      module.exports = noop;
    }
  });

  // node_modules/lodash/_createSet.js
  var require_createSet = __commonJS({
    "node_modules/lodash/_createSet.js"(exports, module) {
      var Set2 = require_Set();
      var noop = require_noop();
      var setToArray = require_setToArray();
      var INFINITY = 1 / 0;
      var createSet = !(Set2 && 1 / setToArray(new Set2([, -0]))[1] == INFINITY) ? noop : function(values) {
        return new Set2(values);
      };
      module.exports = createSet;
    }
  });

  // node_modules/lodash/_baseUniq.js
  var require_baseUniq = __commonJS({
    "node_modules/lodash/_baseUniq.js"(exports, module) {
      var SetCache = require_SetCache();
      var arrayIncludes = require_arrayIncludes();
      var arrayIncludesWith = require_arrayIncludesWith();
      var cacheHas = require_cacheHas();
      var createSet = require_createSet();
      var setToArray = require_setToArray();
      var LARGE_ARRAY_SIZE = 200;
      function baseUniq(array, iteratee, comparator) {
        var index = -1, includes = arrayIncludes, length = array.length, isCommon = true, result = [], seen = result;
        if (comparator) {
          isCommon = false;
          includes = arrayIncludesWith;
        } else if (length >= LARGE_ARRAY_SIZE) {
          var set = iteratee ? null : createSet(array);
          if (set) {
            return setToArray(set);
          }
          isCommon = false;
          includes = cacheHas;
          seen = new SetCache();
        } else {
          seen = iteratee ? [] : result;
        }
        outer:
          while (++index < length) {
            var value = array[index], computed = iteratee ? iteratee(value) : value;
            value = comparator || value !== 0 ? value : 0;
            if (isCommon && computed === computed) {
              var seenIndex = seen.length;
              while (seenIndex--) {
                if (seen[seenIndex] === computed) {
                  continue outer;
                }
              }
              if (iteratee) {
                seen.push(computed);
              }
              result.push(value);
            } else if (!includes(seen, computed, comparator)) {
              if (seen !== result) {
                seen.push(computed);
              }
              result.push(value);
            }
          }
        return result;
      }
      module.exports = baseUniq;
    }
  });

  // node_modules/lodash/isArrayLikeObject.js
  var require_isArrayLikeObject = __commonJS({
    "node_modules/lodash/isArrayLikeObject.js"(exports, module) {
      var isArrayLike = require_isArrayLike();
      var isObjectLike = require_isObjectLike();
      function isArrayLikeObject(value) {
        return isObjectLike(value) && isArrayLike(value);
      }
      module.exports = isArrayLikeObject;
    }
  });

  // node_modules/lodash/union.js
  var require_union = __commonJS({
    "node_modules/lodash/union.js"(exports, module) {
      var baseFlatten = require_baseFlatten();
      var baseRest = require_baseRest();
      var baseUniq = require_baseUniq();
      var isArrayLikeObject = require_isArrayLikeObject();
      var union = baseRest(function(arrays) {
        return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true));
      });
      module.exports = union;
    }
  });

  // node_modules/lodash/_baseValues.js
  var require_baseValues = __commonJS({
    "node_modules/lodash/_baseValues.js"(exports, module) {
      var arrayMap = require_arrayMap();
      function baseValues(object, props) {
        return arrayMap(props, function(key) {
          return object[key];
        });
      }
      module.exports = baseValues;
    }
  });

  // node_modules/lodash/values.js
  var require_values = __commonJS({
    "node_modules/lodash/values.js"(exports, module) {
      var baseValues = require_baseValues();
      var keys = require_keys();
      function values(object) {
        return object == null ? [] : baseValues(object, keys(object));
      }
      module.exports = values;
    }
  });

  // node_modules/graphlib/lib/lodash.js
  var require_lodash = __commonJS({
    "node_modules/graphlib/lib/lodash.js"(exports, module) {
      var lodash;
      if (typeof __require === "function") {
        try {
          lodash = {
            clone: require_clone(),
            constant: require_constant(),
            each: require_each(),
            filter: require_filter(),
            has: require_has(),
            isArray: require_isArray(),
            isEmpty: require_isEmpty(),
            isFunction: require_isFunction(),
            isUndefined: require_isUndefined(),
            keys: require_keys(),
            map: require_map(),
            reduce: require_reduce(),
            size: require_size(),
            transform: require_transform(),
            union: require_union(),
            values: require_values()
          };
        } catch (e) {
        }
      }
      if (!lodash) {
        lodash = window._;
      }
      module.exports = lodash;
    }
  });

  // node_modules/graphlib/lib/graph.js
  var require_graph = __commonJS({
    "node_modules/graphlib/lib/graph.js"(exports, module) {
      "use strict";
      var _ = require_lodash();
      module.exports = Graph;
      var DEFAULT_EDGE_NAME = "\0";
      var GRAPH_NODE = "\0";
      var EDGE_KEY_DELIM = "";
      function Graph(opts) {
        this._isDirected = _.has(opts, "directed") ? opts.directed : true;
        this._isMultigraph = _.has(opts, "multigraph") ? opts.multigraph : false;
        this._isCompound = _.has(opts, "compound") ? opts.compound : false;
        this._label = void 0;
        this._defaultNodeLabelFn = _.constant(void 0);
        this._defaultEdgeLabelFn = _.constant(void 0);
        this._nodes = {};
        if (this._isCompound) {
          this._parent = {};
          this._children = {};
          this._children[GRAPH_NODE] = {};
        }
        this._in = {};
        this._preds = {};
        this._out = {};
        this._sucs = {};
        this._edgeObjs = {};
        this._edgeLabels = {};
      }
      Graph.prototype._nodeCount = 0;
      Graph.prototype._edgeCount = 0;
      Graph.prototype.isDirected = function() {
        return this._isDirected;
      };
      Graph.prototype.isMultigraph = function() {
        return this._isMultigraph;
      };
      Graph.prototype.isCompound = function() {
        return this._isCompound;
      };
      Graph.prototype.setGraph = function(label) {
        this._label = label;
        return this;
      };
      Graph.prototype.graph = function() {
        return this._label;
      };
      Graph.prototype.setDefaultNodeLabel = function(newDefault) {
        if (!_.isFunction(newDefault)) {
          newDefault = _.constant(newDefault);
        }
        this._defaultNodeLabelFn = newDefault;
        return this;
      };
      Graph.prototype.nodeCount = function() {
        return this._nodeCount;
      };
      Graph.prototype.nodes = function() {
        return _.keys(this._nodes);
      };
      Graph.prototype.sources = function() {
        var self2 = this;
        return _.filter(this.nodes(), function(v) {
          return _.isEmpty(self2._in[v]);
        });
      };
      Graph.prototype.sinks = function() {
        var self2 = this;
        return _.filter(this.nodes(), function(v) {
          return _.isEmpty(self2._out[v]);
        });
      };
      Graph.prototype.setNodes = function(vs, value) {
        var args = arguments;
        var self2 = this;
        _.each(vs, function(v) {
          if (args.length > 1) {
            self2.setNode(v, value);
          } else {
            self2.setNode(v);
          }
        });
        return this;
      };
      Graph.prototype.setNode = function(v, value) {
        if (_.has(this._nodes, v)) {
          if (arguments.length > 1) {
            this._nodes[v] = value;
          }
          return this;
        }
        this._nodes[v] = arguments.length > 1 ? value : this._defaultNodeLabelFn(v);
        if (this._isCompound) {
          this._parent[v] = GRAPH_NODE;
          this._children[v] = {};
          this._children[GRAPH_NODE][v] = true;
        }
        this._in[v] = {};
        this._preds[v] = {};
        this._out[v] = {};
        this._sucs[v] = {};
        ++this._nodeCount;
        return this;
      };
      Graph.prototype.node = function(v) {
        return this._nodes[v];
      };
      Graph.prototype.hasNode = function(v) {
        return _.has(this._nodes, v);
      };
      Graph.prototype.removeNode = function(v) {
        var self2 = this;
        if (_.has(this._nodes, v)) {
          var removeEdge = function(e) {
            self2.removeEdge(self2._edgeObjs[e]);
          };
          delete this._nodes[v];
          if (this._isCompound) {
            this._removeFromParentsChildList(v);
            delete this._parent[v];
            _.each(this.children(v), function(child) {
              self2.setParent(child);
            });
            delete this._children[v];
          }
          _.each(_.keys(this._in[v]), removeEdge);
          delete this._in[v];
          delete this._preds[v];
          _.each(_.keys(this._out[v]), removeEdge);
          delete this._out[v];
          delete this._sucs[v];
          --this._nodeCount;
        }
        return this;
      };
      Graph.prototype.setParent = function(v, parent) {
        if (!this._isCompound) {
          throw new Error("Cannot set parent in a non-compound graph");
        }
        if (_.isUndefined(parent)) {
          parent = GRAPH_NODE;
        } else {
          parent += "";
          for (var ancestor = parent; !_.isUndefined(ancestor); ancestor = this.parent(ancestor)) {
            if (ancestor === v) {
              throw new Error("Setting " + parent + " as parent of " + v + " would create a cycle");
            }
          }
          this.setNode(parent);
        }
        this.setNode(v);
        this._removeFromParentsChildList(v);
        this._parent[v] = parent;
        this._children[parent][v] = true;
        return this;
      };
      Graph.prototype._removeFromParentsChildList = function(v) {
        delete this._children[this._parent[v]][v];
      };
      Graph.prototype.parent = function(v) {
        if (this._isCompound) {
          var parent = this._parent[v];
          if (parent !== GRAPH_NODE) {
            return parent;
          }
        }
      };
      Graph.prototype.children = function(v) {
        if (_.isUndefined(v)) {
          v = GRAPH_NODE;
        }
        if (this._isCompound) {
          var children = this._children[v];
          if (children) {
            return _.keys(children);
          }
        } else if (v === GRAPH_NODE) {
          return this.nodes();
        } else if (this.hasNode(v)) {
          return [];
        }
      };
      Graph.prototype.predecessors = function(v) {
        var predsV = this._preds[v];
        if (predsV) {
          return _.keys(predsV);
        }
      };
      Graph.prototype.successors = function(v) {
        var sucsV = this._sucs[v];
        if (sucsV) {
          return _.keys(sucsV);
        }
      };
      Graph.prototype.neighbors = function(v) {
        var preds = this.predecessors(v);
        if (preds) {
          return _.union(preds, this.successors(v));
        }
      };
      Graph.prototype.isLeaf = function(v) {
        var neighbors;
        if (this.isDirected()) {
          neighbors = this.successors(v);
        } else {
          neighbors = this.neighbors(v);
        }
        return neighbors.length === 0;
      };
      Graph.prototype.filterNodes = function(filter) {
        var copy = new this.constructor({
          directed: this._isDirected,
          multigraph: this._isMultigraph,
          compound: this._isCompound
        });
        copy.setGraph(this.graph());
        var self2 = this;
        _.each(this._nodes, function(value, v) {
          if (filter(v)) {
            copy.setNode(v, value);
          }
        });
        _.each(this._edgeObjs, function(e) {
          if (copy.hasNode(e.v) && copy.hasNode(e.w)) {
            copy.setEdge(e, self2.edge(e));
          }
        });
        var parents = {};
        function findParent(v) {
          var parent = self2.parent(v);
          if (parent === void 0 || copy.hasNode(parent)) {
            parents[v] = parent;
            return parent;
          } else if (parent in parents) {
            return parents[parent];
          } else {
            return findParent(parent);
          }
        }
        if (this._isCompound) {
          _.each(copy.nodes(), function(v) {
            copy.setParent(v, findParent(v));
          });
        }
        return copy;
      };
      Graph.prototype.setDefaultEdgeLabel = function(newDefault) {
        if (!_.isFunction(newDefault)) {
          newDefault = _.constant(newDefault);
        }
        this._defaultEdgeLabelFn = newDefault;
        return this;
      };
      Graph.prototype.edgeCount = function() {
        return this._edgeCount;
      };
      Graph.prototype.edges = function() {
        return _.values(this._edgeObjs);
      };
      Graph.prototype.setPath = function(vs, value) {
        var self2 = this;
        var args = arguments;
        _.reduce(vs, function(v, w) {
          if (args.length > 1) {
            self2.setEdge(v, w, value);
          } else {
            self2.setEdge(v, w);
          }
          return w;
        });
        return this;
      };
      Graph.prototype.setEdge = function() {
        var v, w, name, value;
        var valueSpecified = false;
        var arg0 = arguments[0];
        if (typeof arg0 === "object" && arg0 !== null && "v" in arg0) {
          v = arg0.v;
          w = arg0.w;
          name = arg0.name;
          if (arguments.length === 2) {
            value = arguments[1];
            valueSpecified = true;
          }
        } else {
          v = arg0;
          w = arguments[1];
          name = arguments[3];
          if (arguments.length > 2) {
            value = arguments[2];
            valueSpecified = true;
          }
        }
        v = "" + v;
        w = "" + w;
        if (!_.isUndefined(name)) {
          name = "" + name;
        }
        var e = edgeArgsToId(this._isDirected, v, w, name);
        if (_.has(this._edgeLabels, e)) {
          if (valueSpecified) {
            this._edgeLabels[e] = value;
          }
          return this;
        }
        if (!_.isUndefined(name) && !this._isMultigraph) {
          throw new Error("Cannot set a named edge when isMultigraph = false");
        }
        this.setNode(v);
        this.setNode(w);
        this._edgeLabels[e] = valueSpecified ? value : this._defaultEdgeLabelFn(v, w, name);
        var edgeObj = edgeArgsToObj(this._isDirected, v, w, name);
        v = edgeObj.v;
        w = edgeObj.w;
        Object.freeze(edgeObj);
        this._edgeObjs[e] = edgeObj;
        incrementOrInitEntry(this._preds[w], v);
        incrementOrInitEntry(this._sucs[v], w);
        this._in[w][e] = edgeObj;
        this._out[v][e] = edgeObj;
        this._edgeCount++;
        return this;
      };
      Graph.prototype.edge = function(v, w, name) {
        var e = arguments.length === 1 ? edgeObjToId(this._isDirected, arguments[0]) : edgeArgsToId(this._isDirected, v, w, name);
        return this._edgeLabels[e];
      };
      Graph.prototype.hasEdge = function(v, w, name) {
        var e = arguments.length === 1 ? edgeObjToId(this._isDirected, arguments[0]) : edgeArgsToId(this._isDirected, v, w, name);
        return _.has(this._edgeLabels, e);
      };
      Graph.prototype.removeEdge = function(v, w, name) {
        var e = arguments.length === 1 ? edgeObjToId(this._isDirected, arguments[0]) : edgeArgsToId(this._isDirected, v, w, name);
        var edge = this._edgeObjs[e];
        if (edge) {
          v = edge.v;
          w = edge.w;
          delete this._edgeLabels[e];
          delete this._edgeObjs[e];
          decrementOrRemoveEntry(this._preds[w], v);
          decrementOrRemoveEntry(this._sucs[v], w);
          delete this._in[w][e];
          delete this._out[v][e];
          this._edgeCount--;
        }
        return this;
      };
      Graph.prototype.inEdges = function(v, u) {
        var inV = this._in[v];
        if (inV) {
          var edges = _.values(inV);
          if (!u) {
            return edges;
          }
          return _.filter(edges, function(edge) {
            return edge.v === u;
          });
        }
      };
      Graph.prototype.outEdges = function(v, w) {
        var outV = this._out[v];
        if (outV) {
          var edges = _.values(outV);
          if (!w) {
            return edges;
          }
          return _.filter(edges, function(edge) {
            return edge.w === w;
          });
        }
      };
      Graph.prototype.nodeEdges = function(v, w) {
        var inEdges = this.inEdges(v, w);
        if (inEdges) {
          return inEdges.concat(this.outEdges(v, w));
        }
      };
      function incrementOrInitEntry(map, k) {
        if (map[k]) {
          map[k]++;
        } else {
          map[k] = 1;
        }
      }
      function decrementOrRemoveEntry(map, k) {
        if (!--map[k]) {
          delete map[k];
        }
      }
      function edgeArgsToId(isDirected, v_, w_, name) {
        var v = "" + v_;
        var w = "" + w_;
        if (!isDirected && v > w) {
          var tmp = v;
          v = w;
          w = tmp;
        }
        return v + EDGE_KEY_DELIM + w + EDGE_KEY_DELIM + (_.isUndefined(name) ? DEFAULT_EDGE_NAME : name);
      }
      function edgeArgsToObj(isDirected, v_, w_, name) {
        var v = "" + v_;
        var w = "" + w_;
        if (!isDirected && v > w) {
          var tmp = v;
          v = w;
          w = tmp;
        }
        var edgeObj = { v, w };
        if (name) {
          edgeObj.name = name;
        }
        return edgeObj;
      }
      function edgeObjToId(isDirected, edgeObj) {
        return edgeArgsToId(isDirected, edgeObj.v, edgeObj.w, edgeObj.name);
      }
    }
  });

  // node_modules/graphlib/lib/version.js
  var require_version = __commonJS({
    "node_modules/graphlib/lib/version.js"(exports, module) {
      module.exports = "2.1.8";
    }
  });

  // node_modules/graphlib/lib/index.js
  var require_lib = __commonJS({
    "node_modules/graphlib/lib/index.js"(exports, module) {
      module.exports = {
        Graph: require_graph(),
        version: require_version()
      };
    }
  });

  // node_modules/graphlib/lib/json.js
  var require_json = __commonJS({
    "node_modules/graphlib/lib/json.js"(exports, module) {
      var _ = require_lodash();
      var Graph = require_graph();
      module.exports = {
        write,
        read
      };
      function write(g) {
        var json = {
          options: {
            directed: g.isDirected(),
            multigraph: g.isMultigraph(),
            compound: g.isCompound()
          },
          nodes: writeNodes(g),
          edges: writeEdges(g)
        };
        if (!_.isUndefined(g.graph())) {
          json.value = _.clone(g.graph());
        }
        return json;
      }
      function writeNodes(g) {
        return _.map(g.nodes(), function(v) {
          var nodeValue = g.node(v);
          var parent = g.parent(v);
          var node = { v };
          if (!_.isUndefined(nodeValue)) {
            node.value = nodeValue;
          }
          if (!_.isUndefined(parent)) {
            node.parent = parent;
          }
          return node;
        });
      }
      function writeEdges(g) {
        return _.map(g.edges(), function(e) {
          var edgeValue = g.edge(e);
          var edge = { v: e.v, w: e.w };
          if (!_.isUndefined(e.name)) {
            edge.name = e.name;
          }
          if (!_.isUndefined(edgeValue)) {
            edge.value = edgeValue;
          }
          return edge;
        });
      }
      function read(json) {
        var g = new Graph(json.options).setGraph(json.value);
        _.each(json.nodes, function(entry) {
          g.setNode(entry.v, entry.value);
          if (entry.parent) {
            g.setParent(entry.v, entry.parent);
          }
        });
        _.each(json.edges, function(entry) {
          g.setEdge({ v: entry.v, w: entry.w, name: entry.name }, entry.value);
        });
        return g;
      }
    }
  });

  // node_modules/graphlib/lib/alg/components.js
  var require_components = __commonJS({
    "node_modules/graphlib/lib/alg/components.js"(exports, module) {
      var _ = require_lodash();
      module.exports = components;
      function components(g) {
        var visited = {};
        var cmpts = [];
        var cmpt;
        function dfs(v) {
          if (_.has(visited, v)) return;
          visited[v] = true;
          cmpt.push(v);
          _.each(g.successors(v), dfs);
          _.each(g.predecessors(v), dfs);
        }
        _.each(g.nodes(), function(v) {
          cmpt = [];
          dfs(v);
          if (cmpt.length) {
            cmpts.push(cmpt);
          }
        });
        return cmpts;
      }
    }
  });

  // node_modules/graphlib/lib/data/priority-queue.js
  var require_priority_queue = __commonJS({
    "node_modules/graphlib/lib/data/priority-queue.js"(exports, module) {
      var _ = require_lodash();
      module.exports = PriorityQueue;
      function PriorityQueue() {
        this._arr = [];
        this._keyIndices = {};
      }
      PriorityQueue.prototype.size = function() {
        return this._arr.length;
      };
      PriorityQueue.prototype.keys = function() {
        return this._arr.map(function(x) {
          return x.key;
        });
      };
      PriorityQueue.prototype.has = function(key) {
        return _.has(this._keyIndices, key);
      };
      PriorityQueue.prototype.priority = function(key) {
        var index = this._keyIndices[key];
        if (index !== void 0) {
          return this._arr[index].priority;
        }
      };
      PriorityQueue.prototype.min = function() {
        if (this.size() === 0) {
          throw new Error("Queue underflow");
        }
        return this._arr[0].key;
      };
      PriorityQueue.prototype.add = function(key, priority) {
        var keyIndices = this._keyIndices;
        key = String(key);
        if (!_.has(keyIndices, key)) {
          var arr = this._arr;
          var index = arr.length;
          keyIndices[key] = index;
          arr.push({ key, priority });
          this._decrease(index);
          return true;
        }
        return false;
      };
      PriorityQueue.prototype.removeMin = function() {
        this._swap(0, this._arr.length - 1);
        var min = this._arr.pop();
        delete this._keyIndices[min.key];
        this._heapify(0);
        return min.key;
      };
      PriorityQueue.prototype.decrease = function(key, priority) {
        var index = this._keyIndices[key];
        if (priority > this._arr[index].priority) {
          throw new Error("New priority is greater than current priority. Key: " + key + " Old: " + this._arr[index].priority + " New: " + priority);
        }
        this._arr[index].priority = priority;
        this._decrease(index);
      };
      PriorityQueue.prototype._heapify = function(i) {
        var arr = this._arr;
        var l = 2 * i;
        var r = l + 1;
        var largest = i;
        if (l < arr.length) {
          largest = arr[l].priority < arr[largest].priority ? l : largest;
          if (r < arr.length) {
            largest = arr[r].priority < arr[largest].priority ? r : largest;
          }
          if (largest !== i) {
            this._swap(i, largest);
            this._heapify(largest);
          }
        }
      };
      PriorityQueue.prototype._decrease = function(index) {
        var arr = this._arr;
        var priority = arr[index].priority;
        var parent;
        while (index !== 0) {
          parent = index >> 1;
          if (arr[parent].priority < priority) {
            break;
          }
          this._swap(index, parent);
          index = parent;
        }
      };
      PriorityQueue.prototype._swap = function(i, j) {
        var arr = this._arr;
        var keyIndices = this._keyIndices;
        var origArrI = arr[i];
        var origArrJ = arr[j];
        arr[i] = origArrJ;
        arr[j] = origArrI;
        keyIndices[origArrJ.key] = i;
        keyIndices[origArrI.key] = j;
      };
    }
  });

  // node_modules/graphlib/lib/alg/dijkstra.js
  var require_dijkstra = __commonJS({
    "node_modules/graphlib/lib/alg/dijkstra.js"(exports, module) {
      var _ = require_lodash();
      var PriorityQueue = require_priority_queue();
      module.exports = dijkstra;
      var DEFAULT_WEIGHT_FUNC = _.constant(1);
      function dijkstra(g, source, weightFn, edgeFn) {
        return runDijkstra(
          g,
          String(source),
          weightFn || DEFAULT_WEIGHT_FUNC,
          edgeFn || function(v) {
            return g.outEdges(v);
          }
        );
      }
      function runDijkstra(g, source, weightFn, edgeFn) {
        var results = {};
        var pq = new PriorityQueue();
        var v, vEntry;
        var updateNeighbors = function(edge) {
          var w = edge.v !== v ? edge.v : edge.w;
          var wEntry = results[w];
          var weight = weightFn(edge);
          var distance = vEntry.distance + weight;
          if (weight < 0) {
            throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + edge + " Weight: " + weight);
          }
          if (distance < wEntry.distance) {
            wEntry.distance = distance;
            wEntry.predecessor = v;
            pq.decrease(w, distance);
          }
        };
        g.nodes().forEach(function(v2) {
          var distance = v2 === source ? 0 : Number.POSITIVE_INFINITY;
          results[v2] = { distance };
          pq.add(v2, distance);
        });
        while (pq.size() > 0) {
          v = pq.removeMin();
          vEntry = results[v];
          if (vEntry.distance === Number.POSITIVE_INFINITY) {
            break;
          }
          edgeFn(v).forEach(updateNeighbors);
        }
        return results;
      }
    }
  });

  // node_modules/graphlib/lib/alg/dijkstra-all.js
  var require_dijkstra_all = __commonJS({
    "node_modules/graphlib/lib/alg/dijkstra-all.js"(exports, module) {
      var dijkstra = require_dijkstra();
      var _ = require_lodash();
      module.exports = dijkstraAll;
      function dijkstraAll(g, weightFunc, edgeFunc) {
        return _.transform(g.nodes(), function(acc, v) {
          acc[v] = dijkstra(g, v, weightFunc, edgeFunc);
        }, {});
      }
    }
  });

  // node_modules/graphlib/lib/alg/tarjan.js
  var require_tarjan = __commonJS({
    "node_modules/graphlib/lib/alg/tarjan.js"(exports, module) {
      var _ = require_lodash();
      module.exports = tarjan;
      function tarjan(g) {
        var index = 0;
        var stack = [];
        var visited = {};
        var results = [];
        function dfs(v) {
          var entry = visited[v] = {
            onStack: true,
            lowlink: index,
            index: index++
          };
          stack.push(v);
          g.successors(v).forEach(function(w2) {
            if (!_.has(visited, w2)) {
              dfs(w2);
              entry.lowlink = Math.min(entry.lowlink, visited[w2].lowlink);
            } else if (visited[w2].onStack) {
              entry.lowlink = Math.min(entry.lowlink, visited[w2].index);
            }
          });
          if (entry.lowlink === entry.index) {
            var cmpt = [];
            var w;
            do {
              w = stack.pop();
              visited[w].onStack = false;
              cmpt.push(w);
            } while (v !== w);
            results.push(cmpt);
          }
        }
        g.nodes().forEach(function(v) {
          if (!_.has(visited, v)) {
            dfs(v);
          }
        });
        return results;
      }
    }
  });

  // node_modules/graphlib/lib/alg/find-cycles.js
  var require_find_cycles = __commonJS({
    "node_modules/graphlib/lib/alg/find-cycles.js"(exports, module) {
      var _ = require_lodash();
      var tarjan = require_tarjan();
      module.exports = findCycles;
      function findCycles(g) {
        return _.filter(tarjan(g), function(cmpt) {
          return cmpt.length > 1 || cmpt.length === 1 && g.hasEdge(cmpt[0], cmpt[0]);
        });
      }
    }
  });

  // node_modules/graphlib/lib/alg/floyd-warshall.js
  var require_floyd_warshall = __commonJS({
    "node_modules/graphlib/lib/alg/floyd-warshall.js"(exports, module) {
      var _ = require_lodash();
      module.exports = floydWarshall;
      var DEFAULT_WEIGHT_FUNC = _.constant(1);
      function floydWarshall(g, weightFn, edgeFn) {
        return runFloydWarshall(
          g,
          weightFn || DEFAULT_WEIGHT_FUNC,
          edgeFn || function(v) {
            return g.outEdges(v);
          }
        );
      }
      function runFloydWarshall(g, weightFn, edgeFn) {
        var results = {};
        var nodes = g.nodes();
        nodes.forEach(function(v) {
          results[v] = {};
          results[v][v] = { distance: 0 };
          nodes.forEach(function(w) {
            if (v !== w) {
              results[v][w] = { distance: Number.POSITIVE_INFINITY };
            }
          });
          edgeFn(v).forEach(function(edge) {
            var w = edge.v === v ? edge.w : edge.v;
            var d = weightFn(edge);
            results[v][w] = { distance: d, predecessor: v };
          });
        });
        nodes.forEach(function(k) {
          var rowK = results[k];
          nodes.forEach(function(i) {
            var rowI = results[i];
            nodes.forEach(function(j) {
              var ik = rowI[k];
              var kj = rowK[j];
              var ij = rowI[j];
              var altDistance = ik.distance + kj.distance;
              if (altDistance < ij.distance) {
                ij.distance = altDistance;
                ij.predecessor = kj.predecessor;
              }
            });
          });
        });
        return results;
      }
    }
  });

  // node_modules/graphlib/lib/alg/topsort.js
  var require_topsort = __commonJS({
    "node_modules/graphlib/lib/alg/topsort.js"(exports, module) {
      var _ = require_lodash();
      module.exports = topsort;
      topsort.CycleException = CycleException;
      function topsort(g) {
        var visited = {};
        var stack = {};
        var results = [];
        function visit(node) {
          if (_.has(stack, node)) {
            throw new CycleException();
          }
          if (!_.has(visited, node)) {
            stack[node] = true;
            visited[node] = true;
            _.each(g.predecessors(node), visit);
            delete stack[node];
            results.push(node);
          }
        }
        _.each(g.sinks(), visit);
        if (_.size(visited) !== g.nodeCount()) {
          throw new CycleException();
        }
        return results;
      }
      function CycleException() {
      }
      CycleException.prototype = new Error();
    }
  });

  // node_modules/graphlib/lib/alg/is-acyclic.js
  var require_is_acyclic = __commonJS({
    "node_modules/graphlib/lib/alg/is-acyclic.js"(exports, module) {
      var topsort = require_topsort();
      module.exports = isAcyclic;
      function isAcyclic(g) {
        try {
          topsort(g);
        } catch (e) {
          if (e instanceof topsort.CycleException) {
            return false;
          }
          throw e;
        }
        return true;
      }
    }
  });

  // node_modules/graphlib/lib/alg/dfs.js
  var require_dfs = __commonJS({
    "node_modules/graphlib/lib/alg/dfs.js"(exports, module) {
      var _ = require_lodash();
      module.exports = dfs;
      function dfs(g, vs, order) {
        if (!_.isArray(vs)) {
          vs = [vs];
        }
        var navigation = (g.isDirected() ? g.successors : g.neighbors).bind(g);
        var acc = [];
        var visited = {};
        _.each(vs, function(v) {
          if (!g.hasNode(v)) {
            throw new Error("Graph does not have node: " + v);
          }
          doDfs(g, v, order === "post", visited, navigation, acc);
        });
        return acc;
      }
      function doDfs(g, v, postorder, visited, navigation, acc) {
        if (!_.has(visited, v)) {
          visited[v] = true;
          if (!postorder) {
            acc.push(v);
          }
          _.each(navigation(v), function(w) {
            doDfs(g, w, postorder, visited, navigation, acc);
          });
          if (postorder) {
            acc.push(v);
          }
        }
      }
    }
  });

  // node_modules/graphlib/lib/alg/postorder.js
  var require_postorder = __commonJS({
    "node_modules/graphlib/lib/alg/postorder.js"(exports, module) {
      var dfs = require_dfs();
      module.exports = postorder;
      function postorder(g, vs) {
        return dfs(g, vs, "post");
      }
    }
  });

  // node_modules/graphlib/lib/alg/preorder.js
  var require_preorder = __commonJS({
    "node_modules/graphlib/lib/alg/preorder.js"(exports, module) {
      var dfs = require_dfs();
      module.exports = preorder;
      function preorder(g, vs) {
        return dfs(g, vs, "pre");
      }
    }
  });

  // node_modules/graphlib/lib/alg/prim.js
  var require_prim = __commonJS({
    "node_modules/graphlib/lib/alg/prim.js"(exports, module) {
      var _ = require_lodash();
      var Graph = require_graph();
      var PriorityQueue = require_priority_queue();
      module.exports = prim;
      function prim(g, weightFunc) {
        var result = new Graph();
        var parents = {};
        var pq = new PriorityQueue();
        var v;
        function updateNeighbors(edge) {
          var w = edge.v === v ? edge.w : edge.v;
          var pri = pq.priority(w);
          if (pri !== void 0) {
            var edgeWeight = weightFunc(edge);
            if (edgeWeight < pri) {
              parents[w] = v;
              pq.decrease(w, edgeWeight);
            }
          }
        }
        if (g.nodeCount() === 0) {
          return result;
        }
        _.each(g.nodes(), function(v2) {
          pq.add(v2, Number.POSITIVE_INFINITY);
          result.setNode(v2);
        });
        pq.decrease(g.nodes()[0], 0);
        var init2 = false;
        while (pq.size() > 0) {
          v = pq.removeMin();
          if (_.has(parents, v)) {
            result.setEdge(v, parents[v]);
          } else if (init2) {
            throw new Error("Input graph is not connected: " + g);
          } else {
            init2 = true;
          }
          g.nodeEdges(v).forEach(updateNeighbors);
        }
        return result;
      }
    }
  });

  // node_modules/graphlib/lib/alg/index.js
  var require_alg = __commonJS({
    "node_modules/graphlib/lib/alg/index.js"(exports, module) {
      module.exports = {
        components: require_components(),
        dijkstra: require_dijkstra(),
        dijkstraAll: require_dijkstra_all(),
        findCycles: require_find_cycles(),
        floydWarshall: require_floyd_warshall(),
        isAcyclic: require_is_acyclic(),
        postorder: require_postorder(),
        preorder: require_preorder(),
        prim: require_prim(),
        tarjan: require_tarjan(),
        topsort: require_topsort()
      };
    }
  });

  // node_modules/graphlib/index.js
  var require_graphlib = __commonJS({
    "node_modules/graphlib/index.js"(exports, module) {
      var lib = require_lib();
      module.exports = {
        Graph: lib.Graph,
        json: require_json(),
        alg: require_alg(),
        version: lib.version
      };
    }
  });

  // node_modules/dagre/lib/graphlib.js
  var require_graphlib2 = __commonJS({
    "node_modules/dagre/lib/graphlib.js"(exports, module) {
      var graphlib;
      if (typeof __require === "function") {
        try {
          graphlib = require_graphlib();
        } catch (e) {
        }
      }
      if (!graphlib) {
        graphlib = window.graphlib;
      }
      module.exports = graphlib;
    }
  });

  // node_modules/lodash/cloneDeep.js
  var require_cloneDeep = __commonJS({
    "node_modules/lodash/cloneDeep.js"(exports, module) {
      var baseClone = require_baseClone();
      var CLONE_DEEP_FLAG = 1;
      var CLONE_SYMBOLS_FLAG = 4;
      function cloneDeep(value) {
        return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
      }
      module.exports = cloneDeep;
    }
  });

  // node_modules/lodash/_isIterateeCall.js
  var require_isIterateeCall = __commonJS({
    "node_modules/lodash/_isIterateeCall.js"(exports, module) {
      var eq = require_eq();
      var isArrayLike = require_isArrayLike();
      var isIndex = require_isIndex();
      var isObject = require_isObject();
      function isIterateeCall(value, index, object) {
        if (!isObject(object)) {
          return false;
        }
        var type = typeof index;
        if (type == "number" ? isArrayLike(object) && isIndex(index, object.length) : type == "string" && index in object) {
          return eq(object[index], value);
        }
        return false;
      }
      module.exports = isIterateeCall;
    }
  });

  // node_modules/lodash/defaults.js
  var require_defaults = __commonJS({
    "node_modules/lodash/defaults.js"(exports, module) {
      var baseRest = require_baseRest();
      var eq = require_eq();
      var isIterateeCall = require_isIterateeCall();
      var keysIn2 = require_keysIn();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var defaults = baseRest(function(object, sources) {
        object = Object(object);
        var index = -1;
        var length = sources.length;
        var guard = length > 2 ? sources[2] : void 0;
        if (guard && isIterateeCall(sources[0], sources[1], guard)) {
          length = 1;
        }
        while (++index < length) {
          var source = sources[index];
          var props = keysIn2(source);
          var propsIndex = -1;
          var propsLength = props.length;
          while (++propsIndex < propsLength) {
            var key = props[propsIndex];
            var value = object[key];
            if (value === void 0 || eq(value, objectProto[key]) && !hasOwnProperty.call(object, key)) {
              object[key] = source[key];
            }
          }
        }
        return object;
      });
      module.exports = defaults;
    }
  });

  // node_modules/lodash/_createFind.js
  var require_createFind = __commonJS({
    "node_modules/lodash/_createFind.js"(exports, module) {
      var baseIteratee = require_baseIteratee();
      var isArrayLike = require_isArrayLike();
      var keys = require_keys();
      function createFind(findIndexFunc) {
        return function(collection, predicate, fromIndex) {
          var iterable = Object(collection);
          if (!isArrayLike(collection)) {
            var iteratee = baseIteratee(predicate, 3);
            collection = keys(collection);
            predicate = function(key) {
              return iteratee(iterable[key], key, iterable);
            };
          }
          var index = findIndexFunc(collection, predicate, fromIndex);
          return index > -1 ? iterable[iteratee ? collection[index] : index] : void 0;
        };
      }
      module.exports = createFind;
    }
  });

  // node_modules/lodash/toNumber.js
  var require_toNumber = __commonJS({
    "node_modules/lodash/toNumber.js"(exports, module) {
      var isObject = require_isObject();
      var isSymbol = require_isSymbol();
      var NAN = 0 / 0;
      var reTrim = /^\s+|\s+$/g;
      var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
      var reIsBinary = /^0b[01]+$/i;
      var reIsOctal = /^0o[0-7]+$/i;
      var freeParseInt = parseInt;
      function toNumber(value) {
        if (typeof value == "number") {
          return value;
        }
        if (isSymbol(value)) {
          return NAN;
        }
        if (isObject(value)) {
          var other = typeof value.valueOf == "function" ? value.valueOf() : value;
          value = isObject(other) ? other + "" : other;
        }
        if (typeof value != "string") {
          return value === 0 ? value : +value;
        }
        value = value.replace(reTrim, "");
        var isBinary = reIsBinary.test(value);
        return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
      }
      module.exports = toNumber;
    }
  });

  // node_modules/lodash/toFinite.js
  var require_toFinite = __commonJS({
    "node_modules/lodash/toFinite.js"(exports, module) {
      var toNumber = require_toNumber();
      var INFINITY = 1 / 0;
      var MAX_INTEGER = 17976931348623157e292;
      function toFinite(value) {
        if (!value) {
          return value === 0 ? value : 0;
        }
        value = toNumber(value);
        if (value === INFINITY || value === -INFINITY) {
          var sign = value < 0 ? -1 : 1;
          return sign * MAX_INTEGER;
        }
        return value === value ? value : 0;
      }
      module.exports = toFinite;
    }
  });

  // node_modules/lodash/toInteger.js
  var require_toInteger = __commonJS({
    "node_modules/lodash/toInteger.js"(exports, module) {
      var toFinite = require_toFinite();
      function toInteger(value) {
        var result = toFinite(value), remainder = result % 1;
        return result === result ? remainder ? result - remainder : result : 0;
      }
      module.exports = toInteger;
    }
  });

  // node_modules/lodash/findIndex.js
  var require_findIndex = __commonJS({
    "node_modules/lodash/findIndex.js"(exports, module) {
      var baseFindIndex = require_baseFindIndex();
      var baseIteratee = require_baseIteratee();
      var toInteger = require_toInteger();
      var nativeMax = Math.max;
      function findIndex(array, predicate, fromIndex) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return -1;
        }
        var index = fromIndex == null ? 0 : toInteger(fromIndex);
        if (index < 0) {
          index = nativeMax(length + index, 0);
        }
        return baseFindIndex(array, baseIteratee(predicate, 3), index);
      }
      module.exports = findIndex;
    }
  });

  // node_modules/lodash/find.js
  var require_find = __commonJS({
    "node_modules/lodash/find.js"(exports, module) {
      var createFind = require_createFind();
      var findIndex = require_findIndex();
      var find = createFind(findIndex);
      module.exports = find;
    }
  });

  // node_modules/lodash/flatten.js
  var require_flatten = __commonJS({
    "node_modules/lodash/flatten.js"(exports, module) {
      var baseFlatten = require_baseFlatten();
      function flatten(array) {
        var length = array == null ? 0 : array.length;
        return length ? baseFlatten(array, 1) : [];
      }
      module.exports = flatten;
    }
  });

  // node_modules/lodash/forIn.js
  var require_forIn = __commonJS({
    "node_modules/lodash/forIn.js"(exports, module) {
      var baseFor = require_baseFor();
      var castFunction = require_castFunction();
      var keysIn2 = require_keysIn();
      function forIn(object, iteratee) {
        return object == null ? object : baseFor(object, castFunction(iteratee), keysIn2);
      }
      module.exports = forIn;
    }
  });

  // node_modules/lodash/last.js
  var require_last = __commonJS({
    "node_modules/lodash/last.js"(exports, module) {
      function last(array) {
        var length = array == null ? 0 : array.length;
        return length ? array[length - 1] : void 0;
      }
      module.exports = last;
    }
  });

  // node_modules/lodash/mapValues.js
  var require_mapValues = __commonJS({
    "node_modules/lodash/mapValues.js"(exports, module) {
      var baseAssignValue = require_baseAssignValue();
      var baseForOwn = require_baseForOwn();
      var baseIteratee = require_baseIteratee();
      function mapValues(object, iteratee) {
        var result = {};
        iteratee = baseIteratee(iteratee, 3);
        baseForOwn(object, function(value, key, object2) {
          baseAssignValue(result, key, iteratee(value, key, object2));
        });
        return result;
      }
      module.exports = mapValues;
    }
  });

  // node_modules/lodash/_baseExtremum.js
  var require_baseExtremum = __commonJS({
    "node_modules/lodash/_baseExtremum.js"(exports, module) {
      var isSymbol = require_isSymbol();
      function baseExtremum(array, iteratee, comparator) {
        var index = -1, length = array.length;
        while (++index < length) {
          var value = array[index], current = iteratee(value);
          if (current != null && (computed === void 0 ? current === current && !isSymbol(current) : comparator(current, computed))) {
            var computed = current, result = value;
          }
        }
        return result;
      }
      module.exports = baseExtremum;
    }
  });

  // node_modules/lodash/_baseGt.js
  var require_baseGt = __commonJS({
    "node_modules/lodash/_baseGt.js"(exports, module) {
      function baseGt(value, other) {
        return value > other;
      }
      module.exports = baseGt;
    }
  });

  // node_modules/lodash/max.js
  var require_max = __commonJS({
    "node_modules/lodash/max.js"(exports, module) {
      var baseExtremum = require_baseExtremum();
      var baseGt = require_baseGt();
      var identity = require_identity();
      function max(array) {
        return array && array.length ? baseExtremum(array, identity, baseGt) : void 0;
      }
      module.exports = max;
    }
  });

  // node_modules/lodash/_assignMergeValue.js
  var require_assignMergeValue = __commonJS({
    "node_modules/lodash/_assignMergeValue.js"(exports, module) {
      var baseAssignValue = require_baseAssignValue();
      var eq = require_eq();
      function assignMergeValue(object, key, value) {
        if (value !== void 0 && !eq(object[key], value) || value === void 0 && !(key in object)) {
          baseAssignValue(object, key, value);
        }
      }
      module.exports = assignMergeValue;
    }
  });

  // node_modules/lodash/isPlainObject.js
  var require_isPlainObject = __commonJS({
    "node_modules/lodash/isPlainObject.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var getPrototype = require_getPrototype();
      var isObjectLike = require_isObjectLike();
      var objectTag = "[object Object]";
      var funcProto = Function.prototype;
      var objectProto = Object.prototype;
      var funcToString = funcProto.toString;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var objectCtorString = funcToString.call(Object);
      function isPlainObject(value) {
        if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
          return false;
        }
        var proto = getPrototype(value);
        if (proto === null) {
          return true;
        }
        var Ctor = hasOwnProperty.call(proto, "constructor") && proto.constructor;
        return typeof Ctor == "function" && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
      }
      module.exports = isPlainObject;
    }
  });

  // node_modules/lodash/_safeGet.js
  var require_safeGet = __commonJS({
    "node_modules/lodash/_safeGet.js"(exports, module) {
      function safeGet(object, key) {
        if (key === "constructor" && typeof object[key] === "function") {
          return;
        }
        if (key == "__proto__") {
          return;
        }
        return object[key];
      }
      module.exports = safeGet;
    }
  });

  // node_modules/lodash/toPlainObject.js
  var require_toPlainObject = __commonJS({
    "node_modules/lodash/toPlainObject.js"(exports, module) {
      var copyObject = require_copyObject();
      var keysIn2 = require_keysIn();
      function toPlainObject(value) {
        return copyObject(value, keysIn2(value));
      }
      module.exports = toPlainObject;
    }
  });

  // node_modules/lodash/_baseMergeDeep.js
  var require_baseMergeDeep = __commonJS({
    "node_modules/lodash/_baseMergeDeep.js"(exports, module) {
      var assignMergeValue = require_assignMergeValue();
      var cloneBuffer = require_cloneBuffer();
      var cloneTypedArray = require_cloneTypedArray();
      var copyArray = require_copyArray();
      var initCloneObject = require_initCloneObject();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var isArrayLikeObject = require_isArrayLikeObject();
      var isBuffer = require_isBuffer();
      var isFunction = require_isFunction();
      var isObject = require_isObject();
      var isPlainObject = require_isPlainObject();
      var isTypedArray = require_isTypedArray();
      var safeGet = require_safeGet();
      var toPlainObject = require_toPlainObject();
      function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
        var objValue = safeGet(object, key), srcValue = safeGet(source, key), stacked = stack.get(srcValue);
        if (stacked) {
          assignMergeValue(object, key, stacked);
          return;
        }
        var newValue = customizer ? customizer(objValue, srcValue, key + "", object, source, stack) : void 0;
        var isCommon = newValue === void 0;
        if (isCommon) {
          var isArr = isArray(srcValue), isBuff = !isArr && isBuffer(srcValue), isTyped = !isArr && !isBuff && isTypedArray(srcValue);
          newValue = srcValue;
          if (isArr || isBuff || isTyped) {
            if (isArray(objValue)) {
              newValue = objValue;
            } else if (isArrayLikeObject(objValue)) {
              newValue = copyArray(objValue);
            } else if (isBuff) {
              isCommon = false;
              newValue = cloneBuffer(srcValue, true);
            } else if (isTyped) {
              isCommon = false;
              newValue = cloneTypedArray(srcValue, true);
            } else {
              newValue = [];
            }
          } else if (isPlainObject(srcValue) || isArguments(srcValue)) {
            newValue = objValue;
            if (isArguments(objValue)) {
              newValue = toPlainObject(objValue);
            } else if (!isObject(objValue) || isFunction(objValue)) {
              newValue = initCloneObject(srcValue);
            }
          } else {
            isCommon = false;
          }
        }
        if (isCommon) {
          stack.set(srcValue, newValue);
          mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
          stack["delete"](srcValue);
        }
        assignMergeValue(object, key, newValue);
      }
      module.exports = baseMergeDeep;
    }
  });

  // node_modules/lodash/_baseMerge.js
  var require_baseMerge = __commonJS({
    "node_modules/lodash/_baseMerge.js"(exports, module) {
      var Stack = require_Stack();
      var assignMergeValue = require_assignMergeValue();
      var baseFor = require_baseFor();
      var baseMergeDeep = require_baseMergeDeep();
      var isObject = require_isObject();
      var keysIn2 = require_keysIn();
      var safeGet = require_safeGet();
      function baseMerge(object, source, srcIndex, customizer, stack) {
        if (object === source) {
          return;
        }
        baseFor(source, function(srcValue, key) {
          stack || (stack = new Stack());
          if (isObject(srcValue)) {
            baseMergeDeep(object, source, key, srcIndex, baseMerge, customizer, stack);
          } else {
            var newValue = customizer ? customizer(safeGet(object, key), srcValue, key + "", object, source, stack) : void 0;
            if (newValue === void 0) {
              newValue = srcValue;
            }
            assignMergeValue(object, key, newValue);
          }
        }, keysIn2);
      }
      module.exports = baseMerge;
    }
  });

  // node_modules/lodash/_createAssigner.js
  var require_createAssigner = __commonJS({
    "node_modules/lodash/_createAssigner.js"(exports, module) {
      var baseRest = require_baseRest();
      var isIterateeCall = require_isIterateeCall();
      function createAssigner(assigner) {
        return baseRest(function(object, sources) {
          var index = -1, length = sources.length, customizer = length > 1 ? sources[length - 1] : void 0, guard = length > 2 ? sources[2] : void 0;
          customizer = assigner.length > 3 && typeof customizer == "function" ? (length--, customizer) : void 0;
          if (guard && isIterateeCall(sources[0], sources[1], guard)) {
            customizer = length < 3 ? void 0 : customizer;
            length = 1;
          }
          object = Object(object);
          while (++index < length) {
            var source = sources[index];
            if (source) {
              assigner(object, source, index, customizer);
            }
          }
          return object;
        });
      }
      module.exports = createAssigner;
    }
  });

  // node_modules/lodash/merge.js
  var require_merge = __commonJS({
    "node_modules/lodash/merge.js"(exports, module) {
      var baseMerge = require_baseMerge();
      var createAssigner = require_createAssigner();
      var merge = createAssigner(function(object, source, srcIndex) {
        baseMerge(object, source, srcIndex);
      });
      module.exports = merge;
    }
  });

  // node_modules/lodash/_baseLt.js
  var require_baseLt = __commonJS({
    "node_modules/lodash/_baseLt.js"(exports, module) {
      function baseLt(value, other) {
        return value < other;
      }
      module.exports = baseLt;
    }
  });

  // node_modules/lodash/min.js
  var require_min = __commonJS({
    "node_modules/lodash/min.js"(exports, module) {
      var baseExtremum = require_baseExtremum();
      var baseLt = require_baseLt();
      var identity = require_identity();
      function min(array) {
        return array && array.length ? baseExtremum(array, identity, baseLt) : void 0;
      }
      module.exports = min;
    }
  });

  // node_modules/lodash/minBy.js
  var require_minBy = __commonJS({
    "node_modules/lodash/minBy.js"(exports, module) {
      var baseExtremum = require_baseExtremum();
      var baseIteratee = require_baseIteratee();
      var baseLt = require_baseLt();
      function minBy(array, iteratee) {
        return array && array.length ? baseExtremum(array, baseIteratee(iteratee, 2), baseLt) : void 0;
      }
      module.exports = minBy;
    }
  });

  // node_modules/lodash/now.js
  var require_now = __commonJS({
    "node_modules/lodash/now.js"(exports, module) {
      var root = require_root();
      var now = function() {
        return root.Date.now();
      };
      module.exports = now;
    }
  });

  // node_modules/lodash/_baseSet.js
  var require_baseSet = __commonJS({
    "node_modules/lodash/_baseSet.js"(exports, module) {
      var assignValue = require_assignValue();
      var castPath = require_castPath();
      var isIndex = require_isIndex();
      var isObject = require_isObject();
      var toKey = require_toKey();
      function baseSet(object, path, value, customizer) {
        if (!isObject(object)) {
          return object;
        }
        path = castPath(path, object);
        var index = -1, length = path.length, lastIndex = length - 1, nested = object;
        while (nested != null && ++index < length) {
          var key = toKey(path[index]), newValue = value;
          if (index != lastIndex) {
            var objValue = nested[key];
            newValue = customizer ? customizer(objValue, key, nested) : void 0;
            if (newValue === void 0) {
              newValue = isObject(objValue) ? objValue : isIndex(path[index + 1]) ? [] : {};
            }
          }
          assignValue(nested, key, newValue);
          nested = nested[key];
        }
        return object;
      }
      module.exports = baseSet;
    }
  });

  // node_modules/lodash/_basePickBy.js
  var require_basePickBy = __commonJS({
    "node_modules/lodash/_basePickBy.js"(exports, module) {
      var baseGet = require_baseGet();
      var baseSet = require_baseSet();
      var castPath = require_castPath();
      function basePickBy(object, paths, predicate) {
        var index = -1, length = paths.length, result = {};
        while (++index < length) {
          var path = paths[index], value = baseGet(object, path);
          if (predicate(value, path)) {
            baseSet(result, castPath(path, object), value);
          }
        }
        return result;
      }
      module.exports = basePickBy;
    }
  });

  // node_modules/lodash/_basePick.js
  var require_basePick = __commonJS({
    "node_modules/lodash/_basePick.js"(exports, module) {
      var basePickBy = require_basePickBy();
      var hasIn = require_hasIn();
      function basePick(object, paths) {
        return basePickBy(object, paths, function(value, path) {
          return hasIn(object, path);
        });
      }
      module.exports = basePick;
    }
  });

  // node_modules/lodash/_flatRest.js
  var require_flatRest = __commonJS({
    "node_modules/lodash/_flatRest.js"(exports, module) {
      var flatten = require_flatten();
      var overRest = require_overRest();
      var setToString = require_setToString();
      function flatRest(func) {
        return setToString(overRest(func, void 0, flatten), func + "");
      }
      module.exports = flatRest;
    }
  });

  // node_modules/lodash/pick.js
  var require_pick = __commonJS({
    "node_modules/lodash/pick.js"(exports, module) {
      var basePick = require_basePick();
      var flatRest = require_flatRest();
      var pick = flatRest(function(object, paths) {
        return object == null ? {} : basePick(object, paths);
      });
      module.exports = pick;
    }
  });

  // node_modules/lodash/_baseRange.js
  var require_baseRange = __commonJS({
    "node_modules/lodash/_baseRange.js"(exports, module) {
      var nativeCeil = Math.ceil;
      var nativeMax = Math.max;
      function baseRange(start, end, step, fromRight) {
        var index = -1, length = nativeMax(nativeCeil((end - start) / (step || 1)), 0), result = Array(length);
        while (length--) {
          result[fromRight ? length : ++index] = start;
          start += step;
        }
        return result;
      }
      module.exports = baseRange;
    }
  });

  // node_modules/lodash/_createRange.js
  var require_createRange = __commonJS({
    "node_modules/lodash/_createRange.js"(exports, module) {
      var baseRange = require_baseRange();
      var isIterateeCall = require_isIterateeCall();
      var toFinite = require_toFinite();
      function createRange(fromRight) {
        return function(start, end, step) {
          if (step && typeof step != "number" && isIterateeCall(start, end, step)) {
            end = step = void 0;
          }
          start = toFinite(start);
          if (end === void 0) {
            end = start;
            start = 0;
          } else {
            end = toFinite(end);
          }
          step = step === void 0 ? start < end ? 1 : -1 : toFinite(step);
          return baseRange(start, end, step, fromRight);
        };
      }
      module.exports = createRange;
    }
  });

  // node_modules/lodash/range.js
  var require_range = __commonJS({
    "node_modules/lodash/range.js"(exports, module) {
      var createRange = require_createRange();
      var range = createRange();
      module.exports = range;
    }
  });

  // node_modules/lodash/_baseSortBy.js
  var require_baseSortBy = __commonJS({
    "node_modules/lodash/_baseSortBy.js"(exports, module) {
      function baseSortBy(array, comparer) {
        var length = array.length;
        array.sort(comparer);
        while (length--) {
          array[length] = array[length].value;
        }
        return array;
      }
      module.exports = baseSortBy;
    }
  });

  // node_modules/lodash/_compareAscending.js
  var require_compareAscending = __commonJS({
    "node_modules/lodash/_compareAscending.js"(exports, module) {
      var isSymbol = require_isSymbol();
      function compareAscending(value, other) {
        if (value !== other) {
          var valIsDefined = value !== void 0, valIsNull = value === null, valIsReflexive = value === value, valIsSymbol = isSymbol(value);
          var othIsDefined = other !== void 0, othIsNull = other === null, othIsReflexive = other === other, othIsSymbol = isSymbol(other);
          if (!othIsNull && !othIsSymbol && !valIsSymbol && value > other || valIsSymbol && othIsDefined && othIsReflexive && !othIsNull && !othIsSymbol || valIsNull && othIsDefined && othIsReflexive || !valIsDefined && othIsReflexive || !valIsReflexive) {
            return 1;
          }
          if (!valIsNull && !valIsSymbol && !othIsSymbol && value < other || othIsSymbol && valIsDefined && valIsReflexive && !valIsNull && !valIsSymbol || othIsNull && valIsDefined && valIsReflexive || !othIsDefined && valIsReflexive || !othIsReflexive) {
            return -1;
          }
        }
        return 0;
      }
      module.exports = compareAscending;
    }
  });

  // node_modules/lodash/_compareMultiple.js
  var require_compareMultiple = __commonJS({
    "node_modules/lodash/_compareMultiple.js"(exports, module) {
      var compareAscending = require_compareAscending();
      function compareMultiple(object, other, orders) {
        var index = -1, objCriteria = object.criteria, othCriteria = other.criteria, length = objCriteria.length, ordersLength = orders.length;
        while (++index < length) {
          var result = compareAscending(objCriteria[index], othCriteria[index]);
          if (result) {
            if (index >= ordersLength) {
              return result;
            }
            var order = orders[index];
            return result * (order == "desc" ? -1 : 1);
          }
        }
        return object.index - other.index;
      }
      module.exports = compareMultiple;
    }
  });

  // node_modules/lodash/_baseOrderBy.js
  var require_baseOrderBy = __commonJS({
    "node_modules/lodash/_baseOrderBy.js"(exports, module) {
      var arrayMap = require_arrayMap();
      var baseIteratee = require_baseIteratee();
      var baseMap = require_baseMap();
      var baseSortBy = require_baseSortBy();
      var baseUnary = require_baseUnary();
      var compareMultiple = require_compareMultiple();
      var identity = require_identity();
      function baseOrderBy(collection, iteratees, orders) {
        var index = -1;
        iteratees = arrayMap(iteratees.length ? iteratees : [identity], baseUnary(baseIteratee));
        var result = baseMap(collection, function(value, key, collection2) {
          var criteria = arrayMap(iteratees, function(iteratee) {
            return iteratee(value);
          });
          return { "criteria": criteria, "index": ++index, "value": value };
        });
        return baseSortBy(result, function(object, other) {
          return compareMultiple(object, other, orders);
        });
      }
      module.exports = baseOrderBy;
    }
  });

  // node_modules/lodash/sortBy.js
  var require_sortBy = __commonJS({
    "node_modules/lodash/sortBy.js"(exports, module) {
      var baseFlatten = require_baseFlatten();
      var baseOrderBy = require_baseOrderBy();
      var baseRest = require_baseRest();
      var isIterateeCall = require_isIterateeCall();
      var sortBy = baseRest(function(collection, iteratees) {
        if (collection == null) {
          return [];
        }
        var length = iteratees.length;
        if (length > 1 && isIterateeCall(collection, iteratees[0], iteratees[1])) {
          iteratees = [];
        } else if (length > 2 && isIterateeCall(iteratees[0], iteratees[1], iteratees[2])) {
          iteratees = [iteratees[0]];
        }
        return baseOrderBy(collection, baseFlatten(iteratees, 1), []);
      });
      module.exports = sortBy;
    }
  });

  // node_modules/lodash/uniqueId.js
  var require_uniqueId = __commonJS({
    "node_modules/lodash/uniqueId.js"(exports, module) {
      var toString = require_toString();
      var idCounter = 0;
      function uniqueId(prefix) {
        var id = ++idCounter;
        return toString(prefix) + id;
      }
      module.exports = uniqueId;
    }
  });

  // node_modules/lodash/_baseZipObject.js
  var require_baseZipObject = __commonJS({
    "node_modules/lodash/_baseZipObject.js"(exports, module) {
      function baseZipObject(props, values, assignFunc) {
        var index = -1, length = props.length, valsLength = values.length, result = {};
        while (++index < length) {
          var value = index < valsLength ? values[index] : void 0;
          assignFunc(result, props[index], value);
        }
        return result;
      }
      module.exports = baseZipObject;
    }
  });

  // node_modules/lodash/zipObject.js
  var require_zipObject = __commonJS({
    "node_modules/lodash/zipObject.js"(exports, module) {
      var assignValue = require_assignValue();
      var baseZipObject = require_baseZipObject();
      function zipObject(props, values) {
        return baseZipObject(props || [], values || [], assignValue);
      }
      module.exports = zipObject;
    }
  });

  // node_modules/dagre/lib/lodash.js
  var require_lodash2 = __commonJS({
    "node_modules/dagre/lib/lodash.js"(exports, module) {
      var lodash;
      if (typeof __require === "function") {
        try {
          lodash = {
            cloneDeep: require_cloneDeep(),
            constant: require_constant(),
            defaults: require_defaults(),
            each: require_each(),
            filter: require_filter(),
            find: require_find(),
            flatten: require_flatten(),
            forEach: require_forEach(),
            forIn: require_forIn(),
            has: require_has(),
            isUndefined: require_isUndefined(),
            last: require_last(),
            map: require_map(),
            mapValues: require_mapValues(),
            max: require_max(),
            merge: require_merge(),
            min: require_min(),
            minBy: require_minBy(),
            now: require_now(),
            pick: require_pick(),
            range: require_range(),
            reduce: require_reduce(),
            sortBy: require_sortBy(),
            uniqueId: require_uniqueId(),
            values: require_values(),
            zipObject: require_zipObject()
          };
        } catch (e) {
        }
      }
      if (!lodash) {
        lodash = window._;
      }
      module.exports = lodash;
    }
  });

  // node_modules/dagre/lib/data/list.js
  var require_list = __commonJS({
    "node_modules/dagre/lib/data/list.js"(exports, module) {
      module.exports = List;
      function List() {
        var sentinel = {};
        sentinel._next = sentinel._prev = sentinel;
        this._sentinel = sentinel;
      }
      List.prototype.dequeue = function() {
        var sentinel = this._sentinel;
        var entry = sentinel._prev;
        if (entry !== sentinel) {
          unlink(entry);
          return entry;
        }
      };
      List.prototype.enqueue = function(entry) {
        var sentinel = this._sentinel;
        if (entry._prev && entry._next) {
          unlink(entry);
        }
        entry._next = sentinel._next;
        sentinel._next._prev = entry;
        sentinel._next = entry;
        entry._prev = sentinel;
      };
      List.prototype.toString = function() {
        var strs = [];
        var sentinel = this._sentinel;
        var curr = sentinel._prev;
        while (curr !== sentinel) {
          strs.push(JSON.stringify(curr, filterOutLinks));
          curr = curr._prev;
        }
        return "[" + strs.join(", ") + "]";
      };
      function unlink(entry) {
        entry._prev._next = entry._next;
        entry._next._prev = entry._prev;
        delete entry._next;
        delete entry._prev;
      }
      function filterOutLinks(k, v) {
        if (k !== "_next" && k !== "_prev") {
          return v;
        }
      }
    }
  });

  // node_modules/dagre/lib/greedy-fas.js
  var require_greedy_fas = __commonJS({
    "node_modules/dagre/lib/greedy-fas.js"(exports, module) {
      var _ = require_lodash2();
      var Graph = require_graphlib2().Graph;
      var List = require_list();
      module.exports = greedyFAS;
      var DEFAULT_WEIGHT_FN = _.constant(1);
      function greedyFAS(g, weightFn) {
        if (g.nodeCount() <= 1) {
          return [];
        }
        var state = buildState(g, weightFn || DEFAULT_WEIGHT_FN);
        var results = doGreedyFAS(state.graph, state.buckets, state.zeroIdx);
        return _.flatten(_.map(results, function(e) {
          return g.outEdges(e.v, e.w);
        }), true);
      }
      function doGreedyFAS(g, buckets, zeroIdx) {
        var results = [];
        var sources = buckets[buckets.length - 1];
        var sinks = buckets[0];
        var entry;
        while (g.nodeCount()) {
          while (entry = sinks.dequeue()) {
            removeNode(g, buckets, zeroIdx, entry);
          }
          while (entry = sources.dequeue()) {
            removeNode(g, buckets, zeroIdx, entry);
          }
          if (g.nodeCount()) {
            for (var i = buckets.length - 2; i > 0; --i) {
              entry = buckets[i].dequeue();
              if (entry) {
                results = results.concat(removeNode(g, buckets, zeroIdx, entry, true));
                break;
              }
            }
          }
        }
        return results;
      }
      function removeNode(g, buckets, zeroIdx, entry, collectPredecessors) {
        var results = collectPredecessors ? [] : void 0;
        _.forEach(g.inEdges(entry.v), function(edge) {
          var weight = g.edge(edge);
          var uEntry = g.node(edge.v);
          if (collectPredecessors) {
            results.push({ v: edge.v, w: edge.w });
          }
          uEntry.out -= weight;
          assignBucket(buckets, zeroIdx, uEntry);
        });
        _.forEach(g.outEdges(entry.v), function(edge) {
          var weight = g.edge(edge);
          var w = edge.w;
          var wEntry = g.node(w);
          wEntry["in"] -= weight;
          assignBucket(buckets, zeroIdx, wEntry);
        });
        g.removeNode(entry.v);
        return results;
      }
      function buildState(g, weightFn) {
        var fasGraph = new Graph();
        var maxIn = 0;
        var maxOut = 0;
        _.forEach(g.nodes(), function(v) {
          fasGraph.setNode(v, { v, "in": 0, out: 0 });
        });
        _.forEach(g.edges(), function(e) {
          var prevWeight = fasGraph.edge(e.v, e.w) || 0;
          var weight = weightFn(e);
          var edgeWeight = prevWeight + weight;
          fasGraph.setEdge(e.v, e.w, edgeWeight);
          maxOut = Math.max(maxOut, fasGraph.node(e.v).out += weight);
          maxIn = Math.max(maxIn, fasGraph.node(e.w)["in"] += weight);
        });
        var buckets = _.range(maxOut + maxIn + 3).map(function() {
          return new List();
        });
        var zeroIdx = maxIn + 1;
        _.forEach(fasGraph.nodes(), function(v) {
          assignBucket(buckets, zeroIdx, fasGraph.node(v));
        });
        return { graph: fasGraph, buckets, zeroIdx };
      }
      function assignBucket(buckets, zeroIdx, entry) {
        if (!entry.out) {
          buckets[0].enqueue(entry);
        } else if (!entry["in"]) {
          buckets[buckets.length - 1].enqueue(entry);
        } else {
          buckets[entry.out - entry["in"] + zeroIdx].enqueue(entry);
        }
      }
    }
  });

  // node_modules/dagre/lib/acyclic.js
  var require_acyclic = __commonJS({
    "node_modules/dagre/lib/acyclic.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var greedyFAS = require_greedy_fas();
      module.exports = {
        run,
        undo
      };
      function run(g) {
        var fas = g.graph().acyclicer === "greedy" ? greedyFAS(g, weightFn(g)) : dfsFAS(g);
        _.forEach(fas, function(e) {
          var label = g.edge(e);
          g.removeEdge(e);
          label.forwardName = e.name;
          label.reversed = true;
          g.setEdge(e.w, e.v, label, _.uniqueId("rev"));
        });
        function weightFn(g2) {
          return function(e) {
            return g2.edge(e).weight;
          };
        }
      }
      function dfsFAS(g) {
        var fas = [];
        var stack = {};
        var visited = {};
        function dfs(v) {
          if (_.has(visited, v)) {
            return;
          }
          visited[v] = true;
          stack[v] = true;
          _.forEach(g.outEdges(v), function(e) {
            if (_.has(stack, e.w)) {
              fas.push(e);
            } else {
              dfs(e.w);
            }
          });
          delete stack[v];
        }
        _.forEach(g.nodes(), dfs);
        return fas;
      }
      function undo(g) {
        _.forEach(g.edges(), function(e) {
          var label = g.edge(e);
          if (label.reversed) {
            g.removeEdge(e);
            var forwardName = label.forwardName;
            delete label.reversed;
            delete label.forwardName;
            g.setEdge(e.w, e.v, label, forwardName);
          }
        });
      }
    }
  });

  // node_modules/dagre/lib/util.js
  var require_util = __commonJS({
    "node_modules/dagre/lib/util.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var Graph = require_graphlib2().Graph;
      module.exports = {
        addDummyNode,
        simplify,
        asNonCompoundGraph,
        successorWeights,
        predecessorWeights,
        intersectRect,
        buildLayerMatrix,
        normalizeRanks,
        removeEmptyRanks,
        addBorderNode,
        maxRank,
        partition,
        time,
        notime
      };
      function addDummyNode(g, type, attrs, name) {
        var v;
        do {
          v = _.uniqueId(name);
        } while (g.hasNode(v));
        attrs.dummy = type;
        g.setNode(v, attrs);
        return v;
      }
      function simplify(g) {
        var simplified = new Graph().setGraph(g.graph());
        _.forEach(g.nodes(), function(v) {
          simplified.setNode(v, g.node(v));
        });
        _.forEach(g.edges(), function(e) {
          var simpleLabel = simplified.edge(e.v, e.w) || { weight: 0, minlen: 1 };
          var label = g.edge(e);
          simplified.setEdge(e.v, e.w, {
            weight: simpleLabel.weight + label.weight,
            minlen: Math.max(simpleLabel.minlen, label.minlen)
          });
        });
        return simplified;
      }
      function asNonCompoundGraph(g) {
        var simplified = new Graph({ multigraph: g.isMultigraph() }).setGraph(g.graph());
        _.forEach(g.nodes(), function(v) {
          if (!g.children(v).length) {
            simplified.setNode(v, g.node(v));
          }
        });
        _.forEach(g.edges(), function(e) {
          simplified.setEdge(e, g.edge(e));
        });
        return simplified;
      }
      function successorWeights(g) {
        var weightMap = _.map(g.nodes(), function(v) {
          var sucs = {};
          _.forEach(g.outEdges(v), function(e) {
            sucs[e.w] = (sucs[e.w] || 0) + g.edge(e).weight;
          });
          return sucs;
        });
        return _.zipObject(g.nodes(), weightMap);
      }
      function predecessorWeights(g) {
        var weightMap = _.map(g.nodes(), function(v) {
          var preds = {};
          _.forEach(g.inEdges(v), function(e) {
            preds[e.v] = (preds[e.v] || 0) + g.edge(e).weight;
          });
          return preds;
        });
        return _.zipObject(g.nodes(), weightMap);
      }
      function intersectRect(rect, point) {
        var x = rect.x;
        var y = rect.y;
        var dx = point.x - x;
        var dy = point.y - y;
        var w = rect.width / 2;
        var h = rect.height / 2;
        if (!dx && !dy) {
          throw new Error("Not possible to find intersection inside of the rectangle");
        }
        var sx, sy;
        if (Math.abs(dy) * w > Math.abs(dx) * h) {
          if (dy < 0) {
            h = -h;
          }
          sx = h * dx / dy;
          sy = h;
        } else {
          if (dx < 0) {
            w = -w;
          }
          sx = w;
          sy = w * dy / dx;
        }
        return { x: x + sx, y: y + sy };
      }
      function buildLayerMatrix(g) {
        var layering = _.map(_.range(maxRank(g) + 1), function() {
          return [];
        });
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          var rank = node.rank;
          if (!_.isUndefined(rank)) {
            layering[rank][node.order] = v;
          }
        });
        return layering;
      }
      function normalizeRanks(g) {
        var min = _.min(_.map(g.nodes(), function(v) {
          return g.node(v).rank;
        }));
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          if (_.has(node, "rank")) {
            node.rank -= min;
          }
        });
      }
      function removeEmptyRanks(g) {
        var offset = _.min(_.map(g.nodes(), function(v) {
          return g.node(v).rank;
        }));
        var layers = [];
        _.forEach(g.nodes(), function(v) {
          var rank = g.node(v).rank - offset;
          if (!layers[rank]) {
            layers[rank] = [];
          }
          layers[rank].push(v);
        });
        var delta = 0;
        var nodeRankFactor = g.graph().nodeRankFactor;
        _.forEach(layers, function(vs, i) {
          if (_.isUndefined(vs) && i % nodeRankFactor !== 0) {
            --delta;
          } else if (delta) {
            _.forEach(vs, function(v) {
              g.node(v).rank += delta;
            });
          }
        });
      }
      function addBorderNode(g, prefix, rank, order) {
        var node = {
          width: 0,
          height: 0
        };
        if (arguments.length >= 4) {
          node.rank = rank;
          node.order = order;
        }
        return addDummyNode(g, "border", node, prefix);
      }
      function maxRank(g) {
        return _.max(_.map(g.nodes(), function(v) {
          var rank = g.node(v).rank;
          if (!_.isUndefined(rank)) {
            return rank;
          }
        }));
      }
      function partition(collection, fn) {
        var result = { lhs: [], rhs: [] };
        _.forEach(collection, function(value) {
          if (fn(value)) {
            result.lhs.push(value);
          } else {
            result.rhs.push(value);
          }
        });
        return result;
      }
      function time(name, fn) {
        var start = _.now();
        try {
          return fn();
        } finally {
          console.log(name + " time: " + (_.now() - start) + "ms");
        }
      }
      function notime(name, fn) {
        return fn();
      }
    }
  });

  // node_modules/dagre/lib/normalize.js
  var require_normalize = __commonJS({
    "node_modules/dagre/lib/normalize.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var util = require_util();
      module.exports = {
        run,
        undo
      };
      function run(g) {
        g.graph().dummyChains = [];
        _.forEach(g.edges(), function(edge) {
          normalizeEdge(g, edge);
        });
      }
      function normalizeEdge(g, e) {
        var v = e.v;
        var vRank = g.node(v).rank;
        var w = e.w;
        var wRank = g.node(w).rank;
        var name = e.name;
        var edgeLabel = g.edge(e);
        var labelRank = edgeLabel.labelRank;
        if (wRank === vRank + 1) return;
        g.removeEdge(e);
        var dummy, attrs, i;
        for (i = 0, ++vRank; vRank < wRank; ++i, ++vRank) {
          edgeLabel.points = [];
          attrs = {
            width: 0,
            height: 0,
            edgeLabel,
            edgeObj: e,
            rank: vRank
          };
          dummy = util.addDummyNode(g, "edge", attrs, "_d");
          if (vRank === labelRank) {
            attrs.width = edgeLabel.width;
            attrs.height = edgeLabel.height;
            attrs.dummy = "edge-label";
            attrs.labelpos = edgeLabel.labelpos;
          }
          g.setEdge(v, dummy, { weight: edgeLabel.weight }, name);
          if (i === 0) {
            g.graph().dummyChains.push(dummy);
          }
          v = dummy;
        }
        g.setEdge(v, w, { weight: edgeLabel.weight }, name);
      }
      function undo(g) {
        _.forEach(g.graph().dummyChains, function(v) {
          var node = g.node(v);
          var origLabel = node.edgeLabel;
          var w;
          g.setEdge(node.edgeObj, origLabel);
          while (node.dummy) {
            w = g.successors(v)[0];
            g.removeNode(v);
            origLabel.points.push({ x: node.x, y: node.y });
            if (node.dummy === "edge-label") {
              origLabel.x = node.x;
              origLabel.y = node.y;
              origLabel.width = node.width;
              origLabel.height = node.height;
            }
            v = w;
            node = g.node(v);
          }
        });
      }
    }
  });

  // node_modules/dagre/lib/rank/util.js
  var require_util2 = __commonJS({
    "node_modules/dagre/lib/rank/util.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      module.exports = {
        longestPath,
        slack
      };
      function longestPath(g) {
        var visited = {};
        function dfs(v) {
          var label = g.node(v);
          if (_.has(visited, v)) {
            return label.rank;
          }
          visited[v] = true;
          var rank = _.min(_.map(g.outEdges(v), function(e) {
            return dfs(e.w) - g.edge(e).minlen;
          }));
          if (rank === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
          rank === void 0 || // return value of _.map([]) for Lodash 4
          rank === null) {
            rank = 0;
          }
          return label.rank = rank;
        }
        _.forEach(g.sources(), dfs);
      }
      function slack(g, e) {
        return g.node(e.w).rank - g.node(e.v).rank - g.edge(e).minlen;
      }
    }
  });

  // node_modules/dagre/lib/rank/feasible-tree.js
  var require_feasible_tree = __commonJS({
    "node_modules/dagre/lib/rank/feasible-tree.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var Graph = require_graphlib2().Graph;
      var slack = require_util2().slack;
      module.exports = feasibleTree;
      function feasibleTree(g) {
        var t = new Graph({ directed: false });
        var start = g.nodes()[0];
        var size = g.nodeCount();
        t.setNode(start, {});
        var edge, delta;
        while (tightTree(t, g) < size) {
          edge = findMinSlackEdge(t, g);
          delta = t.hasNode(edge.v) ? slack(g, edge) : -slack(g, edge);
          shiftRanks(t, g, delta);
        }
        return t;
      }
      function tightTree(t, g) {
        function dfs(v) {
          _.forEach(g.nodeEdges(v), function(e) {
            var edgeV = e.v, w = v === edgeV ? e.w : edgeV;
            if (!t.hasNode(w) && !slack(g, e)) {
              t.setNode(w, {});
              t.setEdge(v, w, {});
              dfs(w);
            }
          });
        }
        _.forEach(t.nodes(), dfs);
        return t.nodeCount();
      }
      function findMinSlackEdge(t, g) {
        return _.minBy(g.edges(), function(e) {
          if (t.hasNode(e.v) !== t.hasNode(e.w)) {
            return slack(g, e);
          }
        });
      }
      function shiftRanks(t, g, delta) {
        _.forEach(t.nodes(), function(v) {
          g.node(v).rank += delta;
        });
      }
    }
  });

  // node_modules/dagre/lib/rank/network-simplex.js
  var require_network_simplex = __commonJS({
    "node_modules/dagre/lib/rank/network-simplex.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var feasibleTree = require_feasible_tree();
      var slack = require_util2().slack;
      var initRank = require_util2().longestPath;
      var preorder = require_graphlib2().alg.preorder;
      var postorder = require_graphlib2().alg.postorder;
      var simplify = require_util().simplify;
      module.exports = networkSimplex;
      networkSimplex.initLowLimValues = initLowLimValues;
      networkSimplex.initCutValues = initCutValues;
      networkSimplex.calcCutValue = calcCutValue;
      networkSimplex.leaveEdge = leaveEdge;
      networkSimplex.enterEdge = enterEdge;
      networkSimplex.exchangeEdges = exchangeEdges;
      function networkSimplex(g) {
        g = simplify(g);
        initRank(g);
        var t = feasibleTree(g);
        initLowLimValues(t);
        initCutValues(t, g);
        var e, f;
        while (e = leaveEdge(t)) {
          f = enterEdge(t, g, e);
          exchangeEdges(t, g, e, f);
        }
      }
      function initCutValues(t, g) {
        var vs = postorder(t, t.nodes());
        vs = vs.slice(0, vs.length - 1);
        _.forEach(vs, function(v) {
          assignCutValue(t, g, v);
        });
      }
      function assignCutValue(t, g, child) {
        var childLab = t.node(child);
        var parent = childLab.parent;
        t.edge(child, parent).cutvalue = calcCutValue(t, g, child);
      }
      function calcCutValue(t, g, child) {
        var childLab = t.node(child);
        var parent = childLab.parent;
        var childIsTail = true;
        var graphEdge = g.edge(child, parent);
        var cutValue = 0;
        if (!graphEdge) {
          childIsTail = false;
          graphEdge = g.edge(parent, child);
        }
        cutValue = graphEdge.weight;
        _.forEach(g.nodeEdges(child), function(e) {
          var isOutEdge = e.v === child, other = isOutEdge ? e.w : e.v;
          if (other !== parent) {
            var pointsToHead = isOutEdge === childIsTail, otherWeight = g.edge(e).weight;
            cutValue += pointsToHead ? otherWeight : -otherWeight;
            if (isTreeEdge(t, child, other)) {
              var otherCutValue = t.edge(child, other).cutvalue;
              cutValue += pointsToHead ? -otherCutValue : otherCutValue;
            }
          }
        });
        return cutValue;
      }
      function initLowLimValues(tree, root) {
        if (arguments.length < 2) {
          root = tree.nodes()[0];
        }
        dfsAssignLowLim(tree, {}, 1, root);
      }
      function dfsAssignLowLim(tree, visited, nextLim, v, parent) {
        var low = nextLim;
        var label = tree.node(v);
        visited[v] = true;
        _.forEach(tree.neighbors(v), function(w) {
          if (!_.has(visited, w)) {
            nextLim = dfsAssignLowLim(tree, visited, nextLim, w, v);
          }
        });
        label.low = low;
        label.lim = nextLim++;
        if (parent) {
          label.parent = parent;
        } else {
          delete label.parent;
        }
        return nextLim;
      }
      function leaveEdge(tree) {
        return _.find(tree.edges(), function(e) {
          return tree.edge(e).cutvalue < 0;
        });
      }
      function enterEdge(t, g, edge) {
        var v = edge.v;
        var w = edge.w;
        if (!g.hasEdge(v, w)) {
          v = edge.w;
          w = edge.v;
        }
        var vLabel = t.node(v);
        var wLabel = t.node(w);
        var tailLabel = vLabel;
        var flip = false;
        if (vLabel.lim > wLabel.lim) {
          tailLabel = wLabel;
          flip = true;
        }
        var candidates = _.filter(g.edges(), function(edge2) {
          return flip === isDescendant(t, t.node(edge2.v), tailLabel) && flip !== isDescendant(t, t.node(edge2.w), tailLabel);
        });
        return _.minBy(candidates, function(edge2) {
          return slack(g, edge2);
        });
      }
      function exchangeEdges(t, g, e, f) {
        var v = e.v;
        var w = e.w;
        t.removeEdge(v, w);
        t.setEdge(f.v, f.w, {});
        initLowLimValues(t);
        initCutValues(t, g);
        updateRanks(t, g);
      }
      function updateRanks(t, g) {
        var root = _.find(t.nodes(), function(v) {
          return !g.node(v).parent;
        });
        var vs = preorder(t, root);
        vs = vs.slice(1);
        _.forEach(vs, function(v) {
          var parent = t.node(v).parent, edge = g.edge(v, parent), flipped = false;
          if (!edge) {
            edge = g.edge(parent, v);
            flipped = true;
          }
          g.node(v).rank = g.node(parent).rank + (flipped ? edge.minlen : -edge.minlen);
        });
      }
      function isTreeEdge(tree, u, v) {
        return tree.hasEdge(u, v);
      }
      function isDescendant(tree, vLabel, rootLabel) {
        return rootLabel.low <= vLabel.lim && vLabel.lim <= rootLabel.lim;
      }
    }
  });

  // node_modules/dagre/lib/rank/index.js
  var require_rank = __commonJS({
    "node_modules/dagre/lib/rank/index.js"(exports, module) {
      "use strict";
      var rankUtil = require_util2();
      var longestPath = rankUtil.longestPath;
      var feasibleTree = require_feasible_tree();
      var networkSimplex = require_network_simplex();
      module.exports = rank;
      function rank(g) {
        switch (g.graph().ranker) {
          case "network-simplex":
            networkSimplexRanker(g);
            break;
          case "tight-tree":
            tightTreeRanker(g);
            break;
          case "longest-path":
            longestPathRanker(g);
            break;
          default:
            networkSimplexRanker(g);
        }
      }
      var longestPathRanker = longestPath;
      function tightTreeRanker(g) {
        longestPath(g);
        feasibleTree(g);
      }
      function networkSimplexRanker(g) {
        networkSimplex(g);
      }
    }
  });

  // node_modules/dagre/lib/parent-dummy-chains.js
  var require_parent_dummy_chains = __commonJS({
    "node_modules/dagre/lib/parent-dummy-chains.js"(exports, module) {
      var _ = require_lodash2();
      module.exports = parentDummyChains;
      function parentDummyChains(g) {
        var postorderNums = postorder(g);
        _.forEach(g.graph().dummyChains, function(v) {
          var node = g.node(v);
          var edgeObj = node.edgeObj;
          var pathData = findPath(g, postorderNums, edgeObj.v, edgeObj.w);
          var path = pathData.path;
          var lca = pathData.lca;
          var pathIdx = 0;
          var pathV = path[pathIdx];
          var ascending = true;
          while (v !== edgeObj.w) {
            node = g.node(v);
            if (ascending) {
              while ((pathV = path[pathIdx]) !== lca && g.node(pathV).maxRank < node.rank) {
                pathIdx++;
              }
              if (pathV === lca) {
                ascending = false;
              }
            }
            if (!ascending) {
              while (pathIdx < path.length - 1 && g.node(pathV = path[pathIdx + 1]).minRank <= node.rank) {
                pathIdx++;
              }
              pathV = path[pathIdx];
            }
            g.setParent(v, pathV);
            v = g.successors(v)[0];
          }
        });
      }
      function findPath(g, postorderNums, v, w) {
        var vPath = [];
        var wPath = [];
        var low = Math.min(postorderNums[v].low, postorderNums[w].low);
        var lim = Math.max(postorderNums[v].lim, postorderNums[w].lim);
        var parent;
        var lca;
        parent = v;
        do {
          parent = g.parent(parent);
          vPath.push(parent);
        } while (parent && (postorderNums[parent].low > low || lim > postorderNums[parent].lim));
        lca = parent;
        parent = w;
        while ((parent = g.parent(parent)) !== lca) {
          wPath.push(parent);
        }
        return { path: vPath.concat(wPath.reverse()), lca };
      }
      function postorder(g) {
        var result = {};
        var lim = 0;
        function dfs(v) {
          var low = lim;
          _.forEach(g.children(v), dfs);
          result[v] = { low, lim: lim++ };
        }
        _.forEach(g.children(), dfs);
        return result;
      }
    }
  });

  // node_modules/dagre/lib/nesting-graph.js
  var require_nesting_graph = __commonJS({
    "node_modules/dagre/lib/nesting-graph.js"(exports, module) {
      var _ = require_lodash2();
      var util = require_util();
      module.exports = {
        run,
        cleanup
      };
      function run(g) {
        var root = util.addDummyNode(g, "root", {}, "_root");
        var depths = treeDepths(g);
        var height = _.max(_.values(depths)) - 1;
        var nodeSep = 2 * height + 1;
        g.graph().nestingRoot = root;
        _.forEach(g.edges(), function(e) {
          g.edge(e).minlen *= nodeSep;
        });
        var weight = sumWeights(g) + 1;
        _.forEach(g.children(), function(child) {
          dfs(g, root, nodeSep, weight, height, depths, child);
        });
        g.graph().nodeRankFactor = nodeSep;
      }
      function dfs(g, root, nodeSep, weight, height, depths, v) {
        var children = g.children(v);
        if (!children.length) {
          if (v !== root) {
            g.setEdge(root, v, { weight: 0, minlen: nodeSep });
          }
          return;
        }
        var top = util.addBorderNode(g, "_bt");
        var bottom = util.addBorderNode(g, "_bb");
        var label = g.node(v);
        g.setParent(top, v);
        label.borderTop = top;
        g.setParent(bottom, v);
        label.borderBottom = bottom;
        _.forEach(children, function(child) {
          dfs(g, root, nodeSep, weight, height, depths, child);
          var childNode = g.node(child);
          var childTop = childNode.borderTop ? childNode.borderTop : child;
          var childBottom = childNode.borderBottom ? childNode.borderBottom : child;
          var thisWeight = childNode.borderTop ? weight : 2 * weight;
          var minlen = childTop !== childBottom ? 1 : height - depths[v] + 1;
          g.setEdge(top, childTop, {
            weight: thisWeight,
            minlen,
            nestingEdge: true
          });
          g.setEdge(childBottom, bottom, {
            weight: thisWeight,
            minlen,
            nestingEdge: true
          });
        });
        if (!g.parent(v)) {
          g.setEdge(root, top, { weight: 0, minlen: height + depths[v] });
        }
      }
      function treeDepths(g) {
        var depths = {};
        function dfs2(v, depth) {
          var children = g.children(v);
          if (children && children.length) {
            _.forEach(children, function(child) {
              dfs2(child, depth + 1);
            });
          }
          depths[v] = depth;
        }
        _.forEach(g.children(), function(v) {
          dfs2(v, 1);
        });
        return depths;
      }
      function sumWeights(g) {
        return _.reduce(g.edges(), function(acc, e) {
          return acc + g.edge(e).weight;
        }, 0);
      }
      function cleanup(g) {
        var graphLabel = g.graph();
        g.removeNode(graphLabel.nestingRoot);
        delete graphLabel.nestingRoot;
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          if (edge.nestingEdge) {
            g.removeEdge(e);
          }
        });
      }
    }
  });

  // node_modules/dagre/lib/add-border-segments.js
  var require_add_border_segments = __commonJS({
    "node_modules/dagre/lib/add-border-segments.js"(exports, module) {
      var _ = require_lodash2();
      var util = require_util();
      module.exports = addBorderSegments;
      function addBorderSegments(g) {
        function dfs(v) {
          var children = g.children(v);
          var node = g.node(v);
          if (children.length) {
            _.forEach(children, dfs);
          }
          if (_.has(node, "minRank")) {
            node.borderLeft = [];
            node.borderRight = [];
            for (var rank = node.minRank, maxRank = node.maxRank + 1; rank < maxRank; ++rank) {
              addBorderNode(g, "borderLeft", "_bl", v, node, rank);
              addBorderNode(g, "borderRight", "_br", v, node, rank);
            }
          }
        }
        _.forEach(g.children(), dfs);
      }
      function addBorderNode(g, prop, prefix, sg, sgNode, rank) {
        var label = { width: 0, height: 0, rank, borderType: prop };
        var prev = sgNode[prop][rank - 1];
        var curr = util.addDummyNode(g, "border", label, prefix);
        sgNode[prop][rank] = curr;
        g.setParent(curr, sg);
        if (prev) {
          g.setEdge(prev, curr, { weight: 1 });
        }
      }
    }
  });

  // node_modules/dagre/lib/coordinate-system.js
  var require_coordinate_system = __commonJS({
    "node_modules/dagre/lib/coordinate-system.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      module.exports = {
        adjust,
        undo
      };
      function adjust(g) {
        var rankDir = g.graph().rankdir.toLowerCase();
        if (rankDir === "lr" || rankDir === "rl") {
          swapWidthHeight(g);
        }
      }
      function undo(g) {
        var rankDir = g.graph().rankdir.toLowerCase();
        if (rankDir === "bt" || rankDir === "rl") {
          reverseY(g);
        }
        if (rankDir === "lr" || rankDir === "rl") {
          swapXY(g);
          swapWidthHeight(g);
        }
      }
      function swapWidthHeight(g) {
        _.forEach(g.nodes(), function(v) {
          swapWidthHeightOne(g.node(v));
        });
        _.forEach(g.edges(), function(e) {
          swapWidthHeightOne(g.edge(e));
        });
      }
      function swapWidthHeightOne(attrs) {
        var w = attrs.width;
        attrs.width = attrs.height;
        attrs.height = w;
      }
      function reverseY(g) {
        _.forEach(g.nodes(), function(v) {
          reverseYOne(g.node(v));
        });
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          _.forEach(edge.points, reverseYOne);
          if (_.has(edge, "y")) {
            reverseYOne(edge);
          }
        });
      }
      function reverseYOne(attrs) {
        attrs.y = -attrs.y;
      }
      function swapXY(g) {
        _.forEach(g.nodes(), function(v) {
          swapXYOne(g.node(v));
        });
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          _.forEach(edge.points, swapXYOne);
          if (_.has(edge, "x")) {
            swapXYOne(edge);
          }
        });
      }
      function swapXYOne(attrs) {
        var x = attrs.x;
        attrs.x = attrs.y;
        attrs.y = x;
      }
    }
  });

  // node_modules/dagre/lib/order/init-order.js
  var require_init_order = __commonJS({
    "node_modules/dagre/lib/order/init-order.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      module.exports = initOrder;
      function initOrder(g) {
        var visited = {};
        var simpleNodes = _.filter(g.nodes(), function(v) {
          return !g.children(v).length;
        });
        var maxRank = _.max(_.map(simpleNodes, function(v) {
          return g.node(v).rank;
        }));
        var layers = _.map(_.range(maxRank + 1), function() {
          return [];
        });
        function dfs(v) {
          if (_.has(visited, v)) return;
          visited[v] = true;
          var node = g.node(v);
          layers[node.rank].push(v);
          _.forEach(g.successors(v), dfs);
        }
        var orderedVs = _.sortBy(simpleNodes, function(v) {
          return g.node(v).rank;
        });
        _.forEach(orderedVs, dfs);
        return layers;
      }
    }
  });

  // node_modules/dagre/lib/order/cross-count.js
  var require_cross_count = __commonJS({
    "node_modules/dagre/lib/order/cross-count.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      module.exports = crossCount;
      function crossCount(g, layering) {
        var cc = 0;
        for (var i = 1; i < layering.length; ++i) {
          cc += twoLayerCrossCount(g, layering[i - 1], layering[i]);
        }
        return cc;
      }
      function twoLayerCrossCount(g, northLayer, southLayer) {
        var southPos = _.zipObject(
          southLayer,
          _.map(southLayer, function(v, i) {
            return i;
          })
        );
        var southEntries = _.flatten(_.map(northLayer, function(v) {
          return _.sortBy(_.map(g.outEdges(v), function(e) {
            return { pos: southPos[e.w], weight: g.edge(e).weight };
          }), "pos");
        }), true);
        var firstIndex = 1;
        while (firstIndex < southLayer.length) firstIndex <<= 1;
        var treeSize = 2 * firstIndex - 1;
        firstIndex -= 1;
        var tree = _.map(new Array(treeSize), function() {
          return 0;
        });
        var cc = 0;
        _.forEach(southEntries.forEach(function(entry) {
          var index = entry.pos + firstIndex;
          tree[index] += entry.weight;
          var weightSum = 0;
          while (index > 0) {
            if (index % 2) {
              weightSum += tree[index + 1];
            }
            index = index - 1 >> 1;
            tree[index] += entry.weight;
          }
          cc += entry.weight * weightSum;
        }));
        return cc;
      }
    }
  });

  // node_modules/dagre/lib/order/barycenter.js
  var require_barycenter = __commonJS({
    "node_modules/dagre/lib/order/barycenter.js"(exports, module) {
      var _ = require_lodash2();
      module.exports = barycenter;
      function barycenter(g, movable) {
        return _.map(movable, function(v) {
          var inV = g.inEdges(v);
          if (!inV.length) {
            return { v };
          } else {
            var result = _.reduce(inV, function(acc, e) {
              var edge = g.edge(e), nodeU = g.node(e.v);
              return {
                sum: acc.sum + edge.weight * nodeU.order,
                weight: acc.weight + edge.weight
              };
            }, { sum: 0, weight: 0 });
            return {
              v,
              barycenter: result.sum / result.weight,
              weight: result.weight
            };
          }
        });
      }
    }
  });

  // node_modules/dagre/lib/order/resolve-conflicts.js
  var require_resolve_conflicts = __commonJS({
    "node_modules/dagre/lib/order/resolve-conflicts.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      module.exports = resolveConflicts;
      function resolveConflicts(entries, cg) {
        var mappedEntries = {};
        _.forEach(entries, function(entry, i) {
          var tmp = mappedEntries[entry.v] = {
            indegree: 0,
            "in": [],
            out: [],
            vs: [entry.v],
            i
          };
          if (!_.isUndefined(entry.barycenter)) {
            tmp.barycenter = entry.barycenter;
            tmp.weight = entry.weight;
          }
        });
        _.forEach(cg.edges(), function(e) {
          var entryV = mappedEntries[e.v];
          var entryW = mappedEntries[e.w];
          if (!_.isUndefined(entryV) && !_.isUndefined(entryW)) {
            entryW.indegree++;
            entryV.out.push(mappedEntries[e.w]);
          }
        });
        var sourceSet = _.filter(mappedEntries, function(entry) {
          return !entry.indegree;
        });
        return doResolveConflicts(sourceSet);
      }
      function doResolveConflicts(sourceSet) {
        var entries = [];
        function handleIn(vEntry) {
          return function(uEntry) {
            if (uEntry.merged) {
              return;
            }
            if (_.isUndefined(uEntry.barycenter) || _.isUndefined(vEntry.barycenter) || uEntry.barycenter >= vEntry.barycenter) {
              mergeEntries(vEntry, uEntry);
            }
          };
        }
        function handleOut(vEntry) {
          return function(wEntry) {
            wEntry["in"].push(vEntry);
            if (--wEntry.indegree === 0) {
              sourceSet.push(wEntry);
            }
          };
        }
        while (sourceSet.length) {
          var entry = sourceSet.pop();
          entries.push(entry);
          _.forEach(entry["in"].reverse(), handleIn(entry));
          _.forEach(entry.out, handleOut(entry));
        }
        return _.map(
          _.filter(entries, function(entry2) {
            return !entry2.merged;
          }),
          function(entry2) {
            return _.pick(entry2, ["vs", "i", "barycenter", "weight"]);
          }
        );
      }
      function mergeEntries(target, source) {
        var sum = 0;
        var weight = 0;
        if (target.weight) {
          sum += target.barycenter * target.weight;
          weight += target.weight;
        }
        if (source.weight) {
          sum += source.barycenter * source.weight;
          weight += source.weight;
        }
        target.vs = source.vs.concat(target.vs);
        target.barycenter = sum / weight;
        target.weight = weight;
        target.i = Math.min(source.i, target.i);
        source.merged = true;
      }
    }
  });

  // node_modules/dagre/lib/order/sort.js
  var require_sort = __commonJS({
    "node_modules/dagre/lib/order/sort.js"(exports, module) {
      var _ = require_lodash2();
      var util = require_util();
      module.exports = sort;
      function sort(entries, biasRight) {
        var parts = util.partition(entries, function(entry) {
          return _.has(entry, "barycenter");
        });
        var sortable = parts.lhs, unsortable = _.sortBy(parts.rhs, function(entry) {
          return -entry.i;
        }), vs = [], sum = 0, weight = 0, vsIndex = 0;
        sortable.sort(compareWithBias(!!biasRight));
        vsIndex = consumeUnsortable(vs, unsortable, vsIndex);
        _.forEach(sortable, function(entry) {
          vsIndex += entry.vs.length;
          vs.push(entry.vs);
          sum += entry.barycenter * entry.weight;
          weight += entry.weight;
          vsIndex = consumeUnsortable(vs, unsortable, vsIndex);
        });
        var result = { vs: _.flatten(vs, true) };
        if (weight) {
          result.barycenter = sum / weight;
          result.weight = weight;
        }
        return result;
      }
      function consumeUnsortable(vs, unsortable, index) {
        var last;
        while (unsortable.length && (last = _.last(unsortable)).i <= index) {
          unsortable.pop();
          vs.push(last.vs);
          index++;
        }
        return index;
      }
      function compareWithBias(bias) {
        return function(entryV, entryW) {
          if (entryV.barycenter < entryW.barycenter) {
            return -1;
          } else if (entryV.barycenter > entryW.barycenter) {
            return 1;
          }
          return !bias ? entryV.i - entryW.i : entryW.i - entryV.i;
        };
      }
    }
  });

  // node_modules/dagre/lib/order/sort-subgraph.js
  var require_sort_subgraph = __commonJS({
    "node_modules/dagre/lib/order/sort-subgraph.js"(exports, module) {
      var _ = require_lodash2();
      var barycenter = require_barycenter();
      var resolveConflicts = require_resolve_conflicts();
      var sort = require_sort();
      module.exports = sortSubgraph;
      function sortSubgraph(g, v, cg, biasRight) {
        var movable = g.children(v);
        var node = g.node(v);
        var bl = node ? node.borderLeft : void 0;
        var br = node ? node.borderRight : void 0;
        var subgraphs = {};
        if (bl) {
          movable = _.filter(movable, function(w) {
            return w !== bl && w !== br;
          });
        }
        var barycenters = barycenter(g, movable);
        _.forEach(barycenters, function(entry) {
          if (g.children(entry.v).length) {
            var subgraphResult = sortSubgraph(g, entry.v, cg, biasRight);
            subgraphs[entry.v] = subgraphResult;
            if (_.has(subgraphResult, "barycenter")) {
              mergeBarycenters(entry, subgraphResult);
            }
          }
        });
        var entries = resolveConflicts(barycenters, cg);
        expandSubgraphs(entries, subgraphs);
        var result = sort(entries, biasRight);
        if (bl) {
          result.vs = _.flatten([bl, result.vs, br], true);
          if (g.predecessors(bl).length) {
            var blPred = g.node(g.predecessors(bl)[0]), brPred = g.node(g.predecessors(br)[0]);
            if (!_.has(result, "barycenter")) {
              result.barycenter = 0;
              result.weight = 0;
            }
            result.barycenter = (result.barycenter * result.weight + blPred.order + brPred.order) / (result.weight + 2);
            result.weight += 2;
          }
        }
        return result;
      }
      function expandSubgraphs(entries, subgraphs) {
        _.forEach(entries, function(entry) {
          entry.vs = _.flatten(entry.vs.map(function(v) {
            if (subgraphs[v]) {
              return subgraphs[v].vs;
            }
            return v;
          }), true);
        });
      }
      function mergeBarycenters(target, other) {
        if (!_.isUndefined(target.barycenter)) {
          target.barycenter = (target.barycenter * target.weight + other.barycenter * other.weight) / (target.weight + other.weight);
          target.weight += other.weight;
        } else {
          target.barycenter = other.barycenter;
          target.weight = other.weight;
        }
      }
    }
  });

  // node_modules/dagre/lib/order/build-layer-graph.js
  var require_build_layer_graph = __commonJS({
    "node_modules/dagre/lib/order/build-layer-graph.js"(exports, module) {
      var _ = require_lodash2();
      var Graph = require_graphlib2().Graph;
      module.exports = buildLayerGraph;
      function buildLayerGraph(g, rank, relationship) {
        var root = createRootNode(g), result = new Graph({ compound: true }).setGraph({ root }).setDefaultNodeLabel(function(v) {
          return g.node(v);
        });
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v), parent = g.parent(v);
          if (node.rank === rank || node.minRank <= rank && rank <= node.maxRank) {
            result.setNode(v);
            result.setParent(v, parent || root);
            _.forEach(g[relationship](v), function(e) {
              var u = e.v === v ? e.w : e.v, edge = result.edge(u, v), weight = !_.isUndefined(edge) ? edge.weight : 0;
              result.setEdge(u, v, { weight: g.edge(e).weight + weight });
            });
            if (_.has(node, "minRank")) {
              result.setNode(v, {
                borderLeft: node.borderLeft[rank],
                borderRight: node.borderRight[rank]
              });
            }
          }
        });
        return result;
      }
      function createRootNode(g) {
        var v;
        while (g.hasNode(v = _.uniqueId("_root"))) ;
        return v;
      }
    }
  });

  // node_modules/dagre/lib/order/add-subgraph-constraints.js
  var require_add_subgraph_constraints = __commonJS({
    "node_modules/dagre/lib/order/add-subgraph-constraints.js"(exports, module) {
      var _ = require_lodash2();
      module.exports = addSubgraphConstraints;
      function addSubgraphConstraints(g, cg, vs) {
        var prev = {}, rootPrev;
        _.forEach(vs, function(v) {
          var child = g.parent(v), parent, prevChild;
          while (child) {
            parent = g.parent(child);
            if (parent) {
              prevChild = prev[parent];
              prev[parent] = child;
            } else {
              prevChild = rootPrev;
              rootPrev = child;
            }
            if (prevChild && prevChild !== child) {
              cg.setEdge(prevChild, child);
              return;
            }
            child = parent;
          }
        });
      }
    }
  });

  // node_modules/dagre/lib/order/index.js
  var require_order = __commonJS({
    "node_modules/dagre/lib/order/index.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var initOrder = require_init_order();
      var crossCount = require_cross_count();
      var sortSubgraph = require_sort_subgraph();
      var buildLayerGraph = require_build_layer_graph();
      var addSubgraphConstraints = require_add_subgraph_constraints();
      var Graph = require_graphlib2().Graph;
      var util = require_util();
      module.exports = order;
      function order(g) {
        var maxRank = util.maxRank(g), downLayerGraphs = buildLayerGraphs(g, _.range(1, maxRank + 1), "inEdges"), upLayerGraphs = buildLayerGraphs(g, _.range(maxRank - 1, -1, -1), "outEdges");
        var layering = initOrder(g);
        assignOrder(g, layering);
        var bestCC = Number.POSITIVE_INFINITY, best;
        for (var i = 0, lastBest = 0; lastBest < 4; ++i, ++lastBest) {
          sweepLayerGraphs(i % 2 ? downLayerGraphs : upLayerGraphs, i % 4 >= 2);
          layering = util.buildLayerMatrix(g);
          var cc = crossCount(g, layering);
          if (cc < bestCC) {
            lastBest = 0;
            best = _.cloneDeep(layering);
            bestCC = cc;
          }
        }
        assignOrder(g, best);
      }
      function buildLayerGraphs(g, ranks, relationship) {
        return _.map(ranks, function(rank) {
          return buildLayerGraph(g, rank, relationship);
        });
      }
      function sweepLayerGraphs(layerGraphs, biasRight) {
        var cg = new Graph();
        _.forEach(layerGraphs, function(lg) {
          var root = lg.graph().root;
          var sorted = sortSubgraph(lg, root, cg, biasRight);
          _.forEach(sorted.vs, function(v, i) {
            lg.node(v).order = i;
          });
          addSubgraphConstraints(lg, cg, sorted.vs);
        });
      }
      function assignOrder(g, layering) {
        _.forEach(layering, function(layer) {
          _.forEach(layer, function(v, i) {
            g.node(v).order = i;
          });
        });
      }
    }
  });

  // node_modules/dagre/lib/position/bk.js
  var require_bk = __commonJS({
    "node_modules/dagre/lib/position/bk.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var Graph = require_graphlib2().Graph;
      var util = require_util();
      module.exports = {
        positionX,
        findType1Conflicts,
        findType2Conflicts,
        addConflict,
        hasConflict,
        verticalAlignment,
        horizontalCompaction,
        alignCoordinates,
        findSmallestWidthAlignment,
        balance
      };
      function findType1Conflicts(g, layering) {
        var conflicts = {};
        function visitLayer(prevLayer, layer) {
          var k0 = 0, scanPos = 0, prevLayerLength = prevLayer.length, lastNode = _.last(layer);
          _.forEach(layer, function(v, i) {
            var w = findOtherInnerSegmentNode(g, v), k1 = w ? g.node(w).order : prevLayerLength;
            if (w || v === lastNode) {
              _.forEach(layer.slice(scanPos, i + 1), function(scanNode) {
                _.forEach(g.predecessors(scanNode), function(u) {
                  var uLabel = g.node(u), uPos = uLabel.order;
                  if ((uPos < k0 || k1 < uPos) && !(uLabel.dummy && g.node(scanNode).dummy)) {
                    addConflict(conflicts, u, scanNode);
                  }
                });
              });
              scanPos = i + 1;
              k0 = k1;
            }
          });
          return layer;
        }
        _.reduce(layering, visitLayer);
        return conflicts;
      }
      function findType2Conflicts(g, layering) {
        var conflicts = {};
        function scan(south, southPos, southEnd, prevNorthBorder, nextNorthBorder) {
          var v;
          _.forEach(_.range(southPos, southEnd), function(i) {
            v = south[i];
            if (g.node(v).dummy) {
              _.forEach(g.predecessors(v), function(u) {
                var uNode = g.node(u);
                if (uNode.dummy && (uNode.order < prevNorthBorder || uNode.order > nextNorthBorder)) {
                  addConflict(conflicts, u, v);
                }
              });
            }
          });
        }
        function visitLayer(north, south) {
          var prevNorthPos = -1, nextNorthPos, southPos = 0;
          _.forEach(south, function(v, southLookahead) {
            if (g.node(v).dummy === "border") {
              var predecessors = g.predecessors(v);
              if (predecessors.length) {
                nextNorthPos = g.node(predecessors[0]).order;
                scan(south, southPos, southLookahead, prevNorthPos, nextNorthPos);
                southPos = southLookahead;
                prevNorthPos = nextNorthPos;
              }
            }
            scan(south, southPos, south.length, nextNorthPos, north.length);
          });
          return south;
        }
        _.reduce(layering, visitLayer);
        return conflicts;
      }
      function findOtherInnerSegmentNode(g, v) {
        if (g.node(v).dummy) {
          return _.find(g.predecessors(v), function(u) {
            return g.node(u).dummy;
          });
        }
      }
      function addConflict(conflicts, v, w) {
        if (v > w) {
          var tmp = v;
          v = w;
          w = tmp;
        }
        var conflictsV = conflicts[v];
        if (!conflictsV) {
          conflicts[v] = conflictsV = {};
        }
        conflictsV[w] = true;
      }
      function hasConflict(conflicts, v, w) {
        if (v > w) {
          var tmp = v;
          v = w;
          w = tmp;
        }
        return _.has(conflicts[v], w);
      }
      function verticalAlignment(g, layering, conflicts, neighborFn) {
        var root = {}, align = {}, pos = {};
        _.forEach(layering, function(layer) {
          _.forEach(layer, function(v, order) {
            root[v] = v;
            align[v] = v;
            pos[v] = order;
          });
        });
        _.forEach(layering, function(layer) {
          var prevIdx = -1;
          _.forEach(layer, function(v) {
            var ws = neighborFn(v);
            if (ws.length) {
              ws = _.sortBy(ws, function(w2) {
                return pos[w2];
              });
              var mp = (ws.length - 1) / 2;
              for (var i = Math.floor(mp), il = Math.ceil(mp); i <= il; ++i) {
                var w = ws[i];
                if (align[v] === v && prevIdx < pos[w] && !hasConflict(conflicts, v, w)) {
                  align[w] = v;
                  align[v] = root[v] = root[w];
                  prevIdx = pos[w];
                }
              }
            }
          });
        });
        return { root, align };
      }
      function horizontalCompaction(g, layering, root, align, reverseSep) {
        var xs = {}, blockG = buildBlockGraph(g, layering, root, reverseSep), borderType = reverseSep ? "borderLeft" : "borderRight";
        function iterate(setXsFunc, nextNodesFunc) {
          var stack = blockG.nodes();
          var elem = stack.pop();
          var visited = {};
          while (elem) {
            if (visited[elem]) {
              setXsFunc(elem);
            } else {
              visited[elem] = true;
              stack.push(elem);
              stack = stack.concat(nextNodesFunc(elem));
            }
            elem = stack.pop();
          }
        }
        function pass1(elem) {
          xs[elem] = blockG.inEdges(elem).reduce(function(acc, e) {
            return Math.max(acc, xs[e.v] + blockG.edge(e));
          }, 0);
        }
        function pass2(elem) {
          var min = blockG.outEdges(elem).reduce(function(acc, e) {
            return Math.min(acc, xs[e.w] - blockG.edge(e));
          }, Number.POSITIVE_INFINITY);
          var node = g.node(elem);
          if (min !== Number.POSITIVE_INFINITY && node.borderType !== borderType) {
            xs[elem] = Math.max(xs[elem], min);
          }
        }
        iterate(pass1, blockG.predecessors.bind(blockG));
        iterate(pass2, blockG.successors.bind(blockG));
        _.forEach(align, function(v) {
          xs[v] = xs[root[v]];
        });
        return xs;
      }
      function buildBlockGraph(g, layering, root, reverseSep) {
        var blockGraph = new Graph(), graphLabel = g.graph(), sepFn = sep(graphLabel.nodesep, graphLabel.edgesep, reverseSep);
        _.forEach(layering, function(layer) {
          var u;
          _.forEach(layer, function(v) {
            var vRoot = root[v];
            blockGraph.setNode(vRoot);
            if (u) {
              var uRoot = root[u], prevMax = blockGraph.edge(uRoot, vRoot);
              blockGraph.setEdge(uRoot, vRoot, Math.max(sepFn(g, v, u), prevMax || 0));
            }
            u = v;
          });
        });
        return blockGraph;
      }
      function findSmallestWidthAlignment(g, xss) {
        return _.minBy(_.values(xss), function(xs) {
          var max = Number.NEGATIVE_INFINITY;
          var min = Number.POSITIVE_INFINITY;
          _.forIn(xs, function(x, v) {
            var halfWidth = width(g, v) / 2;
            max = Math.max(x + halfWidth, max);
            min = Math.min(x - halfWidth, min);
          });
          return max - min;
        });
      }
      function alignCoordinates(xss, alignTo) {
        var alignToVals = _.values(alignTo), alignToMin = _.min(alignToVals), alignToMax = _.max(alignToVals);
        _.forEach(["u", "d"], function(vert) {
          _.forEach(["l", "r"], function(horiz) {
            var alignment = vert + horiz, xs = xss[alignment], delta;
            if (xs === alignTo) return;
            var xsVals = _.values(xs);
            delta = horiz === "l" ? alignToMin - _.min(xsVals) : alignToMax - _.max(xsVals);
            if (delta) {
              xss[alignment] = _.mapValues(xs, function(x) {
                return x + delta;
              });
            }
          });
        });
      }
      function balance(xss, align) {
        return _.mapValues(xss.ul, function(ignore, v) {
          if (align) {
            return xss[align.toLowerCase()][v];
          } else {
            var xs = _.sortBy(_.map(xss, v));
            return (xs[1] + xs[2]) / 2;
          }
        });
      }
      function positionX(g) {
        var layering = util.buildLayerMatrix(g);
        var conflicts = _.merge(
          findType1Conflicts(g, layering),
          findType2Conflicts(g, layering)
        );
        var xss = {};
        var adjustedLayering;
        _.forEach(["u", "d"], function(vert) {
          adjustedLayering = vert === "u" ? layering : _.values(layering).reverse();
          _.forEach(["l", "r"], function(horiz) {
            if (horiz === "r") {
              adjustedLayering = _.map(adjustedLayering, function(inner) {
                return _.values(inner).reverse();
              });
            }
            var neighborFn = (vert === "u" ? g.predecessors : g.successors).bind(g);
            var align = verticalAlignment(g, adjustedLayering, conflicts, neighborFn);
            var xs = horizontalCompaction(
              g,
              adjustedLayering,
              align.root,
              align.align,
              horiz === "r"
            );
            if (horiz === "r") {
              xs = _.mapValues(xs, function(x) {
                return -x;
              });
            }
            xss[vert + horiz] = xs;
          });
        });
        var smallestWidth = findSmallestWidthAlignment(g, xss);
        alignCoordinates(xss, smallestWidth);
        return balance(xss, g.graph().align);
      }
      function sep(nodeSep, edgeSep, reverseSep) {
        return function(g, v, w) {
          var vLabel = g.node(v);
          var wLabel = g.node(w);
          var sum = 0;
          var delta;
          sum += vLabel.width / 2;
          if (_.has(vLabel, "labelpos")) {
            switch (vLabel.labelpos.toLowerCase()) {
              case "l":
                delta = -vLabel.width / 2;
                break;
              case "r":
                delta = vLabel.width / 2;
                break;
            }
          }
          if (delta) {
            sum += reverseSep ? delta : -delta;
          }
          delta = 0;
          sum += (vLabel.dummy ? edgeSep : nodeSep) / 2;
          sum += (wLabel.dummy ? edgeSep : nodeSep) / 2;
          sum += wLabel.width / 2;
          if (_.has(wLabel, "labelpos")) {
            switch (wLabel.labelpos.toLowerCase()) {
              case "l":
                delta = wLabel.width / 2;
                break;
              case "r":
                delta = -wLabel.width / 2;
                break;
            }
          }
          if (delta) {
            sum += reverseSep ? delta : -delta;
          }
          delta = 0;
          return sum;
        };
      }
      function width(g, v) {
        return g.node(v).width;
      }
    }
  });

  // node_modules/dagre/lib/position/index.js
  var require_position = __commonJS({
    "node_modules/dagre/lib/position/index.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var util = require_util();
      var positionX = require_bk().positionX;
      module.exports = position;
      function position(g) {
        g = util.asNonCompoundGraph(g);
        positionY(g);
        _.forEach(positionX(g), function(x, v) {
          g.node(v).x = x;
        });
      }
      function positionY(g) {
        var layering = util.buildLayerMatrix(g);
        var rankSep = g.graph().ranksep;
        var prevY = 0;
        _.forEach(layering, function(layer) {
          var maxHeight = _.max(_.map(layer, function(v) {
            return g.node(v).height;
          }));
          _.forEach(layer, function(v) {
            g.node(v).y = prevY + maxHeight / 2;
          });
          prevY += maxHeight + rankSep;
        });
      }
    }
  });

  // node_modules/dagre/lib/layout.js
  var require_layout = __commonJS({
    "node_modules/dagre/lib/layout.js"(exports, module) {
      "use strict";
      var _ = require_lodash2();
      var acyclic = require_acyclic();
      var normalize = require_normalize();
      var rank = require_rank();
      var normalizeRanks = require_util().normalizeRanks;
      var parentDummyChains = require_parent_dummy_chains();
      var removeEmptyRanks = require_util().removeEmptyRanks;
      var nestingGraph = require_nesting_graph();
      var addBorderSegments = require_add_border_segments();
      var coordinateSystem = require_coordinate_system();
      var order = require_order();
      var position = require_position();
      var util = require_util();
      var Graph = require_graphlib2().Graph;
      module.exports = layout;
      function layout(g, opts) {
        var time = opts && opts.debugTiming ? util.time : util.notime;
        time("layout", function() {
          var layoutGraph2 = time("  buildLayoutGraph", function() {
            return buildLayoutGraph(g);
          });
          time("  runLayout", function() {
            runLayout(layoutGraph2, time);
          });
          time("  updateInputGraph", function() {
            updateInputGraph(g, layoutGraph2);
          });
        });
      }
      function runLayout(g, time) {
        time("    makeSpaceForEdgeLabels", function() {
          makeSpaceForEdgeLabels(g);
        });
        time("    removeSelfEdges", function() {
          removeSelfEdges(g);
        });
        time("    acyclic", function() {
          acyclic.run(g);
        });
        time("    nestingGraph.run", function() {
          nestingGraph.run(g);
        });
        time("    rank", function() {
          rank(util.asNonCompoundGraph(g));
        });
        time("    injectEdgeLabelProxies", function() {
          injectEdgeLabelProxies(g);
        });
        time("    removeEmptyRanks", function() {
          removeEmptyRanks(g);
        });
        time("    nestingGraph.cleanup", function() {
          nestingGraph.cleanup(g);
        });
        time("    normalizeRanks", function() {
          normalizeRanks(g);
        });
        time("    assignRankMinMax", function() {
          assignRankMinMax(g);
        });
        time("    removeEdgeLabelProxies", function() {
          removeEdgeLabelProxies(g);
        });
        time("    normalize.run", function() {
          normalize.run(g);
        });
        time("    parentDummyChains", function() {
          parentDummyChains(g);
        });
        time("    addBorderSegments", function() {
          addBorderSegments(g);
        });
        time("    order", function() {
          order(g);
        });
        time("    insertSelfEdges", function() {
          insertSelfEdges(g);
        });
        time("    adjustCoordinateSystem", function() {
          coordinateSystem.adjust(g);
        });
        time("    position", function() {
          position(g);
        });
        time("    positionSelfEdges", function() {
          positionSelfEdges(g);
        });
        time("    removeBorderNodes", function() {
          removeBorderNodes(g);
        });
        time("    normalize.undo", function() {
          normalize.undo(g);
        });
        time("    fixupEdgeLabelCoords", function() {
          fixupEdgeLabelCoords(g);
        });
        time("    undoCoordinateSystem", function() {
          coordinateSystem.undo(g);
        });
        time("    translateGraph", function() {
          translateGraph(g);
        });
        time("    assignNodeIntersects", function() {
          assignNodeIntersects(g);
        });
        time("    reversePoints", function() {
          reversePointsForReversedEdges(g);
        });
        time("    acyclic.undo", function() {
          acyclic.undo(g);
        });
      }
      function updateInputGraph(inputGraph, layoutGraph2) {
        _.forEach(inputGraph.nodes(), function(v) {
          var inputLabel = inputGraph.node(v);
          var layoutLabel = layoutGraph2.node(v);
          if (inputLabel) {
            inputLabel.x = layoutLabel.x;
            inputLabel.y = layoutLabel.y;
            if (layoutGraph2.children(v).length) {
              inputLabel.width = layoutLabel.width;
              inputLabel.height = layoutLabel.height;
            }
          }
        });
        _.forEach(inputGraph.edges(), function(e) {
          var inputLabel = inputGraph.edge(e);
          var layoutLabel = layoutGraph2.edge(e);
          inputLabel.points = layoutLabel.points;
          if (_.has(layoutLabel, "x")) {
            inputLabel.x = layoutLabel.x;
            inputLabel.y = layoutLabel.y;
          }
        });
        inputGraph.graph().width = layoutGraph2.graph().width;
        inputGraph.graph().height = layoutGraph2.graph().height;
      }
      var graphNumAttrs = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"];
      var graphDefaults = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" };
      var graphAttrs = ["acyclicer", "ranker", "rankdir", "align"];
      var nodeNumAttrs = ["width", "height"];
      var nodeDefaults = { width: 0, height: 0 };
      var edgeNumAttrs = ["minlen", "weight", "width", "height", "labeloffset"];
      var edgeDefaults = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      };
      var edgeAttrs = ["labelpos"];
      function buildLayoutGraph(inputGraph) {
        var g = new Graph({ multigraph: true, compound: true });
        var graph = canonicalize(inputGraph.graph());
        g.setGraph(_.merge(
          {},
          graphDefaults,
          selectNumberAttrs(graph, graphNumAttrs),
          _.pick(graph, graphAttrs)
        ));
        _.forEach(inputGraph.nodes(), function(v) {
          var node = canonicalize(inputGraph.node(v));
          g.setNode(v, _.defaults(selectNumberAttrs(node, nodeNumAttrs), nodeDefaults));
          g.setParent(v, inputGraph.parent(v));
        });
        _.forEach(inputGraph.edges(), function(e) {
          var edge = canonicalize(inputGraph.edge(e));
          g.setEdge(e, _.merge(
            {},
            edgeDefaults,
            selectNumberAttrs(edge, edgeNumAttrs),
            _.pick(edge, edgeAttrs)
          ));
        });
        return g;
      }
      function makeSpaceForEdgeLabels(g) {
        var graph = g.graph();
        graph.ranksep /= 2;
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          edge.minlen *= 2;
          if (edge.labelpos.toLowerCase() !== "c") {
            if (graph.rankdir === "TB" || graph.rankdir === "BT") {
              edge.width += edge.labeloffset;
            } else {
              edge.height += edge.labeloffset;
            }
          }
        });
      }
      function injectEdgeLabelProxies(g) {
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          if (edge.width && edge.height) {
            var v = g.node(e.v);
            var w = g.node(e.w);
            var label = { rank: (w.rank - v.rank) / 2 + v.rank, e };
            util.addDummyNode(g, "edge-proxy", label, "_ep");
          }
        });
      }
      function assignRankMinMax(g) {
        var maxRank = 0;
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          if (node.borderTop) {
            node.minRank = g.node(node.borderTop).rank;
            node.maxRank = g.node(node.borderBottom).rank;
            maxRank = _.max(maxRank, node.maxRank);
          }
        });
        g.graph().maxRank = maxRank;
      }
      function removeEdgeLabelProxies(g) {
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          if (node.dummy === "edge-proxy") {
            g.edge(node.e).labelRank = node.rank;
            g.removeNode(v);
          }
        });
      }
      function translateGraph(g) {
        var minX = Number.POSITIVE_INFINITY;
        var maxX = 0;
        var minY = Number.POSITIVE_INFINITY;
        var maxY = 0;
        var graphLabel = g.graph();
        var marginX = graphLabel.marginx || 0;
        var marginY = graphLabel.marginy || 0;
        function getExtremes(attrs) {
          var x = attrs.x;
          var y = attrs.y;
          var w = attrs.width;
          var h = attrs.height;
          minX = Math.min(minX, x - w / 2);
          maxX = Math.max(maxX, x + w / 2);
          minY = Math.min(minY, y - h / 2);
          maxY = Math.max(maxY, y + h / 2);
        }
        _.forEach(g.nodes(), function(v) {
          getExtremes(g.node(v));
        });
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          if (_.has(edge, "x")) {
            getExtremes(edge);
          }
        });
        minX -= marginX;
        minY -= marginY;
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          node.x -= minX;
          node.y -= minY;
        });
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          _.forEach(edge.points, function(p) {
            p.x -= minX;
            p.y -= minY;
          });
          if (_.has(edge, "x")) {
            edge.x -= minX;
          }
          if (_.has(edge, "y")) {
            edge.y -= minY;
          }
        });
        graphLabel.width = maxX - minX + marginX;
        graphLabel.height = maxY - minY + marginY;
      }
      function assignNodeIntersects(g) {
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          var nodeV = g.node(e.v);
          var nodeW = g.node(e.w);
          var p1, p2;
          if (!edge.points) {
            edge.points = [];
            p1 = nodeW;
            p2 = nodeV;
          } else {
            p1 = edge.points[0];
            p2 = edge.points[edge.points.length - 1];
          }
          edge.points.unshift(util.intersectRect(nodeV, p1));
          edge.points.push(util.intersectRect(nodeW, p2));
        });
      }
      function fixupEdgeLabelCoords(g) {
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          if (_.has(edge, "x")) {
            if (edge.labelpos === "l" || edge.labelpos === "r") {
              edge.width -= edge.labeloffset;
            }
            switch (edge.labelpos) {
              case "l":
                edge.x -= edge.width / 2 + edge.labeloffset;
                break;
              case "r":
                edge.x += edge.width / 2 + edge.labeloffset;
                break;
            }
          }
        });
      }
      function reversePointsForReversedEdges(g) {
        _.forEach(g.edges(), function(e) {
          var edge = g.edge(e);
          if (edge.reversed) {
            edge.points.reverse();
          }
        });
      }
      function removeBorderNodes(g) {
        _.forEach(g.nodes(), function(v) {
          if (g.children(v).length) {
            var node = g.node(v);
            var t = g.node(node.borderTop);
            var b = g.node(node.borderBottom);
            var l = g.node(_.last(node.borderLeft));
            var r = g.node(_.last(node.borderRight));
            node.width = Math.abs(r.x - l.x);
            node.height = Math.abs(b.y - t.y);
            node.x = l.x + node.width / 2;
            node.y = t.y + node.height / 2;
          }
        });
        _.forEach(g.nodes(), function(v) {
          if (g.node(v).dummy === "border") {
            g.removeNode(v);
          }
        });
      }
      function removeSelfEdges(g) {
        _.forEach(g.edges(), function(e) {
          if (e.v === e.w) {
            var node = g.node(e.v);
            if (!node.selfEdges) {
              node.selfEdges = [];
            }
            node.selfEdges.push({ e, label: g.edge(e) });
            g.removeEdge(e);
          }
        });
      }
      function insertSelfEdges(g) {
        var layers = util.buildLayerMatrix(g);
        _.forEach(layers, function(layer) {
          var orderShift = 0;
          _.forEach(layer, function(v, i) {
            var node = g.node(v);
            node.order = i + orderShift;
            _.forEach(node.selfEdges, function(selfEdge) {
              util.addDummyNode(g, "selfedge", {
                width: selfEdge.label.width,
                height: selfEdge.label.height,
                rank: node.rank,
                order: i + ++orderShift,
                e: selfEdge.e,
                label: selfEdge.label
              }, "_se");
            });
            delete node.selfEdges;
          });
        });
      }
      function positionSelfEdges(g) {
        _.forEach(g.nodes(), function(v) {
          var node = g.node(v);
          if (node.dummy === "selfedge") {
            var selfNode = g.node(node.e.v);
            var x = selfNode.x + selfNode.width / 2;
            var y = selfNode.y;
            var dx = node.x - x;
            var dy = selfNode.height / 2;
            g.setEdge(node.e, node.label);
            g.removeNode(v);
            node.label.points = [
              { x: x + 2 * dx / 3, y: y - dy },
              { x: x + 5 * dx / 6, y: y - dy },
              { x: x + dx, y },
              { x: x + 5 * dx / 6, y: y + dy },
              { x: x + 2 * dx / 3, y: y + dy }
            ];
            node.label.x = node.x;
            node.label.y = node.y;
          }
        });
      }
      function selectNumberAttrs(obj, attrs) {
        return _.mapValues(_.pick(obj, attrs), Number);
      }
      function canonicalize(attrs) {
        var newAttrs = {};
        _.forEach(attrs, function(v, k) {
          newAttrs[k.toLowerCase()] = v;
        });
        return newAttrs;
      }
    }
  });

  // node_modules/dagre/lib/debug.js
  var require_debug = __commonJS({
    "node_modules/dagre/lib/debug.js"(exports, module) {
      var _ = require_lodash2();
      var util = require_util();
      var Graph = require_graphlib2().Graph;
      module.exports = {
        debugOrdering
      };
      function debugOrdering(g) {
        var layerMatrix = util.buildLayerMatrix(g);
        var h = new Graph({ compound: true, multigraph: true }).setGraph({});
        _.forEach(g.nodes(), function(v) {
          h.setNode(v, { label: v });
          h.setParent(v, "layer" + g.node(v).rank);
        });
        _.forEach(g.edges(), function(e) {
          h.setEdge(e.v, e.w, {}, e.name);
        });
        _.forEach(layerMatrix, function(layer, i) {
          var layerV = "layer" + i;
          h.setNode(layerV, { rank: "same" });
          _.reduce(layer, function(u, v) {
            h.setEdge(u, v, { style: "invis" });
            return v;
          });
        });
        return h;
      }
    }
  });

  // node_modules/dagre/lib/version.js
  var require_version2 = __commonJS({
    "node_modules/dagre/lib/version.js"(exports, module) {
      module.exports = "0.8.5";
    }
  });

  // node_modules/dagre/index.js
  var require_dagre = __commonJS({
    "node_modules/dagre/index.js"(exports, module) {
      module.exports = {
        graphlib: require_graphlib2(),
        layout: require_layout(),
        debug: require_debug(),
        util: {
          time: require_util().time,
          notime: require_util().notime
        },
        version: require_version2()
      };
    }
  });

  // viewer/reactlog.ts
  var reactlog_exports = {};
  __export(reactlog_exports, {
    applyZoom: () => applyZoom,
    buildActionWaves: () => buildActionWaves,
    buildGraphIndices: () => buildGraphIndices,
    cleanName: () => cleanName,
    clearNodeSelection: () => clearNodeSelection,
    clearSearchFilter: () => clearSearchFilter,
    closeSearchChoices: () => closeSearchChoices,
    closeSecondaryTimeline: () => closeSecondaryTimeline,
    closeSidebarAndClearSelection: () => closeSidebarAndClearSelection,
    escapeHTML: () => escapeHTML,
    explainWhyNodeRan: () => explainWhyNodeRan,
    exportReactlogJson: () => exportReactlogJson,
    filterFlushStage: () => filterFlushStage,
    filterItems: () => filterItems,
    filterLineageForEdge: () => filterLineageForEdge,
    filterLineageForNode: () => filterLineageForNode,
    findChangedNodes: () => findChangedNodes,
    fitGraph: () => fitGraph,
    formatEventDetails: () => formatEventDetails,
    formatHumanValue: () => formatHumanValue,
    formatPreciseTime: () => formatPreciseTime,
    formatTime: () => formatTime,
    friendlyNodeName: () => friendlyNodeName,
    getActiveFlushNodeIds: () => getActiveFlushNodeIds,
    getActiveLineageSet: () => getActiveLineageSet,
    getActiveTheme: () => getActiveTheme,
    getCurrentFlushIndex: () => getCurrentFlushIndex,
    getCurrentStepTime: () => getCurrentStepTime,
    getDownstreamNodes: () => getDownstreamNodes,
    getNodeExecutionCounts: () => getNodeExecutionCounts,
    getNodeShapePath: () => getNodeShapePath,
    getScopedNodes: () => getScopedNodes,
    getUpstreamNodes: () => getUpstreamNodes,
    graphNodeLabel: () => graphNodeLabel,
    graphStateAtStep: () => graphStateAtStep,
    handleReactlogFileUpload: () => handleReactlogFileUpload,
    handleSearch: () => handleSearch,
    handleSearchKey: () => handleSearchKey,
    highlightDependencies: () => highlightDependencies,
    highlightedSourceLines: () => highlightedSourceLines,
    importReactlogJson: () => importReactlogJson,
    init: () => init,
    initTheme: () => initTheme,
    initTraceTimeline: () => initTraceTimeline,
    isClientDataNode: () => isClientDataNode,
    isErrorEvent: () => isErrorEvent,
    isFullscreen: () => isFullscreen,
    isIdleEvent: () => isIdleEvent,
    loadReactlogObject: () => loadReactlogObject,
    nextAction: () => nextAction,
    nextFlush: () => nextFlush,
    nodeDisplayName: () => nodeDisplayName,
    nodeKind: () => nodeKind,
    nodeLabelHTML: () => nodeLabelHTML,
    nodeRoleKey: () => nodeRoleKey,
    nodeSearchScore: () => nodeSearchScore,
    nodeSource: () => nodeSource,
    normalizeReactlogData: () => normalizeReactlogData,
    openSecondaryTimelineForFlush: () => openSecondaryTimelineForFlush,
    openSecondaryTimelineForNode: () => openSecondaryTimelineForNode,
    positionAnchoredPopover: () => positionAnchoredPopover,
    prevAction: () => prevAction,
    prevFlush: () => prevFlush,
    reactiveEventState: () => reactiveEventState,
    refreshExploration: () => refreshExploration,
    renderEventList: () => renderEventList,
    renderGraph: () => renderGraph,
    renderInlineSource: () => renderInlineSource,
    renderInspector: () => renderInspector,
    renderPlotPreview: () => renderPlotPreview,
    renderSecondaryTimeline: () => renderSecondaryTimeline,
    resetGraphView: () => resetGraphView,
    resetHighlight: () => resetHighlight,
    resetTimeline: () => resetTimeline,
    resetZoom: () => resetZoom,
    seekTimelineStop: () => seekTimelineStop,
    seekTo: () => seekTo,
    selectEdge: () => selectEdge,
    selectFlush: () => selectFlush,
    selectNode: () => selectNode,
    setClientDataVisibility: () => setClientDataVisibility,
    setPlaybackSpeed: () => setPlaybackSpeed,
    setViewMode: () => setViewMode,
    setupAnchoredPopover: () => setupAnchoredPopover,
    setupPanZoom: () => setupPanZoom,
    setupVideoSync: () => setupVideoSync,
    showSidebarPanel: () => showSidebarPanel,
    showSourceFile: () => showSourceFile,
    sourceLineHTML: () => sourceLineHTML,
    stepBack: () => stepBack,
    stepForward: () => stepForward,
    syncRoleFilterButtons: () => syncRoleFilterButtons,
    syncSearchClearButton: () => syncSearchClearButton,
    toggleChangedNodes: () => toggleChangedNodes,
    toggleClientData: () => toggleClientData,
    toggleCollapseAllModules: () => toggleCollapseAllModules,
    toggleFullscreen: () => toggleFullscreen,
    toggleInspector: () => toggleInspector,
    toggleModule: () => toggleModule,
    togglePlay: () => togglePlay,
    toggleRawJsonPanel: () => toggleRawJsonPanel,
    toggleRecording: () => toggleRecording,
    toggleRoleFilter: () => toggleRoleFilter,
    toggleSearchChoices: () => toggleSearchChoices,
    toggleSecondaryTimelineForFlush: () => toggleSecondaryTimelineForFlush,
    toggleSettingsMenu: () => toggleSettingsMenu,
    toggleShortcutsModal: () => toggleShortcutsModal,
    toggleSourceDrawer: () => toggleSourceDrawer,
    toggleTheme: () => toggleTheme,
    toggleUnusedNodes: () => toggleUnusedNodes,
    updateActionToast: () => updateActionToast,
    updateFilterState: () => updateFilterState,
    updateFlushUI: () => updateFlushUI,
    updateFullscreenButton: () => updateFullscreenButton,
    updateSourceHighlight: () => updateSourceHighlight,
    updateThemeButton: () => updateThemeButton,
    updateTraceTimelineScrubber: () => updateTraceTimelineScrubber,
    waveToBurst: () => waveToBurst,
    zoomAt: () => zoomAt,
    zoomIn: () => zoomIn,
    zoomOut: () => zoomOut
  });

  // viewer/replay.ts
  var TRACE_VERSION = 1;
  function checkTraceVersion(version) {
    if (version !== void 0 && version !== TRACE_VERSION) {
      throw new Error(`Unsupported Reactlog trace version: ${String(version)}`);
    }
  }
  var SOURCE_TYPES = /* @__PURE__ */ new Set([
    "input",
    "reactiveval",
    "reactivevalueskey",
    "reactivevaluesnames",
    "reactivevaluesaslist",
    "reactivevaluesaslistall"
  ]);
  function isSourceType(type, id) {
    if (type && SOURCE_TYPES.has(type.toLowerCase())) return true;
    return Boolean(id && (id.startsWith("input:") || id.startsWith("input$")));
  }
  function traceForReplay(report) {
    checkTraceVersion(report.trace_version);
    const events = report.events ?? report.log ?? report.entries ?? [];
    const sourceIds = (report.nodes ?? []).filter((n) => n.role === "source" || n.type === "input").map((n) => n.id);
    return {
      trace_version: TRACE_VERSION,
      sourceIds,
      log: events.map((event) => ({
        ...event,
        action: event.action || event.event || "unknown",
        reactId: event.edge_to || event.node_id || event.reactId || event.id,
        depOnReactId: event.edge_from || event.dependsOn || event.depOnReactId,
        type: event.type || event.node_type,
        value: event.value,
        isolate: event.isolate,
        silentCancel: event.silentCancel,
        cancelled: event.cancelled,
        reason: event.reason,
        propagatedFrom: event.propagatedFrom
      }))
    };
  }
  function isSilentCancelEvent(action, event) {
    return action === "silentCancel" || action === "reqCancel" || action === "earlyReturn" || Boolean(event?.silentCancel || event?.cancelled);
  }
  function reactiveEventState(action, error, silentCancel) {
    if (typeof error === "string" || action === "outputError") return "error";
    if (silentCancel || action === "silentCancel" || action === "reqCancel" || action === "earlyReturn") {
      return "cancelled";
    }
    switch (action) {
      case "enter":
      case "execStart":
      case "wouldEvaluate":
      case "recalculate":
      case "render":
      case "output":
        return "calculating";
      case "invalidateStart":
        return "invalidating";
      case "invalidateEnd":
      case "invalidate":
      case "propagate":
      case "define":
        return "invalidated";
      case "exit":
      case "execEnd":
      case "ordered":
      case "outputUpdated":
      case "valueChange":
      case "inputChange":
      case "assumeValue":
        return "ready";
      default:
        return null;
    }
  }
  function dependencyKey(event) {
    if (event.depOnReactId && event.reactId) {
      return JSON.stringify([event.depOnReactId, event.reactId]);
    }
  }
  function addToMapSet(map, key, value) {
    let set = map.get(key);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      map.set(key, set);
    }
    set.add(value);
  }
  function replayGraph(trace, step) {
    checkTraceVersion(trace.trace_version);
    const states = /* @__PURE__ */ new Map();
    const starts = /* @__PURE__ */ new Map();
    const calculationTimes = /* @__PURE__ */ new Map();
    const values = /* @__PURE__ */ new Map();
    const cancelledInfo = /* @__PURE__ */ new Map();
    const frozen = /* @__PURE__ */ new Set();
    const sourceNodes = new Set(trace.sourceIds ?? []);
    const allEdges = /* @__PURE__ */ new Set();
    const persistentEdges = /* @__PURE__ */ new Map();
    const isolatedEdgeContexts = /* @__PURE__ */ new Map();
    const isolatedByCtx = /* @__PURE__ */ new Map();
    const isolatedByTarget = /* @__PURE__ */ new Map();
    const upstreamByTarget = /* @__PURE__ */ new Map();
    const isolateDepth = /* @__PURE__ */ new Map();
    const nodeIsolateCount = /* @__PURE__ */ new Map();
    for (const event of trace.log) {
      if (event.reactId && isSourceType(event.type, event.reactId)) {
        sourceNodes.add(event.reactId);
      }
      if (event.action === "dependsOn") {
        const edge = dependencyKey(event);
        if (edge) allEdges.add(edge);
      }
    }
    for (let i = 0; i <= step && i < trace.log.length; i++) {
      const event = trace.log[i];
      const { action, reactId } = event;
      const sessKey = JSON.stringify([event.session ?? null, "__session__"]);
      const nodeKey = JSON.stringify([event.session ?? null, reactId ?? "__session__"]);
      const ctxKey = event.ctxId !== void 0 ? JSON.stringify([event.session ?? null, event.ctxId]) : "__default__";
      if (action === "isolateEnter") {
        isolateDepth.set(nodeKey, (isolateDepth.get(nodeKey) ?? 0) + 1);
        if (reactId) nodeIsolateCount.set(reactId, (nodeIsolateCount.get(reactId) ?? 0) + 1);
      } else if (action === "isolateExit") {
        isolateDepth.set(nodeKey, Math.max(0, (isolateDepth.get(nodeKey) ?? 0) - 1));
        if (reactId) {
          const nextCount = Math.max(0, (nodeIsolateCount.get(reactId) ?? 0) - 1);
          if (nextCount === 0) nodeIsolateCount.delete(reactId);
          else nodeIsolateCount.set(reactId, nextCount);
        }
        if (event.ctxId !== void 0) {
          const edges = isolatedByCtx.get(ctxKey);
          if (edges) {
            for (const edge of edges) isolatedEdgeContexts.get(edge)?.delete(ctxKey);
            isolatedByCtx.delete(ctxKey);
          }
        } else if (reactId) {
          const edges = isolatedByTarget.get(reactId);
          if (edges) {
            for (const edge of edges) isolatedEdgeContexts.get(edge)?.clear();
            isolatedByTarget.delete(reactId);
          }
        } else {
          const edges = isolatedByCtx.get("__default__");
          if (edges) {
            for (const edge of edges) isolatedEdgeContexts.get(edge)?.delete("__default__");
            isolatedByCtx.delete("__default__");
          }
        }
      }
      const time = event.time_sec ?? event.time;
      if (reactId && time !== void 0 && (action === "enter" || action === "exit")) {
        const context = JSON.stringify([event.session, reactId, event.ctxId]);
        if (action === "enter") {
          starts.set(context, time);
          calculationTimes.delete(reactId);
        } else {
          const start = starts.get(context);
          if (start !== void 0) calculationTimes.set(reactId, time - start);
          starts.delete(context);
        }
      }
      if (reactId && event.value !== void 0 && event.value !== null && (action === "define" || action === "valueChange" || action === "inputChange" || action === "assumeValue")) {
        values.set(reactId, String(event.value).trim());
      }
      const state = reactiveEventState(action, event.error, isSilentCancelEvent(action, event));
      if (state) {
        for (const target of event.invalidated_node_ids ?? [reactId]) {
          if (!target) continue;
          if (state === "cancelled" && sourceNodes.has(target)) continue;
          const resolved = (action === "define" || action === "invalidateEnd") && sourceNodes.has(target) ? "ready" : state;
          if (resolved === "invalidating" || resolved === "invalidated" || resolved === "cancelled") {
            calculationTimes.delete(target);
          }
          const prev = states.get(target);
          if (action === "exit" && resolved === "ready" && (prev === "error" || prev === "cancelled")) continue;
          states.set(target, resolved);
          if (resolved === "cancelled") {
            let cause = event.propagatedFrom;
            if (!cause) {
              for (const up of upstreamByTarget.get(target) ?? []) {
                if (states.get(up) === "cancelled") {
                  cause = up;
                  break;
                }
              }
            }
            cancelledInfo.set(target, {
              origin: !cause,
              cause,
              reason: event.reason ?? (!cause ? "req(FALSE)" : void 0)
            });
          } else {
            cancelledInfo.delete(target);
          }
        }
      }
      if (reactId && action === "freeze") frozen.add(reactId);
      if (reactId && action === "thaw") frozen.delete(reactId);
      if (action === "dependsOnRemove" || action === "dependsOn") {
        const edge = dependencyKey(event);
        if (!edge) continue;
        if (action === "dependsOnRemove") {
          if (event.ctxId !== void 0) {
            isolatedEdgeContexts.get(edge)?.delete(ctxKey);
            persistentEdges.get(edge)?.delete(ctxKey);
          } else if (event.isolate || (isolatedEdgeContexts.get(edge)?.size ?? 0) > 0) {
            isolatedEdgeContexts.get(edge)?.clear();
          } else {
            persistentEdges.get(edge)?.clear();
          }
        } else {
          const isIsolated = Boolean(
            event.isolate || (isolateDepth.get(nodeKey) ?? 0) > 0 || (isolateDepth.get(sessKey) ?? 0) > 0
          );
          if (event.depOnReactId && reactId) {
            addToMapSet(upstreamByTarget, reactId, event.depOnReactId);
          }
          if (isIsolated) {
            addToMapSet(isolatedEdgeContexts, edge, ctxKey);
            addToMapSet(isolatedByCtx, ctxKey, edge);
            if (reactId) addToMapSet(isolatedByTarget, reactId, edge);
          } else {
            addToMapSet(persistentEdges, edge, ctxKey);
          }
        }
      }
    }
    const inactiveEdges = /* @__PURE__ */ new Set();
    const isolatedEdges = /* @__PURE__ */ new Set();
    const persistentActiveEdges = /* @__PURE__ */ new Set();
    for (const edge of allEdges) {
      const hasPersistent = (persistentEdges.get(edge)?.size ?? 0) > 0;
      const hasIsolated = (isolatedEdgeContexts.get(edge)?.size ?? 0) > 0;
      if (hasPersistent) persistentActiveEdges.add(edge);
      if (hasIsolated) isolatedEdges.add(edge);
      if (!hasPersistent && !hasIsolated) inactiveEdges.add(edge);
    }
    const isolatedNodes = /* @__PURE__ */ new Set();
    for (const [id, count] of nodeIsolateCount) {
      if (count > 0) isolatedNodes.add(id);
    }
    for (const id of frozen) states.set(id, "frozen");
    return {
      states,
      inactiveEdges,
      isolatedEdges,
      persistentActiveEdges,
      isolatedNodes,
      calculationTimes,
      values,
      cancelledInfo
    };
  }
  var GENERIC_NAME_TOKENS = /* @__PURE__ */ new Set(["ui", "dl", "modal", "help"]);
  var MIN_GROUP_SIZE = 4;
  function namePrefix(name) {
    const tokens = name.split(/[_.-]/).filter(Boolean);
    while (tokens.length > 1 && GENERIC_NAME_TOKENS.has(tokens[0])) tokens.shift();
    return tokens.length > 1 ? tokens[0] : null;
  }
  function mostCommon(values) {
    const counts = /* @__PURE__ */ new Map();
    let best = null;
    for (const value of values) {
      if (!value) continue;
      const count = (counts.get(value) ?? 0) + 1;
      counts.set(value, count);
      if (best === null || count > counts.get(best)) best = value;
    }
    return best;
  }
  function inferNodeGroups(nodes, edges) {
    const groups = /* @__PURE__ */ new Map();
    const unnamed = [];
    for (const node of nodes) {
      if (node.module) continue;
      const names = [...String(node.label ?? node.id).matchAll(/\b(?:input|output)\$([\w.-]+)/g)];
      const group = mostCommon(names.map((match) => namePrefix(match[1])));
      if (group) groups.set(node.id, group);
      else if (!names.length) unnamed.push(node.id);
    }
    const neighbours = /* @__PURE__ */ new Map();
    for (const { from, to } of edges) {
      neighbours.set(from, [...neighbours.get(from) ?? [], to]);
      neighbours.set(to, [...neighbours.get(to) ?? [], from]);
    }
    const named = new Map(groups);
    for (const id of unnamed) {
      const group = mostCommon((neighbours.get(id) ?? []).map((other) => named.get(other)));
      if (group) groups.set(id, group);
    }
    const sizes = /* @__PURE__ */ new Map();
    groups.forEach((group) => sizes.set(group, (sizes.get(group) ?? 0) + 1));
    groups.forEach((group, id) => {
      if (sizes.get(group) < MIN_GROUP_SIZE) groups.delete(id);
    });
    return groups;
  }
  var squash = (text) => text.replace(/\s+/g, "").replace(/'/g, '"');
  function sourceLocator(sources) {
    const lines = [];
    const byText = /* @__PURE__ */ new Map(), byTarget = /* @__PURE__ */ new Map();
    const add = (map, key, index) => map.set(key, [...map.get(key) ?? [], index]);
    Object.entries(sources).forEach(([file, code]) => String(code).split("\n").forEach((raw, i) => {
      const text = squash(raw);
      if (!text || text.startsWith("#")) return;
      add(byText, text, lines.length);
      const assign = text.search(/<-|=/);
      if (assign > 0) add(byTarget, text.slice(0, assign), lines.length);
      lines.push({ file, line: i + 1, text });
    }));
    const calls = /* @__PURE__ */ new Map();
    const withCall = (name) => {
      if (!calls.has(name)) calls.set(name, lines.flatMap((l, i) => l.text.includes(name) ? [i] : []));
      return calls.get(name);
    };
    return (label) => {
      const [first = "", ...rest] = String(label).split("\n");
      const head = squash(first), call = head.slice(0, head.indexOf("(") + 1);
      const body = rest.map(squash).find((text) => text.length >= 8 && !text.includes("..."));
      let hits;
      if (call && body) {
        hits = (byText.get(body) ?? []).flatMap((i) => {
          for (let up = i - 1; up >= Math.max(0, i - 3); up--) if (lines[up].text.includes(call)) return [up];
          return [];
        });
      } else if (call) {
        hits = withCall(call).filter((i) => lines[i].text.includes(head.replace(/\)$/, "")));
      } else {
        hits = byTarget.get(head) ?? [];
      }
      const found = [...new Set(hits)];
      return found.length === 1 ? { file: lines[found[0]].file, line: lines[found[0]].line } : null;
    };
  }

  // viewer/layout.ts
  var import_dagre = __toESM(require_dagre());
  var RANK_GAP = 110;
  var NODE_GAP = 34;
  var BLOCK_GAP = 70;
  var MAX_COLUMN = 8;
  var MAX_SPLIT = 6;
  var FAN_GAP = 60;
  var PAD = 40;
  var HEAD = 36;
  var LANE = 28;
  function edgeKey(from, to) {
    return from + "\0" + to;
  }
  function layoutGraph(ids, edges, unit, aspect = 1.6, sizeOf = () => unit) {
    const root = new Map(ids.map((id) => [id, id]));
    const find = (id) => {
      let top = id;
      while (root.get(top) !== top) top = root.get(top);
      root.set(id, top);
      return top;
    };
    const inside = edges.filter((e) => root.has(e.from) && root.has(e.to) && e.from !== e.to);
    inside.forEach((e) => root.set(find(e.from), find(e.to)));
    const parts = /* @__PURE__ */ new Map();
    ids.forEach((id) => {
      const key = find(id);
      if (!parts.has(key)) parts.set(key, { ids: [], edges: [] });
      parts.get(key).ids.push(id);
    });
    inside.forEach((e) => parts.get(find(e.from)).edges.push(e));
    const stepX = unit.width + RANK_GAP, stepY = unit.height + NODE_GAP;
    const blocks = [], single = [];
    parts.forEach((part) => {
      const first = part.ids[0];
      if (part.ids.length === 1) {
        const size = sizeOf(first);
        if (size === unit) single.push(first);
        else blocks.push({ ...size, positions: /* @__PURE__ */ new Map([[first, { x: size.width / 2, y: size.height / 2 }]]), routes: /* @__PURE__ */ new Map() });
        return;
      }
      const targets = /* @__PURE__ */ new Map(), origins = /* @__PURE__ */ new Map();
      part.edges.forEach((e) => {
        targets.set(e.from, [...targets.get(e.from) ?? [], e.to]);
        origins.set(e.to, [...origins.get(e.to) ?? [], e.from]);
      });
      const leaves = /* @__PURE__ */ new Map();
      part.ids.forEach((id) => {
        const out = targets.get(id), into = origins.get(id);
        if (out && into || sizeOf(id) !== unit) return;
        const key = (out ? "fan:to:" : "fan:from:") + [...out ?? into].sort().join("\n");
        leaves.set(key, [...leaves.get(key) ?? [], id]);
      });
      const fanOf = /* @__PURE__ */ new Map(), fans = /* @__PURE__ */ new Map();
      leaves.forEach((ids2, key) => {
        if (ids2.length <= MAX_COLUMN) return;
        const columns2 = Math.min(MAX_SPLIT, Math.max(2, Math.ceil(Math.sqrt(ids2.length * 2 * stepY / (unit.width + FAN_GAP)))));
        const rows = Math.ceil(ids2.length / columns2);
        fans.set(key, { ids: ids2, columns: columns2, width: columns2 * (unit.width + FAN_GAP) - FAN_GAP, height: rows * stepY - NODE_GAP });
        ids2.forEach((id) => fanOf.set(id, key));
      });
      const graph = new import_dagre.default.graphlib.Graph().setGraph({ rankdir: "LR", ranksep: RANK_GAP, nodesep: NODE_GAP, edgesep: NODE_GAP / 2 });
      part.ids.forEach((id) => {
        if (!fanOf.has(id)) graph.setNode(id, { ...sizeOf(id) });
      });
      fans.forEach((fan, key) => graph.setNode(key, { width: fan.width, height: fan.height }));
      part.edges.forEach((e) => graph.setEdge(fanOf.get(e.from) ?? e.from, fanOf.get(e.to) ?? e.to, {}));
      import_dagre.default.layout(graph);
      const positions = /* @__PURE__ */ new Map(), lanes = /* @__PURE__ */ new Map();
      part.ids.forEach((id) => {
        if (!fanOf.has(id)) positions.set(id, { x: graph.node(id).x, y: graph.node(id).y });
      });
      fans.forEach((fan, key) => {
        const centre = graph.node(key), left = centre.x - fan.width / 2, top = centre.y - fan.height / 2;
        const out = key.startsWith("fan:to:"), edgeX = out ? left + fan.width : left, side = out ? 1 : -1;
        fan.ids.forEach((id, i) => {
          const column = i % fan.columns, row = Math.floor(i / fan.columns);
          const at = { x: left + unit.width / 2 + column * (unit.width + FAN_GAP), y: top + unit.height / 2 + row * stepY };
          positions.set(id, at);
          const laneY = at.y + stepY / 2;
          lanes.set(id, column === (out ? fan.columns - 1 : 0) ? [] : [
            { x: at.x + side * (unit.width + FAN_GAP) / 2, y: laneY },
            { x: edgeX, y: laneY }
          ]);
        });
      });
      const point = (p) => ({ x: p.x, y: p.y });
      const routes = new Map(part.edges.map((e) => {
        const dagreRoute = graph.edge(fanOf.get(e.from) ?? e.from, fanOf.get(e.to) ?? e.to).points.map(point);
        let points = dagreRoute;
        if (fanOf.has(e.from)) points = [positions.get(e.from), ...lanes.get(e.from), ...points.slice(1)];
        if (fanOf.has(e.to)) points = [...points.slice(0, -1), ...[...lanes.get(e.to)].reverse(), positions.get(e.to)];
        return [edgeKey(e.from, e.to), points];
      }));
      blocks.push({ width: graph.graph().width, height: graph.graph().height, positions, routes });
    });
    const area = blocks.reduce((sum, b) => sum + (b.width + BLOCK_GAP) * (b.height + BLOCK_GAP), single.length * stepX * stepY);
    const limit = Math.max(Math.sqrt(area / aspect), ...blocks.map((b) => b.height), unit.height);
    const layout = { positions: /* @__PURE__ */ new Map(), routes: /* @__PURE__ */ new Map(), width: 0, height: 0 };
    const columns = [];
    const place = (block) => {
      let column = columns.find((c) => c.width >= block.width && c.y + block.height <= limit);
      if (!column) {
        column = { x: layout.width ? layout.width + BLOCK_GAP : 0, width: block.width, y: 0 };
        columns.push(column);
      }
      const { x, y } = column;
      block.positions.forEach((p, id) => layout.positions.set(id, { x: p.x + x, y: p.y + y }));
      block.routes.forEach((points, key) => layout.routes.set(key, points.map((p) => ({ x: p.x + x, y: p.y + y }))));
      layout.width = Math.max(layout.width, x + block.width);
      layout.height = Math.max(layout.height, y + block.height);
      column.y += block.height + BLOCK_GAP;
    };
    blocks.sort((a, b) => b.width - a.width || b.height - a.height).forEach(place);
    if (single.length) {
      const perColumn = Math.max(1, Math.floor((limit + NODE_GAP) / stepY));
      place({
        width: Math.ceil(single.length / perColumn) * stepX - RANK_GAP,
        height: Math.min(single.length, perColumn) * stepY - NODE_GAP,
        positions: new Map(single.map((id, i) => [id, {
          x: unit.width / 2 + Math.floor(i / perColumn) * stepX,
          y: unit.height / 2 + i % perColumn * stepY
        }])),
        routes: /* @__PURE__ */ new Map()
      });
    }
    return layout;
  }
  function layoutBoxes(nodes, edges, unit, aspect = 1.6) {
    const boxOf = new Map(nodes.map((n) => [n.id, n.box]));
    const members = /* @__PURE__ */ new Map();
    nodes.forEach((n) => members.set(n.box, [...members.get(n.box) ?? [], n.id]));
    const known = edges.filter((e) => boxOf.has(e.from) && boxOf.has(e.to) && e.from !== e.to);
    const inner = /* @__PURE__ */ new Map(), sizes = /* @__PURE__ */ new Map();
    members.forEach((ids, name) => {
      if (!name) return;
      const layout = layoutGraph(ids, known.filter((e) => boxOf.get(e.from) === name && boxOf.get(e.to) === name), unit, aspect);
      inner.set(name, layout);
      sizes.set("box:" + name, { width: Math.max(320, layout.width + 2 * PAD), height: layout.height + HEAD + 2 * LANE });
    });
    const outerId = (id) => boxOf.get(id) ? "box:" + boxOf.get(id) : id;
    const outerEdges = /* @__PURE__ */ new Map();
    known.forEach((e) => {
      const from = outerId(e.from), to = outerId(e.to);
      if (from !== to) outerEdges.set(edgeKey(from, to), { from, to });
    });
    const outer = layoutGraph(
      [...members.get("") ?? [], ...sizes.keys()],
      [...outerEdges.values()],
      unit,
      aspect,
      (id) => sizes.get(id) ?? unit
    );
    const result = { positions: /* @__PURE__ */ new Map(), routes: /* @__PURE__ */ new Map(), boxes: /* @__PURE__ */ new Map(), width: outer.width, height: outer.height };
    const origins = /* @__PURE__ */ new Map([["", { x: 0, y: 0 }]]);
    sizes.forEach((size, id) => {
      const centre = outer.positions.get(id), name = id.slice(4);
      const rect = { x: centre.x - size.width / 2, y: centre.y - size.height / 2, ...size };
      result.boxes.set(name, rect);
      origins.set(name, { x: rect.x + PAD, y: rect.y + HEAD + LANE });
    });
    const shifted = (p, box) => ({ x: p.x + origins.get(box).x, y: p.y + origins.get(box).y });
    nodes.forEach((n) => result.positions.set(n.id, shifted((n.box ? inner.get(n.box) : outer).positions.get(n.id), n.box)));
    const throughBox = (id, side) => {
      const name = boxOf.get(id), rect = result.boxes.get(name), layout = inner.get(name);
      const at = result.positions.get(id), local = layout.positions.get(id);
      const edgeX = side > 0 ? rect.x + rect.width : rect.x;
      const columns = [...layout.positions.values()].map((p) => p.x);
      if (local.x === (side > 0 ? Math.max(...columns) : Math.min(...columns))) return [{ x: edgeX, y: at.y }];
      const laneY = local.y < layout.height / 2 ? rect.y + HEAD + LANE / 2 : rect.y + rect.height - LANE / 2;
      return [{ x: at.x + side * (unit.width + RANK_GAP) / 2, y: laneY }, { x: edgeX, y: laneY }];
    };
    known.forEach((e) => {
      const from = result.positions.get(e.from), to = result.positions.get(e.to);
      const start = { x: from.x + unit.width / 2, y: from.y }, end = { x: to.x - unit.width / 2, y: to.y };
      const fromBox = boxOf.get(e.from), toBox = boxOf.get(e.to);
      let points;
      if (fromBox === toBox) {
        const route = (fromBox ? inner.get(fromBox) : outer).routes.get(edgeKey(e.from, e.to)).map((p) => shifted(p, fromBox));
        points = to.x > from.x ? [start, ...route.slice(1, -1), end] : route;
      } else {
        const between = outer.routes.get(edgeKey(outerId(e.from), outerId(e.to))).slice(1, -1);
        points = [
          start,
          ...fromBox ? throughBox(e.from, 1) : [],
          ...between,
          ...toBox ? throughBox(e.to, -1).reverse() : [],
          end
        ];
      }
      result.routes.set(edgeKey(e.from, e.to), points);
    });
    result.boxes.set("", { x: -PAD, y: -HEAD, width: Math.max(320, outer.width + 2 * PAD), height: outer.height + HEAD + PAD });
    return result;
  }

  // viewer/reactlog.ts
  var ICONS = {
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    video: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
    eye: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    zap: '<svg class="inline-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    clock: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    arrowRight: '<svg class="inline-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    warn: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    gear: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    check: '<svg class="inline-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    close: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    flame: '<svg class="inline-icon flame-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--danger, #e66f24);vertical-align:-1px;margin-left:4px;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
  };
  var ALL_ROLES = ["source", "conductor", "effect", "output"];
  var LARGE_GRAPH_NODE_COUNT = 200;
  var PLAY_STEP_MS = 150;
  var currentStep = 0;
  var isPlaying = false;
  var playTimer = null;
  var selectedNodeId = null;
  var focusedNodeId = null;
  var selectedEdge = null;
  var focusedEdge = null;
  var selectedSearchNodeId = null;
  var searchQuery = "";
  var searchRawQuery = "";
  var searchMatchedNodeIds = /* @__PURE__ */ new Set();
  var activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
  var hideClientData = true;
  var changedNodesOnly = false;
  var changedNodeIds = null;
  var unusedNodeIds = /* @__PURE__ */ new Set();
  var showUnused = true;
  var moduleNames = /* @__PURE__ */ new Set();
  var activeBurstIndex = 0;
  var zoomLevel = 1;
  var panOffset = { x: 0, y: 0 };
  var isPanning = false;
  var startPan = { x: 0, y: 0 };
  var maxSessionDuration = 1;
  var timelineStops = [];
  var videoFrameRequest = null;
  var graphSeekTime = null;
  var videoFrameRequestKind = null;
  var isSourceDrawerOpen = false;
  var currentViewMode = "flush";
  var eventListScope = null;
  var selectedStageFilter = null;
  var playbackSpeed = "step";
  var currentTimelineTime = 0;
  var realtimePlayLastTick = null;
  var hasExplicitSession = false;
  var didPan = false;
  var panOrigin = { x: 0, y: 0 };
  var visibleAdjUp = /* @__PURE__ */ new Map();
  var visibleAdjDown = /* @__PURE__ */ new Map();
  var HOVER_DEBOUNCE_MS = 200;
  var hoverDebounceTimer = null;
  var activeHoverTarget = null;
  var nodeIndex = /* @__PURE__ */ new Map();
  var adjUpstream = /* @__PURE__ */ new Map();
  var adjDownstream = /* @__PURE__ */ new Map();
  var actionWaves = [];
  var allBursts = [];
  var executionCounts = /* @__PURE__ */ new Map();
  function getActiveTheme() {
    const currentAttr = document.documentElement.getAttribute("data-theme");
    if (currentAttr === "light" || currentAttr === "dark") return currentAttr;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
    return "dark";
  }
  function updateThemeButton() {
    const btn = document.getElementById("btn-theme-toggle");
    if (!btn) return;
    const isLight = getActiveTheme() === "light";
    btn.innerHTML = isLight ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
    btn.title = isLight ? "Switch to dark mode" : "Switch to light mode";
    btn.setAttribute("aria-label", String(btn.title));
  }
  function toggleTheme() {
    const current = getActiveTheme();
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", String(next));
    try {
      localStorage.setItem("shiny_reactlog_theme", next);
    } catch {
    }
    updateThemeButton();
    renderGraph();
  }
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("shiny_reactlog_theme");
    } catch {
    }
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", String(saved));
    }
    updateThemeButton();
  }
  function buildGraphIndices() {
    nodeIndex.clear();
    adjUpstream.clear();
    adjDownstream.clear();
    executionCounts.clear();
    const nodes = reactlogData.nodes || [];
    const edges = reactlogData.edges || [];
    const events = reactlogData.events || reactlogData.log || [];
    nodes.forEach((n) => {
      nodeIndex.set(n.id, n);
      adjUpstream.set(n.id, /* @__PURE__ */ new Set());
      adjDownstream.set(n.id, /* @__PURE__ */ new Set());
      executionCounts.set(n.id, 0);
    });
    edges.forEach((e) => {
      if (e.isolated) return;
      if (adjDownstream.has(e.from)) adjDownstream.get(e.from).add(e.to);
      if (adjUpstream.has(e.to)) adjUpstream.get(e.to).add(e.from);
    });
    events.forEach((ev) => {
      const nid = ev.node_id || ev.id;
      const act = ev.action || ev.event;
      if (nid && (act === "wouldEvaluate" || act === "outputUpdated" || act === "valueChange" || act === "enter" || act === "exit")) {
        executionCounts.set(nid, (executionCounts.get(nid) || 0) + 1);
      }
    });
    const connected = new Set(edges.flatMap((e) => [e.from, e.to]));
    unusedNodeIds.clear();
    moduleNames.clear();
    nodes.forEach((n) => {
      if (nodeGroup(n)) moduleNames.add(nodeGroup(n).toLowerCase());
    });
    nodes.forEach((n) => {
      if (!connected.has(n.id) && !executionCounts.get(n.id)) unusedNodeIds.add(n.id);
    });
  }
  function linkNodesToSources() {
    const sources = reactlogData.sources || {};
    const files = Object.keys(sources);
    if (!files.length) return;
    const locate = sourceLocator(sources);
    (reactlogData.nodes || []).forEach((n) => {
      if (n.source_file && !Object.prototype.hasOwnProperty.call(sources, n.source_file)) {
        const name = String(n.source_file).replace(/\\/g, "/");
        const matches = files.filter((file) => file.endsWith("/" + name) || name.endsWith("/" + file));
        n.source_file = matches.length === 1 ? matches[0] : void 0;
        if (!n.source_file) n.line = void 0;
      }
      if (Number.isInteger(n.line) && (n.source_file || files.length === 1)) return;
      const found = locate(n.label || "");
      if (found) {
        n.source_file = found.file;
        n.line = found.line;
        n.endLine = void 0;
      }
    });
  }
  function isLargeGraph() {
    return (reactlogData.nodes?.length ?? 0) >= LARGE_GRAPH_NODE_COUNT;
  }
  function nodeGroup(n) {
    return n.module || n.group || "";
  }
  function toggleUnusedNodes() {
    showUnused = !showUnused;
    refreshExploration();
    fitGraph();
  }
  function getUpstreamNodes(nodeId) {
    const ancestors = /* @__PURE__ */ new Set();
    const queue = [nodeId];
    while (queue.length > 0) {
      const curr = queue.shift();
      const parents = adjUpstream.get(curr) || /* @__PURE__ */ new Set();
      for (const p of parents) {
        if (!ancestors.has(p)) {
          ancestors.add(p);
          queue.push(p);
        }
      }
    }
    return ancestors;
  }
  function getDownstreamNodes(nodeId) {
    const descendants = /* @__PURE__ */ new Set();
    const queue = [nodeId];
    while (queue.length > 0) {
      const curr = queue.shift();
      const children = adjDownstream.get(curr) || /* @__PURE__ */ new Set();
      for (const c of children) {
        if (!descendants.has(c)) {
          descendants.add(c);
          queue.push(c);
        }
      }
    }
    return descendants;
  }
  function resolveRepresentativeMembers(repId) {
    if (repId.startsWith("module:")) {
      const modName = repId.slice(7);
      const members = [];
      for (const n of reactlogData.nodes || []) {
        if (nodeGroup(n) === modName) members.push(n.id);
      }
      return members.length ? members : [repId];
    }
    return [repId];
  }
  function collectEdgeFamily(fromRep, toRep) {
    const family = /* @__PURE__ */ new Set();
    for (const fromId of resolveRepresentativeMembers(fromRep)) {
      family.add(fromId);
      getUpstreamNodes(fromId).forEach((ancestorId) => family.add(ancestorId));
    }
    for (const toId of resolveRepresentativeMembers(toRep)) {
      family.add(toId);
      getDownstreamNodes(toId).forEach((descendantId) => family.add(descendantId));
    }
    return family;
  }
  function collectVisibleEdgeFamily(fromRep, toRep) {
    const family = /* @__PURE__ */ new Set([fromRep, toRep]);
    const upQueue = [fromRep];
    const upSeen = /* @__PURE__ */ new Set([fromRep]);
    for (let i = 0; i < upQueue.length; i++) {
      const neighbors = visibleAdjUp.get(upQueue[i]);
      if (!neighbors) continue;
      for (const next of neighbors) {
        if (!upSeen.has(next)) {
          upSeen.add(next);
          family.add(next);
          upQueue.push(next);
        }
      }
    }
    const downQueue = [toRep];
    const downSeen = /* @__PURE__ */ new Set([toRep]);
    for (let i = 0; i < downQueue.length; i++) {
      const neighbors = visibleAdjDown.get(downQueue[i]);
      if (!neighbors) continue;
      for (const next of neighbors) {
        if (!downSeen.has(next)) {
          downSeen.add(next);
          family.add(next);
          downQueue.push(next);
        }
      }
    }
    return family;
  }
  function parseSearchRegex(raw) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("module:") || trimmed.startsWith("id:")) {
      return { regex: null, isExplicitRegex: false, isRegexQuery: false };
    }
    const slashMatch = /^\/(.+)\/([gimsuvy]*)$/.exec(trimmed);
    if (slashMatch) {
      const flags = (slashMatch[2] || "").replace(/g/g, "") || "i";
      try {
        return { regex: new RegExp(slashMatch[1], flags), isExplicitRegex: true, isRegexQuery: true };
      } catch {
        return { regex: null, isExplicitRegex: true, isRegexQuery: true };
      }
    }
    const hasSyntax = /[|*?+()[\]{}\\]/.test(trimmed) || trimmed.startsWith("^") || trimmed.startsWith("^") && trimmed.endsWith("$");
    if (!hasSyntax) {
      return { regex: null, isExplicitRegex: false, isRegexQuery: false };
    }
    try {
      return { regex: new RegExp(trimmed, "i"), isExplicitRegex: false, isRegexQuery: true };
    } catch {
      return { regex: null, isExplicitRegex: false, isRegexQuery: false };
    }
  }
  function findMatchingEdges(query, parsedRegex) {
    const seen = /* @__PURE__ */ new Set();
    const matches = [];
    for (const e of reactlogData.edges || []) {
      const key = edgeKey(e.from, e.to);
      if (seen.has(key)) continue;
      seen.add(key);
      const fromLabel = nodeDisplayName(e.from);
      const toLabel = nodeDisplayName(e.to);
      const candidates = [
        `${fromLabel} -> ${toLabel}`,
        `${fromLabel} → ${toLabel}`,
        `${e.from} -> ${e.to}`,
        `${e.from} ${e.to}`
      ];
      const hit = parsedRegex ? candidates.some((s) => parsedRegex.test(s)) : candidates.some((s) => s.toLowerCase().includes(query));
      if (hit) matches.push({ from: e.from, to: e.to, fromLabel, toLabel });
    }
    return matches;
  }
  function getActiveLineageSet() {
    searchMatchedNodeIds.clear();
    if (!searchQuery) return null;
    if (focusedEdge) {
      const expectedQuery = `${nodeDisplayName(focusedEdge.from)} -> ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
      const expectedAlt = `${nodeDisplayName(focusedEdge.from)} → ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
      if (searchQuery === expectedQuery || searchQuery === expectedAlt) {
        resolveRepresentativeMembers(focusedEdge.from).forEach((id) => searchMatchedNodeIds.add(id));
        resolveRepresentativeMembers(focusedEdge.to).forEach((id) => searchMatchedNodeIds.add(id));
        return collectEdgeFamily(focusedEdge.from, focusedEdge.to);
      }
    }
    const isIdQuery = searchQuery.startsWith("id:");
    const selectedSearchNode = selectedSearchNodeId ? nodeIndex.get(selectedSearchNodeId) : null;
    const focusedNode = focusedNodeId ? nodeIndex.get(focusedNodeId) : null;
    const matchedNode = selectedSearchNode && searchQuery === nodeDisplayName(selectedSearchNode).toLowerCase() ? selectedSearchNode : focusedNode && searchQuery === nodeDisplayName(focusedNode).toLowerCase() ? focusedNode : null;
    const parsed = parseSearchRegex(searchRawQuery || searchQuery);
    const isEdgeQuery = !isIdQuery && !searchQuery.startsWith("module:") && (searchQuery.includes("->") || searchQuery.includes("→"));
    if (!isIdQuery && !matchedNode && !parsed.isRegexQuery && !isEdgeQuery) return null;
    const matchingIds = matchedNode ? [matchedNode.id] : [];
    if (isIdQuery) {
      const needle = searchQuery.slice(3).trim().toLowerCase();
      if (!needle) return null;
      (reactlogData.nodes || []).forEach((n) => {
        const nid = String(n.id || "").toLowerCase();
        const nlabel = String(n.label || "").toLowerCase();
        const nname = String(n.name || "").toLowerCase();
        if (nid === needle || nid.endsWith(":" + needle) || nid.includes(needle) || nlabel === needle || nname === needle) {
          matchingIds.push(n.id);
        }
      });
    } else if (!matchedNode && (parsed.isRegexQuery || isEdgeQuery)) {
      const queryForScore = searchRawQuery || searchQuery;
      if (!isEdgeQuery && (!hideClientData || parsed.isRegexQuery)) {
        for (const n of reactlogData.nodes || []) {
          if (hideClientData && isClientDataNode(n) && (!parsed.regex || !parsed.regex.test(String(n.label || "") + " " + String(n.id || "")))) {
            continue;
          }
          if (Number.isFinite(nodeSearchScore(n, queryForScore))) {
            matchingIds.push(n.id);
          }
        }
      }
      const lineage2 = /* @__PURE__ */ new Set();
      matchingIds.forEach((id) => {
        searchMatchedNodeIds.add(id);
        lineage2.add(id);
        getUpstreamNodes(id).forEach((ancestorId) => lineage2.add(ancestorId));
        getDownstreamNodes(id).forEach((descendantId) => lineage2.add(descendantId));
      });
      if (matchingIds.length === 0 || isEdgeQuery) {
        const edgeMatches = findMatchingEdges(searchQuery, parsed.regex);
        for (const em of edgeMatches) {
          searchMatchedNodeIds.add(em.from);
          searchMatchedNodeIds.add(em.to);
          collectEdgeFamily(em.from, em.to).forEach((id) => lineage2.add(id));
        }
      }
      return lineage2.size > 0 ? lineage2 : null;
    }
    if (matchingIds.length === 0) return null;
    const lineage = new Set(matchingIds);
    matchingIds.forEach((id) => {
      searchMatchedNodeIds.add(id);
      getUpstreamNodes(id).forEach((ancestorId) => lineage.add(ancestorId));
      getDownstreamNodes(id).forEach((descendantId) => lineage.add(descendantId));
    });
    return lineage;
  }
  function syncSearchClearButton() {
    const input = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear");
    if (!clearBtn) return;
    const hasValue = Boolean(input && input.value && input.value.trim() || searchQuery || selectedSearchNodeId || focusedEdge);
    clearBtn.hidden = !hasValue;
  }
  function filterLineageForNode(nodeId) {
    if (!nodeId) return;
    const node = nodeIndex.get(nodeId);
    const filterVal = node ? nodeDisplayName(node) : `id:${nodeId}`;
    focusedEdge = null;
    selectedEdge = null;
    selectedSearchNodeId = nodeId;
    searchRawQuery = filterVal;
    searchQuery = filterVal.toLowerCase();
    document.getElementById("search-input").value = filterVal;
    syncSearchClearButton();
    closeSearchChoices();
    if (node && isClientDataNode(node)) setClientDataVisibility("show");
    if (node && nodeGroup(node)) {
      collapsedModules.delete(nodeGroup(node));
      autoCollapsedGroups.delete(nodeGroup(node));
    }
    if (node && changedNodeIds && !changedNodeIds.has(node.id)) changedNodesOnly = false;
    activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
    selectNode(nodeId);
    fitGraph();
  }
  function filterLineageForEdge(fromRep, toRep) {
    if (!fromRep || !toRep) return;
    const fromLabel = nodeDisplayName(fromRep);
    const toLabel = nodeDisplayName(toRep);
    const filterVal = `${fromLabel} -> ${toLabel}`;
    selectedSearchNodeId = null;
    focusedNodeId = null;
    selectedNodeId = null;
    selectedEdge = null;
    focusedEdge = null;
    focusedEdge = { from: fromRep, to: toRep };
    selectedEdge = { from: fromRep, to: toRep };
    searchRawQuery = filterVal;
    searchQuery = filterVal.toLowerCase();
    document.getElementById("search-input").value = filterVal;
    syncSearchClearButton();
    closeSearchChoices();
    for (const id of [...resolveRepresentativeMembers(fromRep), ...resolveRepresentativeMembers(toRep)]) {
      const node = nodeIndex.get(id);
      if (node && isClientDataNode(node)) setClientDataVisibility("show");
      if (node && nodeGroup(node)) {
        collapsedModules.delete(nodeGroup(node));
        autoCollapsedGroups.delete(nodeGroup(node));
      }
      if (node && changedNodeIds && !changedNodeIds.has(node.id)) changedNodesOnly = false;
    }
    activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
    renderInspector();
    renderGraph();
    updateSourceHighlight();
    updateTraceTimelineScrubber(getCurrentStepTime());
    fitGraph();
  }
  function filterItems(arr, predicate) {
    const out = [];
    for (const item of arr || []) {
      if (predicate(item)) out.push(item);
    }
    return out;
  }
  function cleanName(n) {
    if (!n) return "";
    let s = String(n);
    s = s.replace(/^Observed\s+[^:]*:\s*/i, "");
    s = s.replace(/^click\s+(on\s+)?/i, "");
    s = s.replace(/^(input|output|calc|effect)[:.]/, "");
    s = s.replace(/^(input#|#)/, "");
    s = s.replace(/^(on[,\s]+)/i, "");
    s = s.replace(/^[.#$]/, "");
    s = (s.split("=")[0] || "").trim();
    return s;
  }
  function friendlyNodeName(nodeOrId) {
    if (!nodeOrId) return "";
    const node = typeof nodeIndex !== "undefined" && nodeIndex.get(nodeOrId) || (reactlogData.nodes || []).find((n) => n.id === nodeOrId) || (typeof nodeOrId === "object" ? nodeOrId : null);
    const raw = node ? node.label || node.name || node.id || "" : String(nodeOrId);
    const mod = node ? node.module || "" : "";
    const line = node ? node.line : null;
    const role = node ? node.role || node.type || "" : "";
    let cleanMod = mod;
    if (cleanMod) {
      cleanMod = cleanMod.replace(/_wrapper(-[a-zA-Z0-9_]+)?$/, "").replace(/-[a-zA-Z0-9_]+$/, "");
    }
    const isAnon = raw.includes("<anonymous>");
    const isRawId = /^r\d+$/.test(raw);
    if (isAnon || isRawId) {
      const prefix = role === "conductor" || role === "calc" || raw.includes("calc") ? "calc" : "effect";
      if (cleanMod) return `${prefix} (${cleanMod})`;
      if (line) return `${prefix} (line ${line})`;
      return prefix;
    }
    let s = cleanName(raw);
    s = s.replace(/^(reactive\.effect|reactive\.calc)\s*/, "");
    s = s.replace(/^\.clientdata_output_/, "").replace(/^\.clientdata_/, "").replace(/_hidden$/, "");
    s = s.replace(/^[.#$]/, "");
    const colonParts = s.split(":");
    if (colonParts.length === 2 && colonParts[0] && colonParts[1]) {
      const prefixMod = colonParts[0].trim();
      const name = colonParts[1].trim();
      const displayMod = cleanMod || prefixMod;
      return displayMod ? `${name} (${displayMod})` : name;
    }
    s = s.trim();
    if (cleanMod && !s.endsWith(`(${cleanMod})`)) {
      return `${s} (${cleanMod})`;
    }
    return s || raw;
  }
  function formatHumanValue(val) {
    if (val === null || val === void 0) return "";
    if (typeof val === "string" && val.length > 20) return val.slice(0, 18) + "…";
    return String(val);
  }
  function waveToBurst(w, idx) {
    const inputs = [];
    if (w.trigger_node_id) {
      inputs.push({
        name: nodeDisplayName(w.trigger_node_id),
        nodeId: w.trigger_node_id,
        step: w.start_step,
        isClick: !w.trigger_value,
        details: w.trigger || w.human_action,
        value: w.trigger_value
      });
    }
    const calcs = filterItems(w.inferred_executions || [], (id) => id.startsWith("calc:") || nodeIndex.get(id)?.type === "calc").map((id) => ({ name: nodeDisplayName(id), nodeId: id, step: w.start_step }));
    const outputs = filterItems(w.inferred_executions || [], (id) => id.startsWith("output:") || nodeIndex.get(id)?.type === "output").map((id) => ({ name: nodeDisplayName(id), nodeId: id, step: w.start_step }));
    let shortLabel = w.is_mark ? w.short_label || "" : nodeDisplayName(w.short_label || "");
    if (!shortLabel) {
      if (w.is_init) {
        shortLabel = "Init";
      } else if (w.trigger_node_id) {
        shortLabel = nodeDisplayName(w.trigger_node_id);
      } else if (w.trigger_label) {
        shortLabel = nodeDisplayName(w.trigger_label);
      } else {
        shortLabel = "Action";
      }
    }
    return {
      id: w.action_id || `burst-${idx}`,
      index: w.index !== void 0 ? w.index : idx,
      isInit: Boolean(w.is_init),
      isMark: Boolean(w.is_mark),
      startTime: w.start_time || 0,
      endTime: w.end_time || 0,
      time: w.start_time || 0,
      startStep: w.start_step || 0,
      endStep: w.end_step || 0,
      triggerLabel: w.is_mark ? w.trigger_label || w.trigger || "Action" : nodeDisplayName(w.trigger_label || w.trigger || "Action"),
      shortLabel,
      humanAction: w.is_mark ? w.human_action || w.trigger || "Action" : nodeDisplayName(w.human_action || w.trigger || "Action"),
      triggerNodeId: w.trigger_node_id || "",
      triggerValue: w.trigger_value,
      inputs,
      calcs,
      outputs,
      invalidatedNodes: new Set(w.invalidated_nodes || []),
      inferredExecutions: new Set(w.inferred_executions || []),
      observedExecutions: new Set(w.observed_executions || []),
      observedOutputs: new Set(w.observed_outputs || []),
      totalEvents: w.end_step - w.start_step + 1,
      userChanges: inputs.length,
      details: w.trigger || "Action"
    };
  }
  function buildActionWaves() {
    const events = reactlogData.events || reactlogData.log || [];
    const hasFlushBoundaries = events.some((ev) => (ev.action || ev.event) === "queueEmpty");
    if (!hasFlushBoundaries && reactlogData.action_waves && reactlogData.action_waves.length > 0) {
      const rawWaves = reactlogData.action_waves;
      const coalesced = [];
      for (let i = 0; i < rawWaves.length; i++) {
        const w = rawWaves[i];
        const nextW = rawWaves[i + 1];
        if (nextW && w.trigger && w.trigger.startsWith("Click:") && (w.inferred_executions || []).length === 0 && Math.abs((nextW.start_time || 0) - (w.start_time || 0)) <= 0.05) {
          nextW.human_action = `${w.trigger} → ${nextW.human_action || nextW.trigger}`;
          continue;
        }
        coalesced.push(w);
      }
      const mapped = coalesced.map(waveToBurst);
      allBursts = mapped;
      actionWaves = filterItems(mapped, (w) => !w.isInit);
      return;
    }
    actionWaves = [];
    allBursts = [];
    const nodeMap = /* @__PURE__ */ new Map();
    const lastKnownValues = /* @__PURE__ */ new Map();
    const waveInitialValues = /* @__PURE__ */ new Map();
    (reactlogData.nodes || []).forEach((n) => {
      if (n.id) nodeMap.set(n.id, n);
      if (n.value !== void 0 && n.value !== null) {
        lastKnownValues.set(nodeDisplayName(n), n.value);
      }
    });
    let initWave = null;
    let curWave = null;
    let execDepth = 0;
    const waveNodeName = (nId) => /<anonymous>/.test(nodeMap.get(nId)?.label || "") ? friendlyNodeName(nId) : nodeDisplayName(nId);
    events.forEach((ev, idx) => {
      const evAction = ev.action || ev.event || "";
      if (evAction === "enter") execDepth++;
      if (evAction === "exit") execDepth = Math.max(0, execDepth - 1);
      const isInit = ev.phase === "init" || ["define", "analysisInit", "createContext", "sessionInit"].includes(evAction);
      const t = ev.time_sec !== void 0 ? ev.time_sec : ev.time !== void 0 ? ev.time : 0;
      if (isInit && !hasFlushBoundaries) {
        if (ev.value !== void 0 && ev.value !== null) {
          const initId = ev.node_id || ev.id || "";
          const raw = ((ev.type === "input" || ev.node_type === "input") && !initId.startsWith("input:") ? ev.node_label || ev.label : "") || initId || ev.node_label || ev.label || "";
          const name = nodeDisplayName(raw);
          if (name) lastKnownValues.set(name, ev.value);
        }
        if (!initWave) {
          initWave = {
            id: "burst-init",
            index: 0,
            isInit: true,
            startTime: t,
            endTime: t,
            time: t,
            startStep: idx,
            endStep: idx,
            triggerLabel: "Init",
            shortLabel: "Init",
            humanAction: "Init",
            inputs: [],
            calcs: [],
            outputs: [],
            totalEvents: 0,
            userChanges: 0,
            details: "Application Initialization"
          };
        }
        initWave.endStep = idx;
        initWave.endTime = t;
        initWave.totalEvents++;
        const initType = ev.type || ev.node_type;
        if (evAction === "enter" && (initType === "calc" || initType === "output")) {
          const nId = ev.node_id || ev.id || "";
          const name = waveNodeName(nId);
          const ran = initType === "calc" ? initWave.calcs : initWave.outputs;
          if (name && !ran.some((item) => item.name === name)) {
            ran.push({ name, nodeId: nId, step: idx, details: ev.details });
          }
        }
      } else {
        if (evAction === "userMark") {
          if (!hasFlushBoundaries && ev.mark_wave) {
            const markIdx = actionWaves.length + 1;
            actionWaves.push(waveToBurst({ ...ev.mark_wave, action_id: `mark-${markIdx}`, index: markIdx }, markIdx));
            curWave = null;
          }
          return;
        }
        const nId = ev.node_id || ev.id || "";
        const nNode = nodeMap.get(nId);
        const isInputNode = ev.type === "input" || ev.node_type === "input" || nNode && (nNode.type === "input" || nNode.role === "source");
        const isUserAction = evAction === "inputChange" || evAction === "userClick" || evAction === "userAction" || isInputNode && evAction === "valueChange";
        const raw = (isInputNode && !nId.startsWith("input:") ? ev.node_label || ev.label || nNode && nNode.label : "") || nId || ev.details || nNode && nNode.label || "";
        const inputName = nodeDisplayName(raw);
        const isSameInput = Boolean(curWave && inputName && curWave.inputs.some((item) => item.name === inputName));
        const isNewTrigger = isUserAction && curWave && curWave.inputs.length > 0 && !isSameInput;
        const isExecution = evAction === "enter" || evAction === "recalculate" || evAction === "output" || evAction === "render";
        const isInvalidation = evAction === "invalidate" || evAction === "invalidateStart" || evAction === "propagate" || ev.semantic_state === "invalidated";
        if (!hasFlushBoundaries && !curWave && !isUserAction && !isExecution) {
          return;
        }
        if (!curWave || !hasFlushBoundaries && (t - curWave.startTime > 0.25 || isNewTrigger)) {
          curWave = {
            id: `burst-${actionWaves.length + 1}`,
            index: actionWaves.length + 1,
            isInit,
            recorded: hasFlushBoundaries,
            completed: false,
            startTime: t,
            endTime: t,
            time: t,
            startStep: idx,
            endStep: idx,
            triggerLabel: isInit ? "Init" : "",
            shortLabel: isInit ? "Init" : "",
            humanAction: isInit ? "Init" : "",
            triggerNodeId: "",
            triggerValue: ev.value,
            inputs: [],
            calcs: [],
            outputs: [],
            invalidatedNodes: /* @__PURE__ */ new Set(),
            totalEvents: 0,
            userChanges: 0,
            details: ev.details || evAction
          };
          actionWaves.push(curWave);
        }
        curWave.endStep = idx;
        curWave.endTime = t;
        curWave.totalEvents++;
        if (evAction === "queueEmpty") {
          if (execDepth === 0) {
            curWave.completed = true;
            curWave = null;
          }
          return;
        }
        if (isUserAction || nId.startsWith("input:") || isInputNode) {
          if (isInit) {
            if (inputName && ev.value !== void 0 && ev.value !== null) lastKnownValues.set(inputName, ev.value);
          } else if (!raw.includes("clientdata") && !raw.includes("pixelratio") && !raw.includes("_hidden")) {
            const name = inputName || "input";
            if (!waveInitialValues.has(curWave)) {
              waveInitialValues.set(curWave, new Map(lastKnownValues));
            }
            const waveBaseValues = waveInitialValues.get(curWave);
            const prevVal = waveBaseValues.get(name);
            const newVal = ev.value !== void 0 ? ev.value : null;
            if (newVal !== null) lastKnownValues.set(name, newVal);
            curWave.shortLabel = name;
            curWave.triggerLabel = name;
            curWave.triggerNodeId = nId;
            curWave.triggerValue = newVal;
            if (evAction === "userClick") {
              curWave.humanAction = `Click: ${name}`;
              curWave.shortLabel = `Click: ${name}`;
            } else if (prevVal !== void 0 && newVal !== null && prevVal !== newVal) {
              curWave.humanAction = `${name}: ${formatHumanValue(prevVal)} → ${formatHumanValue(newVal)}`;
            } else if (newVal !== null) {
              curWave.humanAction = `${name}: ${formatHumanValue(newVal)}`;
            } else {
              curWave.humanAction = `${name} changed`;
            }
            const existingInput = curWave.inputs.find((item) => item.name === name);
            if (!existingInput) {
              curWave.inputs.push({ name, nodeId: nId, step: idx, isClick: evAction === "userClick" || evAction === "userAction", details: ev.details, value: ev.value });
              curWave.userChanges++;
            } else {
              existingInput.value = newVal;
            }
          }
        } else if (isExecution && nId && (nId.startsWith("calc:") || nId.startsWith("effect:") || ev.type === "calc" || ev.node_type === "conductor" || nNode && (nNode.type === "calc" || nNode.role === "conductor"))) {
          const name = waveNodeName(nId);
          if (name && !curWave.calcs.some((item) => item.name === name)) {
            curWave.calcs.push({ name, nodeId: nId, step: idx, details: ev.details });
          }
        } else if (isExecution && nId && (nId.startsWith("output:") || ev.type === "output" || ev.node_type === "observer" || nNode && (nNode.type === "output" || nNode.role === "observer"))) {
          const name = waveNodeName(nId);
          if (name && !curWave.outputs.some((item) => item.name === name)) {
            curWave.outputs.push({ name, nodeId: nId, step: idx, details: ev.details });
          }
        } else if (isInvalidation) {
          if (!curWave.invalidatedNodes) curWave.invalidatedNodes = /* @__PURE__ */ new Set();
          if (nId) curWave.invalidatedNodes.add(nId);
          if (Array.isArray(ev.invalidated_node_ids)) {
            ev.invalidated_node_ids.forEach((id) => {
              if (id) curWave.invalidatedNodes.add(id);
            });
          }
        }
      }
    });
    actionWaves = filterItems(actionWaves, (w) => w.completed || w.inputs.length > 0 || w.calcs.length > 0 || w.outputs.length > 0 || w.isMark || !hasFlushBoundaries && w.invalidatedNodes && w.invalidatedNodes.size > 0);
    actionWaves.forEach((w, i) => {
      w.index = i + 1;
      w.id = `burst-${i + 1}`;
      if (!w.triggerLabel) {
        if (w.inputs.length > 0) {
          w.humanAction = `${w.inputs[0].name} changed`;
          w.triggerLabel = w.inputs[0].name;
          w.shortLabel = w.inputs[0].name;
        } else if (w.calcs.length > 0) {
          w.humanAction = `Recalc: ${w.calcs[0].name}`;
          w.triggerLabel = w.calcs[0].name;
          w.shortLabel = w.calcs[0].name;
        } else if (w.outputs.length > 0) {
          w.humanAction = `Render: ${w.outputs[0].name}`;
          w.triggerLabel = w.outputs[0].name;
          w.shortLabel = w.outputs[0].name;
        } else {
          w.humanAction = "Action";
          w.triggerLabel = "Action";
          w.shortLabel = "Action";
        }
      }
    });
    allBursts = (initWave && initWave.totalEvents > 0 ? [initWave] : []).concat(actionWaves);
    actionWaves = filterItems(allBursts, (w) => !w.isInit && !w.isMark);
    if (allBursts.length === 0) {
      allBursts = [{
        id: "burst-init",
        index: 0,
        isInit: true,
        isMark: false,
        startTime: 0,
        endTime: 0,
        time: 0,
        startStep: 0,
        endStep: Math.max(0, (reactlogData.events || []).length - 1),
        triggerLabel: "Init",
        shortLabel: "Init",
        humanAction: "Init",
        triggerNodeId: "",
        triggerValue: null,
        inputs: [],
        calcs: [],
        outputs: [],
        invalidatedNodes: /* @__PURE__ */ new Set(),
        inferredExecutions: /* @__PURE__ */ new Set(),
        observedExecutions: /* @__PURE__ */ new Set(),
        observedOutputs: /* @__PURE__ */ new Set(),
        totalEvents: Math.max(1, (reactlogData.events || []).length),
        userChanges: 0,
        details: "Initial State"
      }];
    }
  }
  function getCurrentStepTime() {
    const events = reactlogData.events || reactlogData.log || [];
    const ev = events[currentStep];
    return ev ? ev.time_sec ?? ev.time ?? 0 : 0;
  }
  function initTraceTimeline() {
    const events = reactlogData.events || reactlogData.log || [];
    const video = document.getElementById("session-video");
    maxSessionDuration = events.reduce((max, ev) => Math.max(max, ev.time_sec ?? ev.time ?? 0), Number.isFinite(video?.duration) ? video.duration : 1);
    document.getElementById("trace-total-time").textContent = formatTime(maxSessionDuration);
    const markers = document.getElementById("trace-markers");
    markers.replaceChildren();
    timelineStops = [];
    let depth = 0;
    events.forEach((ev, step) => {
      const action = ev.action || ev.event || "";
      if (["enter", "execStart"].includes(action)) depth++;
      let outputComplete = action === "outputUpdated" || ev.event === "outputUpdated";
      if (["exit", "execEnd"].includes(action)) {
        depth = Math.max(0, depth - 1);
        outputComplete = depth === 0;
      }
      const kind = isErrorEvent(ev) ? "error" : isCancelledEvent(ev) ? "cancelled" : ["mark", "userMark"].includes(action) ? "mark" : isIdleEvent(ev) ? "idle" : outputComplete ? "output" : null;
      if (!kind) return;
      timelineStops.push({ step, kind });
      const label = kind === "error" ? "Error" : kind === "cancelled" ? "Early return" : kind === "mark" ? "User mark" : kind === "idle" ? "Idle" : "Output calculation";
      const time = formatTime(ev.time_sec ?? ev.time ?? 0);
      const description = kind === "error" || kind === "cancelled" ? formatEventDetails(ev) : kind === "mark" ? ev.node_label || ev.label || ev.details || "" : nodeDisplayName(ev.node_id || ev.id || ev.node_label || ev.label || "");
      const text = `${label} · Step ${step} · ${time}${description ? " · " + description : ""}`;
      const marker = document.createElement("button");
      marker.type = "button";
      marker.tabIndex = -1;
      marker.className = `timeline-marker is-${kind}`;
      marker.dataset.step = step;
      marker.setAttribute("aria-label", String(text));
      marker.title = text;
      const width = Math.min(100, 75 / Math.max(1, events.length - 1));
      marker.style.width = `${width}%`;
      marker.style.left = `${Math.max(0, 100 * step / Math.max(1, events.length - 1) - width)}%`;
      const tooltip = document.getElementById("timeline-tooltip");
      marker.onmouseenter = marker.onfocus = () => {
        tooltip.textContent = text;
        tooltip.hidden = false;
      };
      marker.onmouseleave = marker.onblur = () => {
        tooltip.hidden = true;
      };
      marker.onclick = () => {
        seekTo(step);
      };
      markers.appendChild(marker);
    });
    const track = document.getElementById("trace-track-wrap");
    const seekPointer = (event) => {
      const box = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
      seekTo(Math.round(ratio * Math.max(0, events.length - 1)));
    };
    track.onpointerdown = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      track._dragging = true;
      try {
        track.setPointerCapture(event.pointerId);
      } catch {
      }
      document.getElementById("scrubber-range").focus({ preventScroll: true });
      const marker = event.target.closest(".timeline-marker");
      if (marker) seekTo(Number(marker.dataset.step));
      else seekPointer(event);
    };
    track.onpointermove = (event) => {
      if ((track._dragging || track.hasPointerCapture(event.pointerId)) && event.buttons === 1) {
        document.getElementById("timeline-tooltip").hidden = true;
        seekPointer(event);
      } else if (event.buttons === 0) {
        track._dragging = false;
      }
    };
    track.onpointerup = (event) => {
      track._dragging = false;
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    };
    track.onpointercancel = () => {
      track._dragging = false;
    };
    updateTraceTimelineScrubber(getCurrentStepTime());
  }
  var secondaryTimelineMode = null;
  var secondaryTimelineTarget = null;
  function openSecondaryTimelineForFlush(wave) {
    if (!wave) {
      wave = allBursts.slice().reverse().find((w) => currentStep >= w.startStep) || allBursts[0];
    }
    if (!wave) return;
    secondaryTimelineMode = "flush";
    secondaryTimelineTarget = wave;
    renderSecondaryTimeline();
  }
  function openSecondaryTimelineForNode() {
    openSecondaryTimelineForFlush();
  }
  function toggleSecondaryTimelineForFlush(wave) {
    const bar = document.getElementById("secondary-timeline-bar");
    if (secondaryTimelineMode === "flush" && bar && !bar.hidden) {
      closeSecondaryTimeline();
    } else {
      openSecondaryTimelineForFlush(wave);
    }
  }
  function closeSecondaryTimeline() {
    secondaryTimelineMode = null;
    secondaryTimelineTarget = null;
    const bar = document.getElementById("secondary-timeline-bar");
    if (bar) bar.hidden = true;
  }
  function renderSecondaryTimeline() {
    const bar = document.getElementById("secondary-timeline-bar");
    if (!bar) return;
    if (!secondaryTimelineMode) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    const tag = document.getElementById("secondary-timeline-tag");
    const title = document.getElementById("secondary-timeline-title");
    const meta = document.getElementById("secondary-timeline-meta");
    const chips = document.getElementById("secondary-timeline-chips");
    chips.replaceChildren();
    const events = reactlogData.events || reactlogData.log || [];
    const wave = secondaryTimelineTarget;
    if (!wave) return;
    const waveIndex = allBursts.indexOf(wave);
    const flushNum = waveIndex >= 0 ? waveIndex + 1 : wave.index || 1;
    tag.textContent = `Activity ${flushNum} of ${allBursts.length}`;
    tag.className = "secondary-timeline-tag tag-flush";
    const waveStart = wave.startStep !== void 0 ? wave.startStep : 0;
    const waveEnd = wave.endStep !== void 0 ? wave.endStep : events.length - 1;
    const flushTitle = wave.humanAction || wave.triggerLabel || (wave.isInit ? "Initial render" : `Activity ${flushNum}`);
    title.textContent = flushTitle;
    const invCount = wave.invalidatedNodes ? wave.invalidatedNodes.size : 0;
    const calcCount = wave.calcs ? wave.calcs.length : 0;
    const outCount = wave.outputs ? wave.outputs.length : 0;
    const stepCount = Math.max(1, waveEnd - waveStart + 1);
    meta.textContent = `${stepCount} step${stepCount === 1 ? "" : "s"} · ${invCount} invalidated · ${calcCount} calcs · ${outCount} outputs`;
    const stages = [];
    let triggerStep = waveStart;
    let triggerLabel = wave.humanAction || wave.triggerLabel || (wave.isInit ? "Initial render" : "Trigger");
    for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
      const ev = events[s];
      const act = ev.action || ev.event || "";
      if (ev.phase === "interaction" || act === "inputChange" || act === "userClick" || act === "userAction" || act === "valueChange") {
        triggerStep = s;
        if (!wave.humanAction && (ev.node_id || ev.id || ev.node_label || ev.label)) {
          triggerLabel = friendlyNodeName(ev.node_id || ev.id || ev.node_label || ev.label);
        }
        break;
      }
    }
    stages.push({
      step: triggerStep,
      kind: "Trigger",
      label: triggerLabel,
      fullName: triggerLabel,
      icon: ICONS.zap,
      cssClass: "pill-trigger"
    });
    if (invCount > 0) {
      let invStep = waveStart;
      for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
        const ev = events[s];
        const act = ev.action || ev.event || "";
        if (act === "invalidate" || act === "invalidateStart" || act === "propagate" || ev.semantic_state === "invalidated") {
          invStep = s;
          break;
        }
      }
      const invArray = [...new Set(filterItems(Array.from(wave.invalidatedNodes).map(friendlyNodeName), Boolean))];
      let invLabel;
      if (invArray.length === 1) {
        invLabel = invArray[0];
      } else if (invArray.length <= 2) {
        invLabel = invArray.join(", ");
      } else {
        invLabel = `${invArray.length} nodes`;
      }
      stages.push({
        step: invStep,
        kind: "Invalidated",
        label: invLabel,
        fullName: invArray.join(", "),
        icon: ICONS.warn,
        cssClass: "pill-invalidation"
      });
    }
    if (calcCount > 0) {
      let calcStep = wave.recorded ? null : waveStart;
      for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
        const ev = events[s];
        const act = ev.action || ev.event || "";
        if (act === "exit" && (ev.type === "calc" || ev.node_type === "calc" || ev.node_type === "conductor")) {
          calcStep = s;
        }
      }
      const calcArray = [...new Set(filterItems(wave.calcs.map((c) => friendlyNodeName(c.nodeId || c.name || c.id)), Boolean))];
      let calcLabel;
      if (calcArray.length === 1) {
        calcLabel = calcArray[0];
      } else if (calcArray.length <= 2) {
        calcLabel = calcArray.join(", ");
      } else {
        calcLabel = `${calcArray.length} calcs`;
      }
      if (calcStep !== null) stages.push({
        step: calcStep,
        kind: "Calculated",
        label: calcLabel,
        fullName: calcArray.join(", "),
        icon: ICONS.gear,
        cssClass: "pill-calc"
      });
    }
    if (outCount > 0) {
      let outStep = wave.recorded ? null : waveStart;
      for (let s = waveStart; s <= waveEnd && s < events.length; s++) {
        const ev = events[s];
        const act = ev.action || ev.event || "";
        if (act === "output" || act === "render" || act === "outputUpdated" || act === "exit" && (ev.type === "output" || ev.node_type === "output" || ev.node_type === "observer")) {
          outStep = s;
        }
      }
      const outArray = [...new Set(filterItems(wave.outputs.map((o) => friendlyNodeName(o.nodeId || o.name || o.id)), Boolean))];
      let outLabel;
      if (outArray.length === 1) {
        outLabel = outArray[0];
      } else if (outArray.length <= 2) {
        outLabel = outArray.join(", ");
      } else {
        outLabel = `${outArray.length} outputs`;
      }
      if (outStep !== null) stages.push({
        step: outStep,
        kind: "Rendered",
        label: outLabel,
        fullName: outArray.join(", "),
        icon: ICONS.eye,
        cssClass: "pill-output"
      });
    }
    if (!wave.recorded || wave.completed) {
      stages.push({
        step: waveEnd,
        kind: "Idle",
        label: "Idle",
        fullName: "Update complete / idle",
        icon: ICONS.check,
        cssClass: "pill-idle"
      });
    }
    stages.sort((a, b) => a.step - b.step);
    let activeIndex = 0;
    stages.forEach((stg, i) => {
      if (currentStep >= stg.step) {
        activeIndex = i;
      }
    });
    stages.forEach((stg, i) => {
      if (i > 0) {
        const arrow = document.createElement("span");
        arrow.className = "secondary-stage-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.innerHTML = ICONS.arrowRight;
        chips.appendChild(arrow);
      }
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "secondary-stage-pill " + stg.cssClass + (i === activeIndex ? " is-active" : "");
      pill.dataset.step = stg.step;
      pill.innerHTML = `<span class="stage-icon">${stg.icon}</span><span class="stage-kind">${escapeHTML(stg.kind)}:</span><span class="stage-name" title="${escapeHTML(stg.fullName)}">${escapeHTML(stg.label)}</span>`;
      pill.onclick = (e) => {
        e.stopPropagation();
        seekTo(stg.step);
      };
      chips.appendChild(pill);
    });
  }
  function updateTraceTimelineScrubber(curSec) {
    currentTimelineTime = Number(curSec) || 0;
    document.getElementById("trace-current-time").textContent = formatPreciseTime(curSec);
    const events = reactlogData.events || reactlogData.log || [];
    const curWave = allBursts.slice().reverse().find((w) => currentStep >= w.startStep) || allBursts[0];
    activeBurstIndex = curWave ? allBursts.indexOf(curWave) : 0;
    let flushText = !events.length ? reactlogData.summary || "No recorded activity" : curWave ? curWave.isInit ? "Initial render" : curWave.humanAction || curWave.triggerLabel || "Initial render" : "No recorded activity";
    const ev = events[currentStep];
    const sessionEl = document.getElementById("session-display");
    if (sessionEl) {
      if (hasExplicitSession) {
        sessionEl.hidden = false;
        if (inTestMode) {
          sessionEl.textContent = "(shinytest)";
          sessionEl.removeAttribute("title");
        } else {
          const sess = ev?.session;
          const isGlobal = !sess || sess === "default";
          sessionEl.textContent = isGlobal ? "(Global)" : `Session ${String(sess).slice(0, 8)}…`;
          sessionEl.title = isGlobal ? "Global session" : `Session: ${sess}`;
        }
      } else {
        sessionEl.hidden = true;
      }
    }
    if (curWave?.recorded && !curWave.completed) flushText += " (in progress)";
    if ((ev?.action || ev?.event) === "userMark") flushText = `Mark: ${ev.node_label || ev.label || ev.details || ""}`;
    const statusText = ev ? isIdleEvent(ev) ? "Idle" : ["mark", "userMark"].includes(ev.action || ev.event || "") ? `User mark${ev.details ? " · " + nodeDisplayName(String(ev.details)) : ""}` : formatEventDetails(ev) || ev.action || ev.event || "" : "No events";
    const actionTitle = document.getElementById("action-title");
    actionTitle.textContent = statusText;
    actionTitle.title = `${statusText} · ${flushText}`;
    const range = document.getElementById("scrubber-range");
    const percent = 100 * currentStep / Math.max(1, events.length - 1);
    range.style.setProperty("--progress", `${percent}%`);
    document.getElementById("timeline-playhead").style.left = `calc(${percent}% - ${3 * percent / 100}px)`;
    range.setAttribute("aria-valuetext", `Step ${currentStep} of ${Math.max(0, events.length - 1)}. ${flushText}. ${statusText}`);
    if (secondaryTimelineMode === "flush") {
      if (curWave && curWave !== secondaryTimelineTarget) {
        secondaryTimelineTarget = curWave;
        renderSecondaryTimeline();
      } else {
        const pills = Array.from(document.querySelectorAll(".secondary-stage-pill"));
        let activePill = null;
        pills.forEach((p) => {
          const s = Number(p.dataset.step);
          p.classList.remove("is-active");
          if (currentStep >= s) {
            activePill = p;
          }
        });
        if (activePill) {
          activePill.classList.add("is-active");
        } else if (pills.length > 0) {
          pills[0].classList.add("is-active");
        }
      }
    }
  }
  function nextAction() {
    const events = reactlogData.events || reactlogData.log || [];
    for (let i = currentStep + 1; i < events.length; i++) {
      const ev = events[i];
      const act = ev.action || ev.event || "";
      if (ev.phase === "interaction" && (act === "inputChange" || act === "userClick" || act === "userAction" || act === "outputUpdated" || act === "valueChange")) {
        seekTo(i);
        return;
      }
    }
  }
  function prevAction() {
    const events = reactlogData.events || reactlogData.log || [];
    for (let i = currentStep - 1; i >= 0; i--) {
      const ev = events[i];
      const act = ev.action || ev.event || "";
      if (ev.phase === "interaction" && (act === "inputChange" || act === "userClick" || act === "userAction" || act === "outputUpdated" || act === "valueChange")) {
        seekTo(i);
        return;
      }
    }
    seekTo(0);
  }
  function getCurrentFlushIndex(step = currentStep) {
    if (!allBursts || allBursts.length === 0) return 0;
    for (let i = allBursts.length - 1; i >= 0; i--) {
      if (step >= allBursts[i].startStep) return i;
    }
    return 0;
  }
  function getActiveFlushNodeIds(wave) {
    if (!wave) return /* @__PURE__ */ new Set();
    const set = /* @__PURE__ */ new Set();
    if (wave.isInit && !wave.recorded) {
      const ran = isLargeGraph() ? (reactlogData.events || []).slice(wave.startStep, wave.endStep + 1).filter((ev) => ["enter", "valueChange", "invalidateStart"].includes(ev.action || ev.event)).map((ev) => ev.node_id || ev.id) : [];
      if (ran.length) return new Set(ran);
      (reactlogData.nodes || []).forEach((n) => {
        set.add(n.id);
        set.add(cleanName(n.id));
      });
      return set;
    }
    if (wave.triggerNodeId) {
      set.add(wave.triggerNodeId);
      set.add(cleanName(wave.triggerNodeId));
      (adjDownstream.get(wave.triggerNodeId) || []).forEach((dn) => {
        set.add(dn);
        set.add(cleanName(dn));
      });
    }
    (wave.inputs || []).forEach((i) => {
      if (i.nodeId) {
        set.add(i.nodeId);
        set.add(cleanName(i.nodeId));
        (adjDownstream.get(i.nodeId) || []).forEach((dn) => {
          set.add(dn);
          set.add(cleanName(dn));
        });
      }
      if (i.name) set.add(i.name);
    });
    (wave.calcs || []).forEach((c) => {
      if (c.nodeId) {
        set.add(c.nodeId);
        set.add(cleanName(c.nodeId));
        (adjDownstream.get(c.nodeId) || []).forEach((dn) => {
          set.add(dn);
          set.add(cleanName(dn));
        });
      }
      if (c.name) set.add(c.name);
    });
    (wave.outputs || []).forEach((o) => {
      if (o.nodeId) {
        set.add(o.nodeId);
        set.add(cleanName(o.nodeId));
      }
      if (o.name) set.add(o.name);
    });
    if (wave.invalidatedNodes) {
      wave.invalidatedNodes.forEach((id) => {
        set.add(id);
        set.add(cleanName(id));
      });
    }
    if (wave.inferredExecutions) {
      wave.inferredExecutions.forEach((id) => {
        set.add(id);
        set.add(cleanName(id));
      });
    }
    if (wave.observedExecutions) {
      wave.observedExecutions.forEach((id) => {
        set.add(id);
        set.add(cleanName(id));
      });
    }
    const directIds = new Set(set);
    (reactlogData.edges || []).forEach((e) => {
      if (directIds.has(e.from) || e.from && directIds.has(cleanName(e.from))) {
        set.add(e.to);
        set.add(cleanName(e.to));
      }
      if (directIds.has(e.to) || e.to && directIds.has(cleanName(e.to))) {
        set.add(e.from);
        set.add(cleanName(e.from));
      }
    });
    return set;
  }
  function selectFlush(flushIndex) {
    if (!allBursts || allBursts.length === 0) return;
    const idx = Math.max(0, Math.min(flushIndex, allBursts.length - 1));
    activeBurstIndex = idx;
    const targetBurst = allBursts[idx];
    if (!targetBurst) return;
    const targetStep = targetBurst.inputs && targetBurst.inputs[0] ? targetBurst.inputs[0].step : targetBurst.startStep;
    seekTo(targetStep);
    if (currentViewMode === "flush") fitGraph();
  }
  function isIdleEvent(ev) {
    return ev.event !== "orderingStart" && ["idle", "queueEmpty"].includes(ev.action || ev.event);
  }
  function seekTimelineStop(kind, direction) {
    const stops = direction < 0 ? timelineStops.slice().reverse() : timelineStops;
    const target = stops.find((stop) => stop.kind === kind && (direction < 0 ? stop.step < currentStep : stop.step > currentStep));
    if (target) seekTo(target.step);
  }
  function prevFlush() {
    seekTimelineStop("idle", -1);
  }
  function nextFlush() {
    seekTimelineStop("idle", 1);
  }
  function setViewMode(mode) {
    currentViewMode = mode;
    const activitySelect = document.getElementById("activity-select");
    if (activitySelect) activitySelect.value = mode;
    refreshExploration();
    fitGraph();
  }
  function setPlaybackSpeed(mode) {
    const nextMode = mode === "realtime" ? "realtime" : "step";
    const wasPlaying = isPlaying;
    if (wasPlaying) {
      togglePlay();
    }
    playbackSpeed = nextMode;
    const speedSelect = document.getElementById("playback-speed-select");
    if (speedSelect) speedSelect.value = playbackSpeed;
    if (wasPlaying) {
      togglePlay();
    }
  }
  function filterFlushStage(stage) {
    if (selectedStageFilter === stage) {
      selectedStageFilter = null;
    } else {
      selectedStageFilter = stage;
    }
    document.querySelectorAll(".pipeline-step-item").forEach((el) => {
      el.classList.toggle("is-selected-stage", el.id === `pipe-${selectedStageFilter}`);
    });
    renderGraph();
    fitGraph();
  }
  function toggleCollapseAllModules() {
    toggleSettingsMenu(false);
    const allMods = new Set(filterItems((reactlogData.nodes || []).map(nodeGroup), Boolean));
    if (collapsedModules.size >= allMods.size) {
      collapsedModules.clear();
      autoCollapsedGroups.clear();
    } else {
      allMods.forEach((m) => collapsedModules.add(m));
    }
    renderGraph();
    fitGraph();
  }
  function nodeRoleKey(n) {
    if (n.role === "source" || n.type === "input") return "source";
    if (n.role === "conductor" || n.type === "calc") return "conductor";
    const raw = `${n.type || ""} ${n.label || ""} ${n.id || ""}`.toLowerCase();
    if (n.type === "effect" || raw.includes("reactive.effect") || String(n.id || "").startsWith("effect:")) return "effect";
    return "output";
  }
  function isClientDataNode(n) {
    const raw = `${n.id || ""} ${n.label || ""} ${n.name || ""}`.toLowerCase();
    return raw.includes(".clientdata_") || raw.includes("clientdata") || raw.includes("pixelratio");
  }
  function syncRoleFilterButtons() {
    document.querySelectorAll(".legend-role-btn").forEach((btn) => {
      const role = btn.getAttribute("data-role");
      const active = activeRoles.has(role);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }
  function toggleRoleFilter(role) {
    if (activeRoles.has(role)) {
      activeRoles.delete(role);
    } else {
      activeRoles.add(role);
    }
    if (activeRoles.has("effect") || activeRoles.has("output")) activeRoles.add("observer");
    else activeRoles.delete("observer");
    syncRoleFilterButtons();
    refreshExploration();
    fitGraph();
  }
  function findChangedNodes() {
    const events = reactlogData.events || reactlogData.log || [];
    const boundary = events.findIndex((ev) => (ev.action || ev.event) === "queueEmpty");
    if (boundary < 0) return null;
    const values = /* @__PURE__ */ new Map(), changed = /* @__PURE__ */ new Set();
    events.forEach((ev, index) => {
      const action = ev.action || ev.event;
      const id = ev.node_id || ev.reactId || ev.id;
      if (!id || ev.provenance === "inferred") return;
      if (ev.provenance === "observed" && (action === "enter" || ev.event === "outputUpdated")) {
        changed.add(id);
        return;
      }
      if (!["valueChange", "inputChange"].includes(action)) return;
      const value = JSON.stringify(ev.value);
      if (values.has(id) ? values.get(id) !== value : index > boundary) changed.add(id);
      values.set(id, value);
    });
    return changed;
  }
  function toggleChangedNodes() {
    changedNodesOnly = !changedNodesOnly;
    refreshExploration();
    fitGraph();
  }
  function setClientDataVisibility(mode) {
    hideClientData = mode === "hide";
    const clientSelect = document.getElementById("clientdata-select");
    if (clientSelect) clientSelect.value = hideClientData ? "hide" : "show";
    refreshExploration();
    fitGraph();
  }
  function toggleClientData() {
    setClientDataVisibility(hideClientData ? "show" : "hide");
  }
  function updateFlushUI() {
    if (!allBursts || allBursts.length === 0) return;
    const curIdx = getCurrentFlushIndex();
    const curWave = allBursts[curIdx] || allBursts[0];
    if (!curWave) return;
    const invCount = curWave.invalidatedNodes ? curWave.invalidatedNodes.size : 0;
    const calcCount = curWave.calcs ? curWave.calcs.length : 0;
    const outCount = curWave.outputs ? curWave.outputs.length : 0;
    const cardTitle = document.getElementById("flush-card-title");
    if (cardTitle) {
      cardTitle.textContent = `Activity ${curIdx + 1}: ${curWave.isInit ? "Initialization" : curWave.shortLabel || "Action"}`;
    }
    const cardTime = document.getElementById("flush-card-time");
    if (cardTime) {
      const dur = Math.max(0, curWave.endTime - curWave.startTime);
      cardTime.textContent = `${formatTime(curWave.startTime)} (${formatDuration(dur)})`;
    }
    const cardTrigger = document.getElementById("flush-card-trigger");
    if (cardTrigger) {
      cardTrigger.textContent = curWave.humanAction || curWave.triggerLabel || (curWave.isInit ? "Application Initialization" : "Action");
    }
    const cardInv = document.getElementById("flush-card-invalidated");
    if (cardInv) cardInv.textContent = `${invCount} nodes marked dirty`;
    const cardCalcs = document.getElementById("flush-card-calcs");
    if (cardCalcs) cardCalcs.textContent = `${calcCount} calcs re-evaluated`;
    const cardOuts = document.getElementById("flush-card-outputs");
    if (cardOuts) cardOuts.textContent = `Outputs that ran: ${outCount}`;
    const execOrder = document.getElementById("flush-execution-order");
    if (execOrder) {
      execOrder.innerHTML = "";
      const sequence = [];
      if (curWave.inputs) curWave.inputs.forEach((i) => sequence.push({ role: "source", nodeId: i.nodeId, name: i.name || i.nodeId, label: "Trigger Input" }));
      if (curWave.calcs) curWave.calcs.forEach((c) => sequence.push({ role: "conductor", nodeId: c.nodeId, name: c.name || c.nodeId, label: "Calc" }));
      if (curWave.outputs) curWave.outputs.forEach((o) => sequence.push({ role: "observer", nodeId: o.nodeId, name: o.name || o.nodeId, label: "Output" }));
      sequence.slice(0, 12).forEach((item, sIdx) => {
        const row = document.createElement("div");
        row.className = "flush-order-item";
        const roleColor = item.role === "source" ? "var(--source)" : item.role === "conductor" ? "var(--calc)" : "var(--output)";
        row.innerHTML = `<span class="flush-order-idx">${sIdx + 1}.</span><span class="flush-order-role" style="background:${roleColor}"></span><span style="font-weight:700;">${nodeLabelHTML(nodeIndex.get(item.nodeId) || { label: item.name })}</span><span style="color:var(--text-muted);font-size:0.6rem;margin-left:auto;">${item.label}</span>`;
        row.onclick = () => {
          const matching = nodeIndex.get(item.nodeId) || (reactlogData.nodes || []).find((n) => nodeDisplayName(n) === item.name);
          if (matching) selectNode(matching.id);
        };
        execOrder.appendChild(row);
      });
      if (sequence.length > 12) {
        const more = document.createElement("div");
        more.style.cssText = "color:var(--text-muted);font-size:0.62rem;font-style:italic;padding-left:18px;";
        more.textContent = `+ ${sequence.length - 12} more steps in cascade`;
        execOrder.appendChild(more);
      }
    }
  }
  function getScopedNodes(step = currentStep) {
    const lineage = getActiveLineageSet();
    const wave = allBursts[getCurrentFlushIndex(step)] || allBursts[0];
    const active = currentViewMode === "flush" && !focusedNodeId && !focusedEdge && wave ? getActiveFlushNodeIds(wave) : null;
    return filterItems(reactlogData.nodes || [], (n) => {
      const roleKey = nodeRoleKey(n);
      if (lineage ? !lineage.has(n.id) : !activeRoles.has(roleKey) || !activeRoles.has(n.role) || searchQuery && !Number.isFinite(nodeSearchScore(n, searchRawQuery || searchQuery))) return false;
      if (hideClientData && isClientDataNode(n) && !searchMatchedNodeIds.has(n.id) && n.id !== selectedSearchNodeId) return false;
      if (!showUnused && !searchQuery && unusedNodeIds.has(n.id)) return false;
      if (changedNodesOnly && changedNodeIds && !changedNodeIds.has(n.id)) return false;
      if (active && !active.has(n.id) && !active.has(cleanName(n.id))) return false;
      if (selectedStageFilter && wave) {
        const members = selectedStageFilter === "invalidated" ? wave.invalidatedNodes || /* @__PURE__ */ new Set() : new Set((selectedStageFilter === "calcs" ? wave.calcs || [] : wave.outputs || []).map((x) => x.nodeId || x.name));
        if (!members.has(n.id) && !members.has(cleanName(n.id))) return false;
      }
      return true;
    });
  }
  function refreshExploration() {
    renderGraph();
  }
  function updateFilterState(nodes) {
    document.getElementById("filter-node-count").textContent = `${nodes.length} of ${(reactlogData.nodes || []).length} nodes`;
    const unusedBtn = document.getElementById("btn-unused-nodes");
    unusedBtn.hidden = !isLargeGraph() || !unusedNodeIds.size || unusedNodeIds.size === (reactlogData.nodes || []).length;
    unusedBtn.textContent = showUnused ? `Hide ${unusedNodeIds.size} unused` : `${unusedNodeIds.size} unused hidden`;
    unusedBtn.setAttribute("aria-pressed", String(!showUnused));
    syncSearchClearButton();
    const clientSelect = document.getElementById("clientdata-select");
    if (clientSelect) clientSelect.value = hideClientData ? "hide" : "show";
    const activitySelect = document.getElementById("activity-select");
    if (activitySelect) activitySelect.value = currentViewMode;
    const speedSelect = document.getElementById("playback-speed-select");
    if (speedSelect) speedSelect.value = playbackSpeed;
    syncRoleFilterButtons();
    const chips = document.getElementById("active-filters");
    chips.replaceChildren();
    const add = (kind, label, clear) => {
      const button = document.createElement("button");
      button.className = "btn mini";
      button.type = "button";
      button.textContent = label + " ×";
      button.setAttribute("aria-label", `Remove ${kind} filter`);
      button.onclick = () => {
        clear();
        refreshExploration();
      };
      chips.appendChild(button);
    };
    if (selectedStageFilter) add("stage", selectedStageFilter, () => {
      selectedStageFilter = null;
    });
    if (ALL_ROLES.some((r) => !activeRoles.has(r))) add("role", "Role filter", () => {
      activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
    });
    document.querySelectorAll(".pipeline-step-item").forEach((el) => el.classList.toggle("is-selected-stage", el.id === `pipe-${selectedStageFilter}`));
    renderEventList();
  }
  var replayTrace;
  var cachedReplayTrace = null;
  var cachedReplayStep = -2;
  var cachedReplayResult = null;
  var nodeDefinitionSteps = /* @__PURE__ */ new Map();
  var hiddenIsolateRemoveSteps = /* @__PURE__ */ new Set();
  function init() {
    if (Array.isArray(reactlogData) || reactlogData && (!reactlogData.nodes || !reactlogData.events)) {
      reactlogData = normalizeReactlogData(reactlogData);
    }
    replayTrace = traceForReplay(reactlogData);
    cachedReplayTrace = null;
    cachedReplayStep = -2;
    cachedReplayResult = null;
    nodeDefinitionSteps.clear();
    hiddenIsolateRemoveSteps.clear();
    const isoInvalDepth = /* @__PURE__ */ new Map();
    replayTrace.log.forEach((entry, step) => {
      const { action, reactId } = entry;
      if (action === "define" && reactId && !nodeDefinitionSteps.has(reactId)) {
        nodeDefinitionSteps.set(reactId, step);
      }
      const isoKey = JSON.stringify([entry.session ?? null, reactId ?? null, entry.ctxId ?? null]);
      if (action === "isolateInvalidateStart") {
        isoInvalDepth.set(isoKey, (isoInvalDepth.get(isoKey) ?? 0) + 1);
      } else if (action === "isolateInvalidateEnd") {
        isoInvalDepth.set(isoKey, Math.max(0, (isoInvalDepth.get(isoKey) ?? 0) - 1));
      } else if (action === "dependsOnRemove" && (isoInvalDepth.get(isoKey) ?? 0) > 0) {
        hiddenIsolateRemoveSteps.add(step);
      }
    });
    const sessions = new Set(
      (reactlogData.events || reactlogData.log || []).map((ev) => ev?.session).filter((s) => s !== void 0 && s !== null && s !== "" && s !== "default")
    );
    hasExplicitSession = sessions.size > 0;
    initTheme();
    const large = isLargeGraph();
    autoCollapsedGroups.clear();
    if (large) {
      hideClientData = false;
      document.querySelector("#clientdata-select").value = "show";
      toggleRecording(false);
      const groups = inferNodeGroups(reactlogData.nodes || [], reactlogData.edges || []);
      (reactlogData.nodes || []).forEach((n) => {
        const group = groups.get(n.id);
        if (group) {
          n.group = group;
          autoCollapsedGroups.add(group);
        }
      });
    }
    linkNodesToSources();
    buildGraphIndices();
    showUnused = !large || unusedNodeIds.size === (reactlogData.nodes?.length ?? 0);
    buildActionWaves();
    changedNodeIds = findChangedNodes();
    const events = reactlogData.events || reactlogData.log || [];
    const scrubber = document.getElementById("scrubber-range");
    scrubber.max = Math.max(0, events.length - 1);
    showSourceFile(reactlogData.entry_file || Object.keys(reactlogData.sources || {})[0]);
    document.getElementById("source-tab").hidden = !rawAppSource && !Object.keys(reactlogData.sources || {}).length;
    initTraceTimeline();
    const availableKeys = new Set(timelineStops.map(({ kind }) => kind));
    if (reactlogData.edges?.some((edge) => edge.isolated) || replayTrace.log.some((entry) => entry.action === "isolateEnter" || entry.isolate)) {
      availableKeys.add("isolated");
    }
    if (replayTrace.log.some((entry) => isSilentCancelEvent(entry.action, entry))) {
      availableKeys.add("cancelled");
    }
    document.querySelectorAll("[data-trace-key]").forEach((key) => {
      key.hidden = !availableKeys.has(key.dataset.traceKey ?? "");
    });
    const lastMark = timelineStops.filter(({ kind }) => kind === "mark").at(-1);
    const firstIdle = timelineStops.find(({ kind }) => kind === "idle");
    currentViewMode = "highlight";
    toggleInspector(false);
    seekTo(lastMark?.step ?? firstIdle?.step ?? 0);
    fitGraph();
  }
  var reactiveStateColors = {
    ghost: "var(--state-ghost)",
    ready: "var(--state-ready)",
    calculating: "var(--state-calculating)",
    invalidating: "var(--state-invalidating)",
    invalidated: "var(--state-invalidated)",
    frozen: "var(--state-frozen)",
    error: "var(--state-error)",
    cancelled: "var(--state-cancelled)"
  };
  function isErrorEvent(ev) {
    return ev && (typeof ev.error === "string" || (ev.action || ev.event) === "outputError");
  }
  function isCancelledEvent(ev) {
    return Boolean(ev && isSilentCancelEvent(ev.action || ev.event, ev));
  }
  function graphStateAtStep() {
    if (cachedReplayTrace !== replayTrace || cachedReplayStep !== currentStep || !cachedReplayResult) {
      cachedReplayTrace = replayTrace;
      cachedReplayStep = currentStep;
      cachedReplayResult = replayGraph(replayTrace, currentStep);
    }
    return cachedReplayResult;
  }
  function nodeKind(n) {
    if (n.type === "module") return { label: "Module", color: "var(--effect)", lightColor: "#944472", darkColor: "#cc79a7", shape: "M3.2 0.8H11.2V8.8H9.6V2.4H3.2V0.8ZM0.8 3.2H8.8V11.2H0.8V3.2ZM2.6 5V9.4H7V5H2.6Z", verb: "run" };
    if (n.render_type === "plot" || n.render_type === "image") return { label: "Plot", color: "var(--output)", lightColor: "#006b4e", darkColor: "#2eb890", shape: "M0.8 1H11.2V11H0.8L3.8 6ZM5.2 4.4H8.4V7.6H5.2Z", verb: "render" };
    if (n.role === "source" || n.type === "input") return { label: "Input", color: "var(--source)", lightColor: "#005a9c", darkColor: "#56b4e9", shape: "M0.8 1H8.2L11.2 6L8.2 11H0.8Z", verb: "change" };
    if (n.role === "conductor" || n.type === "calc") return { label: "Reactive Calc", color: "var(--calc)", lightColor: "#8a5600", darkColor: "#e69f00", shape: "M0.8 1H8.2L11.2 6L8.2 11H0.8L3.8 6Z", verb: "run" };
    if (n.type === "effect") return { label: /^observe/i.test(String(n.label || "")) ? "Observer" : "Effect", color: "var(--effect)", lightColor: "#944472", darkColor: "#cc79a7", shape: "M6 1.2L11.2 10.8H0.8Z", verb: "trigger" };
    return { label: "Output", color: "var(--output)", lightColor: "#006b4e", darkColor: "#2eb890", shape: "M0.8 1H11.2V11H0.8L3.8 6Z", verb: "render" };
  }
  function toggleInspector(forceState) {
    const sidebar = document.getElementById("sidebar");
    const shouldOpen = forceState !== void 0 ? Boolean(forceState) : sidebar.hidden;
    sidebar.hidden = !shouldOpen;
    const mainView = document.getElementById("main-view");
    if (mainView) mainView.classList.toggle("is-inspector-open", shouldOpen);
    const inspectBtn = document.getElementById("btn-inspect-selection");
    if (inspectBtn) inspectBtn.hidden = !focusedNodeId && !selectedEdge || shouldOpen;
    for (const id of ["btn-toggle-inspector", "btn-toggle-inspector-bottom"]) {
      const button = document.getElementById(id);
      button.classList.toggle("is-active", shouldOpen);
      button.setAttribute("aria-expanded", String(shouldOpen));
    }
  }
  function closeSidebarAndClearSelection() {
    clearNodeSelection();
    toggleInspector(false);
  }
  function toggleSettingsMenu(forceState) {
    const menu = document.getElementById("settings-menu");
    const btn = document.getElementById("btn-settings");
    if (!menu || !btn) return;
    const shouldOpen = forceState !== void 0 ? Boolean(forceState) : menu.hidden;
    menu.hidden = !shouldOpen;
    btn.setAttribute("aria-expanded", String(shouldOpen));
    btn.classList.toggle("is-active", shouldOpen);
  }
  function renderRawJsonPanel() {
    const panel = document.getElementById("raw-json-panel");
    const body = document.getElementById("raw-json-body");
    const meta = document.getElementById("raw-json-meta");
    if (!panel || panel.hidden || !body) return;
    const events = reactlogData.events || reactlogData.log || [];
    const ev = events[currentStep];
    if (meta) {
      if (ev) {
        const tSec = ev.time_sec !== void 0 ? ev.time_sec : ev.time;
        const parts = [`Step ${currentStep}`];
        if (tSec !== void 0) parts.push(formatPreciseTime(tSec));
        if (hasExplicitSession) {
          const isGlobal = !ev.session || ev.session === "default";
          parts.push(inTestMode ? "(shinytest)" : isGlobal ? "(Global)" : `Session ${String(ev.session).slice(0, 8)}…`);
        }
        meta.textContent = parts.join(" · ");
      } else {
        meta.textContent = "Log entry";
      }
    }
    body.textContent = JSON.stringify(ev ?? {}, null, 2);
  }
  function toggleRawJsonPanel(forceState) {
    const panel = document.getElementById("raw-json-panel");
    const btn = document.getElementById("btn-raw-json");
    if (!panel || !btn) return;
    const shouldOpen = forceState !== void 0 ? Boolean(forceState) : Boolean(panel.hidden);
    panel.hidden = !shouldOpen;
    btn.setAttribute("aria-expanded", String(shouldOpen));
    btn.classList.toggle("is-active", shouldOpen);
    if (shouldOpen) renderRawJsonPanel();
  }
  function showSidebarPanel(panelName) {
    toggleInspector(true);
    for (const name of ["timeline", "source"]) {
      document.getElementById(`${name}-panel`).hidden = name !== panelName;
    }
    document.getElementById("source-tab").setAttribute("aria-selected", String(panelName === "source"));
    document.getElementById("detail-panel-title").textContent = panelName === "source" ? "App code" : "Node details";
    if (panelName === "source") updateSourceHighlight();
  }
  function toggleRecording(forceState) {
    const panel = document.getElementById("video-panel");
    if (!panel) return;
    panel.hidden = forceState !== void 0 ? !forceState : !panel.hidden;
    document.getElementById("video-tab").setAttribute("aria-expanded", String(!panel.hidden));
  }
  function escapeHTML(str) {
    if (str === null || str === void 0) return "";
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  var inTestMode = new URLSearchParams(window.location?.search).get("test") === "1";
  function formatDuration(seconds) {
    return inTestMode ? "(shinytest)" : `${Math.round(seconds * 1e3)}ms`;
  }
  function formatTime(sec) {
    if (inTestMode) return "(shinytest)";
    if (sec === void 0 || sec === null) return "";
    const s = Number(sec);
    const mins = Math.floor(s / 60);
    const rem = (s % 60).toFixed(1);
    return `${mins > 0 ? mins + "m " : ""}${rem}s`;
  }
  function formatPreciseTime(sec) {
    if (inTestMode) return "(shinytest)";
    if (sec === void 0 || sec === null) return "";
    return `${Number(sec).toFixed(4)}s`;
  }
  function nodeDisplayName(value) {
    if (typeof value === "string") {
      const map = typeof nodeIndex !== "undefined" ? nodeIndex : null;
      const node = map ? map.get(value) : null;
      if (node) return nodeDisplayName(node);
      const action = value.match(/^(Recalc: |Render: |Click: )(.+)$/);
      if (action && map && map.has(action[2])) return action[1] + nodeDisplayName(map.get(action[2]));
      if (map && value.includes("'")) {
        return value.replace(
          /'([^']+)'/g,
          (match, token) => map.has(token) ? `'${nodeDisplayName(map.get(token))}'` : match
        );
      }
      return value;
    }
    return String(value?.label || value?.name || value?.id || "");
  }
  function formatEventDetails(ev) {
    if (!ev) return "";
    const act = ev.action || ev.event || "";
    if (isErrorEvent(ev)) {
      const node = nodeDisplayName(ev.node_id || ev.reactId || ev.id || ev.node_label || ev.label || "");
      return `${node ? node + " failed" : "Execution failed"}${ev.error ? ": " + ev.error : ""}`;
    }
    if (isCancelledEvent(ev)) {
      const node = nodeDisplayName(ev.node_id || ev.reactId || ev.id || ev.node_label || ev.label || "");
      return `Early return in '${node || "node"}': ${ev.reason || "req(FALSE)"}`;
    }
    if (ev.details) return nodeDisplayName(String(ev.details));
    const nid = ev.node_id || ev.reactId || ev.id || "";
    const lbl = nodeDisplayName(nid || ev.node_label || ev.label || "");
    const fromId = ev.edge_from || ev.depOnReactId || ev.dependsOn || "";
    const toId = ev.edge_to || nid || "";
    if (act === "dependsOn" && (fromId || toId)) {
      return `Dependency: '${nodeDisplayName(fromId)}' used by '${nodeDisplayName(toId || lbl)}'`;
    }
    if (act === "dependsOnRemove" && (fromId || toId)) {
      return `Removed dependency: '${nodeDisplayName(fromId)}' used by '${nodeDisplayName(toId || lbl)}'`;
    }
    if (act === "define" && lbl) return `Defined reactive node '${lbl}'`;
    if ((act === "invalidate" || act === "invalidateEnd") && lbl) return `Invalidated '${lbl}'`;
    if (act === "invalidateStart" && lbl) return `Invalidating '${lbl}'`;
    if ((act === "valueChange" || act === "inputChange") && lbl) {
      return ev.value !== void 0 && ev.value !== null ? `Value change for '${lbl}': ${ev.value}` : `Value change for '${lbl}'`;
    }
    if ((act === "enter" || act === "wouldEvaluate") && lbl) return `Evaluating '${lbl}'`;
    if ((act === "exit" || act === "ordered") && lbl) return `Completed evaluation of '${lbl}'`;
    if (act === "isolateEnter" && lbl) return `Entering isolate() in '${lbl}'`;
    if (act === "isolateExit" && lbl) return `Exiting isolate() in '${lbl}'`;
    if (act === "freeze" && lbl) return `Froze '${lbl}'`;
    if (act === "thaw" && lbl) return `Thawed '${lbl}'`;
    return lbl ? `Event '${act}' on '${lbl}'` : act;
  }
  function nodeLabelHTML(node, svg = false, maxChars = Infinity) {
    const label = nodeDisplayName(node), moduleName = String(node.module || "");
    let parts = [{ text: label, module: false }];
    if (moduleName) {
      const start = label.indexOf(moduleName);
      parts = start < 0 ? [{ text: moduleName, module: true }, { text: " · " + label, module: false }] : [{ text: label.slice(0, start), module: false }, { text: moduleName, module: true }, { text: label.slice(start + moduleName.length), module: false }];
    }
    const length = parts.reduce((total, part) => total + part.text.length, 0);
    let remaining = length > maxChars ? maxChars - 1 : length;
    const tag = svg ? "tspan" : "span";
    const result = parts.map((part) => {
      const text = part.text.slice(0, remaining);
      remaining -= text.length;
      return part.module && text ? "<" + tag + ' class="module-name">' + escapeHTML(text) + "</" + tag + ">" : escapeHTML(text);
    }).join("");
    return result + (length > maxChars ? "…" : "");
  }
  function graphNodeLabel(node) {
    if (node.type === "module") return nodeLabelHTML(node, true, 28);
    let label = nodeDisplayName(node);
    if (node.module) {
      const [, prefix = "", name = label] = label.match(/^(input[.]|(?:output|calc|effect|reactive)[: ])(.+)$/) || [];
      const namespace = [node.module + "-", node.module + ":"].find((value) => name.startsWith(value));
      if (namespace) label = prefix + name.slice(namespace.length);
    }
    const characters = Array.from(label);
    return escapeHTML(characters.length > 28 ? characters.slice(0, 25).join("") + "..." : label);
  }
  function renderEventList() {
    const list = document.getElementById("event-list");
    if (!list) return;
    const events = reactlogData.events || reactlogData.log || [];
    const scopedIds = new Set(getScopedNodes().map((n) => n.id));
    const scope = JSON.stringify([searchQuery, selectedStageFilter, currentViewMode, [...scopedIds]]);
    if (eventListScope === scope) return;
    eventListScope = scope;
    list.innerHTML = "";
    let visiblePhase = null;
    const filtered = searchQuery || selectedStageFilter || currentViewMode === "flush";
    events.forEach((ev, idx) => {
      const eventIds = filterItems([ev.node_id || ev.id, ev.edge_from, ev.edge_to], Boolean);
      if (filtered && eventIds.length && !eventIds.some((id) => scopedIds.has(id))) return;
      const eventPhase = ev.phase || "interaction";
      if (eventPhase !== visiblePhase) {
        const phaseLabel = document.createElement("h2");
        phaseLabel.className = "event-phase-label";
        phaseLabel.textContent = eventPhase === "init" ? "Initialization" : "Recorded actions";
        list.appendChild(phaseLabel);
        visiblePhase = eventPhase;
      }
      const item = document.createElement("button");
      item.type = "button";
      item.className = "event-item" + (idx === currentStep ? " is-current" : "");
      item.setAttribute("data-step", String(idx));
      const nodeId = ev.node_id || ev.id || "";
      const evName = nodeIndex.has(nodeId) ? nodeDisplayName(nodeIndex.get(nodeId)) : nodeDisplayName(ev.node_label || ev.label || ev.event || ev.action);
      const evDetails = formatEventDetails(ev);
      if (nodeId.startsWith("input:")) item.classList.add("kind-input");
      else if (nodeId.startsWith("calc:")) item.classList.add("kind-calc");
      else if (nodeId.startsWith("output:")) item.classList.add("kind-output");
      else if (nodeId.startsWith("effect:")) item.classList.add("kind-effect");
      item.setAttribute("aria-label", `Step ${idx}: ${evName}. ${evDetails}`);
      item.onclick = () => seekTo(idx);
      const header = document.createElement("div");
      header.className = "event-header";
      const nameWrap = document.createElement("div");
      nameWrap.className = "event-name-wrap";
      const stepSpan = document.createElement("span");
      stepSpan.className = "event-step";
      stepSpan.textContent = `#${idx}`;
      const nameSpan = document.createElement("span");
      nameSpan.className = "event-name";
      nameSpan.innerHTML = nodeIndex.has(nodeId) ? nodeLabelHTML(nodeIndex.get(nodeId)) : escapeHTML(evName);
      nameWrap.appendChild(stepSpan);
      nameWrap.appendChild(nameSpan);
      const badgesWrap = document.createElement("div");
      badgesWrap.className = "event-badges";
      const tVal = ev.time_sec !== void 0 ? ev.time_sec : ev.time;
      if (tVal !== void 0 && tVal > 0) {
        const timeSpan = document.createElement("span");
        timeSpan.className = "event-time";
        timeSpan.textContent = formatTime(tVal);
        badgesWrap.appendChild(timeSpan);
      }
      const provBadge = document.createElement("span");
      const prov = ev.provenance === "inferred" ? "inferred" : "observed";
      provBadge.className = `event-badge provenance-${prov}`;
      provBadge.innerHTML = `${prov === "observed" ? ICONS.eye : ICONS.zap} ${prov.toUpperCase()}`;
      badgesWrap.appendChild(provBadge);
      const badge = document.createElement("span");
      badge.className = `event-badge ${ev.status || "idle"}`;
      badge.textContent = isIdleEvent(ev) ? "Idle" : reactiveEventState(ev.action || ev.event, ev.error) || ev.status || ev.action || ev.event;
      badgesWrap.appendChild(badge);
      header.appendChild(nameWrap);
      header.appendChild(badgesWrap);
      const details = document.createElement("div");
      details.className = "event-details";
      details.textContent = evDetails;
      item.appendChild(header);
      item.appendChild(details);
      list.appendChild(item);
    });
  }
  function inspectorName(node) {
    const label = nodeDisplayName(node).replace(/\s+/g, " ").trim();
    return label.length > 52 ? label.slice(0, 51).trimEnd() + "…" : label;
  }
  function explainWhyNodeRan(nodeId, stepIdx) {
    const events = reactlogData.events || reactlogData.log || [];
    if (!nodeId) return null;
    const targetNode = nodeIndex.get(nodeId);
    if (!targetNode) return null;
    const kind = nodeKind(targetNode);
    const questionVerb = kind.verb || "run";
    let curWave = allBursts.find((w) => stepIdx >= w.startStep && stepIdx <= w.endStep) || allBursts[0];
    if (!curWave && allBursts.length > 0) curWave = allBursts[0];
    const burstEvents = curWave && events.length > 0 ? events.slice(curWave.startStep, curWave.endStep + 1) : events;
    const targetLabel = nodeDisplayName(targetNode);
    const cleanTargetName = cleanName(targetLabel);
    const cleanTargetId = cleanName(targetNode.name || targetNode.id);
    const burstEventForNode = burstEvents.find((e) => {
      if (e.event === "dependsOnRemove") return false;
      const eid = e.node_id || e.id || "";
      return eid === nodeId || cleanName(eid) === cleanTargetId || cleanName(eid) === cleanTargetName || e.node_label && (cleanName(e.node_label) === cleanTargetName || cleanName(e.node_label) === cleanTargetId);
    });
    const ranInBurst = Boolean(curWave && (curWave.isInit || burstEventForNode));
    const directParents = Array.from(adjUpstream.get(nodeId) || []).map((p) => nodeIndex.get(p) || { id: p, label: nodeDisplayName(p) });
    if (ranInBurst) {
      const question = "Why it ran";
      const execTime = burstEventForNode && (burstEventForNode.time_sec !== void 0 ? burstEventForNode.time_sec : burstEventForNode.time) || (curWave ? curWave.time : 0);
      const executedNamesInBurst = /* @__PURE__ */ new Set();
      burstEvents.forEach((e) => {
        const eid = e.node_id || e.id || "";
        if (eid) {
          executedNamesInBurst.add(eid);
          executedNamesInBurst.add(cleanName(eid));
        }
        if (e.node_label) executedNamesInBurst.add(cleanName(e.node_label));
      });
      const activeParents = filterItems(
        directParents,
        (p) => executedNamesInBurst.has(p.id) || executedNamesInBurst.has(cleanName(p.name || p.id)) || executedNamesInBurst.has(cleanName(nodeDisplayName(p)))
      );
      const inactiveParents = filterItems(directParents, (p) => !activeParents.includes(p));
      let narrative;
      if (targetNode.role === "source" || targetNode.type === "input") {
        const valChange = curWave && curWave.humanAction ? curWave.humanAction : targetLabel;
        narrative = `<p>Changed at ${escapeHTML(formatTime(execTime))}.</p><p title="${escapeHTML(valChange)}">${escapeHTML(inspectorName(valChange))}</p>`;
      } else {
        narrative = `<p>Ran at ${escapeHTML(formatTime(execTime))}.</p>`;
        if (activeParents.length > 0) {
          narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list">${activeParents.map((p) => "<li><strong>" + escapeHTML(inspectorName(p)) + "</strong> recalculated</li>").join("")}</ul>`;
        } else if (directParents.length > 0) {
          narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list">${directParents.map((p) => "<li><strong>" + escapeHTML(inspectorName(p)) + "</strong> changed</li>").join("")}</ul>`;
        } else if (curWave && curWave.humanAction) {
          narrative += `<div class="why-section-title">Immediate causes:</div><ul class="why-causes-list"><li><strong>${escapeHTML(inspectorName(curWave.humanAction))}</strong></li></ul>`;
        }
        if (inactiveParents.length > 0) {
          narrative += `<div class="why-section-title" style="margin-top:0.4rem;opacity:0.75">Other potential dependencies:</div><div style="font:500 0.68rem var(--mono);color:var(--text-muted)">${inactiveParents.map((p) => escapeHTML(inspectorName(p))).join(", ")}</div>`;
        }
      }
      return {
        nodeId,
        targetLabel,
        question,
        time: execTime,
        narrative,
        directParents: activeParents.length > 0 ? activeParents : directParents,
        targetNode,
        ranInBurst: true
      };
    } else {
      const actionName = curWave ? curWave.humanAction || curWave.triggerLabel || "this action" : "this action";
      const question = "Why it did not run";
      let lastExec = null;
      for (let i = curWave ? curWave.startStep - 1 : stepIdx; i >= 0; i--) {
        const e = events[i];
        const eid = e.node_id || e.id || "";
        if (eid === nodeId || cleanName(eid) === cleanTargetId || cleanName(eid) === cleanTargetName) {
          lastExec = e;
          break;
        }
      }
      let upstreamNote = "No upstream dependencies were invalidated in this action.";
      if (curWave && curWave.invalidatedNodes && curWave.invalidatedNodes.size > 0) {
        const invParents = filterItems(directParents, (p) => curWave.invalidatedNodes.has(p.id));
        if (invParents.length > 0) {
          upstreamNote = `Upstream dependencies invalidated: ${invParents.map((p) => escapeHTML(inspectorName(p))).join(", ")}`;
        }
      }
      let narrative = `<p>Did not ${questionVerb} during ${escapeHTML(inspectorName(actionName))}.</p><p>${upstreamNote}</p>`;
      if (lastExec) {
        const lastTime = lastExec.time_sec !== void 0 ? lastExec.time_sec : lastExec.time || 0;
        narrative += `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.3rem"><span style="font:500 0.66rem var(--mono);color:var(--text-muted)">Last ran at ${escapeHTML(formatTime(lastTime))}</span><button type="button" class="btn mini" data-seek-step="${lastExec.step}">Jump to run</button></div>`;
      }
      if (directParents.length > 0) {
        narrative += `<div class="why-section-title" style="margin-top:0.5rem">Potential dependencies:</div><div style="font:500 0.68rem var(--mono);color:var(--text-muted)">${directParents.map((p) => escapeHTML(inspectorName(p))).join(", ")}</div>`;
      }
      return {
        nodeId,
        targetLabel,
        question,
        time: null,
        narrative,
        directParents: [],
        targetNode,
        ranInBurst: false
      };
    }
  }
  function renderInspector() {
    const events = reactlogData.events || reactlogData.log || [];
    const ev = events[currentStep] || {};
    const currentEventNodeId = ev.node_id || ev.id;
    const targetNodeId = selectedNodeId || currentEventNodeId;
    const node = targetNodeId ? nodeIndex.get(targetNodeId) : null;
    renderPlotPreview(node);
    const whyTitle = document.getElementById("why-title");
    const whyStory = document.getElementById("why-story");
    const labelDetails = document.querySelector("#insp-label-details");
    const fullLabel = document.getElementById("insp-full-label");
    const filterBtn = document.getElementById("btn-filter-lineage");
    if (selectedEdge && !selectedNodeId) {
      renderPlotPreview(null);
      filterBtn.hidden = true;
      labelDetails.hidden = true;
      const valueEl = document.getElementById("insp-value");
      if (valueEl) {
        valueEl.hidden = true;
        valueEl.textContent = "";
      }
      const fromLbl = inspectorName(selectedEdge.from);
      const toLbl = inspectorName(selectedEdge.to);
      const replayState = graphStateAtStep();
      const rawKey = JSON.stringify([selectedEdge.from, selectedEdge.to]);
      const isIsolated = replayState.isolatedEdges.has(rawKey);
      const isPersistent = replayState.persistentActiveEdges.has(rawKey);
      const edgeKindLabel = isIsolated && !isPersistent ? "Isolated dependency" : isIsolated && isPersistent ? "Dependency + isolated dependency" : isPersistent ? "Dependency" : "Inactive dependency";
      whyTitle.textContent = `${fromLbl} → ${toLbl}`;
      whyStory.innerHTML = `<p><strong>${escapeHTML(toLbl)}</strong> depends on <strong>${escapeHTML(fromLbl)}</strong>.</p>`;
      document.getElementById("insp-title").textContent = `${fromLbl} → ${toLbl}`;
      document.getElementById("insp-meta-line").textContent = "";
      const runsEl = document.getElementById("insp-runs-badge");
      if (runsEl) runsEl.textContent = "";
      document.getElementById("insp-type").textContent = edgeKindLabel;
      for (const [sectionId, listId, targetRep] of [
        ["insp-upstream-section", "insp-upstream-list", selectedEdge.from],
        ["insp-downstream-section", "insp-downstream-list", selectedEdge.to]
      ]) {
        document.getElementById(sectionId).hidden = false;
        const list = document.getElementById(listId);
        const ids = resolveRepresentativeMembers(targetRep);
        list.replaceChildren(...ids.map((id) => {
          const connection = nodeIndex.get(id) || id;
          const button = document.createElement("button");
          button.type = "button";
          button.className = "conn-pill";
          button.title = nodeDisplayName(connection);
          button.textContent = inspectorName(connection);
          button.onclick = () => selectNode(id);
          return button;
        }));
      }
      const drawer = document.getElementById("insp-source-drawer");
      if (drawer) drawer.hidden = true;
    } else if (node) {
      const explanation = explainWhyNodeRan(node.id, currentStep);
      const replayState = graphStateAtStep();
      if (explanation) {
        const cancelInfo = replayState.states.get(node.id) === "cancelled" ? replayState.cancelledInfo.get(node.id) : void 0;
        if (cancelInfo) {
          whyTitle.textContent = "Why it stopped early";
          const causeNote = cancelInfo.origin ? `<p>Stopped silently via <strong>${escapeHTML(cancelInfo.reason || "req(FALSE)")}</strong>.</p>` : `<p>Propagated silent cancellation from <strong>${escapeHTML(inspectorName(cancelInfo.cause || "upstream"))}</strong>.</p>`;
          whyStory.innerHTML = causeNote + explanation.narrative;
        } else {
          whyTitle.textContent = explanation.question;
          whyStory.innerHTML = explanation.narrative;
        }
      }
      const kind = nodeKind(node);
      const label = nodeDisplayName(node);
      const shortLabel = inspectorName(node);
      document.getElementById("insp-title").innerHTML = nodeLabelHTML({ ...node, label: shortLabel });
      if (fullLabel.textContent !== label) labelDetails.open = false;
      fullLabel.textContent = label;
      labelDetails.hidden = label === shortLabel;
      const execCounts = getNodeExecutionCounts();
      const execCount = execCounts.get(node.id) || 0;
      document.getElementById("insp-meta-line").textContent = [node.source_file, node.line && `Line ${node.line}`].filter(Boolean).join(" · ");
      const runsEl = document.getElementById("insp-runs-badge");
      if (runsEl) {
        runsEl.textContent = execCount > 0 ? `${execCount} run${execCount === 1 ? "" : "s"}` : "";
      }
      for (const [direction, adjacent] of [["downstream", adjDownstream], ["upstream", adjUpstream]]) {
        const section = document.getElementById("insp-" + direction + "-section");
        const list = document.getElementById("insp-" + direction + "-list");
        const ids = [...adjacent.get(node.id) || []];
        section.hidden = ids.length === 0;
        list.replaceChildren(...ids.map((id) => {
          const connection = nodeIndex.get(id) || id;
          const button = document.createElement("button");
          button.type = "button";
          button.className = "conn-pill";
          button.title = nodeDisplayName(connection);
          button.textContent = inspectorName(connection);
          button.onclick = () => selectNode(id);
          return button;
        }));
      }
      document.getElementById("insp-type").textContent = kind.label;
      const valueEl = document.getElementById("insp-value");
      if (valueEl) {
        const val = graphStateAtStep().values.get(node.id);
        const showVal = val !== void 0 && val !== "" && (node.role === "source" || node.type === "input" || val !== "NULL");
        valueEl.hidden = !showVal;
        valueEl.textContent = showVal ? `Value: ${val}` : "";
      }
      filterBtn.hidden = false;
      renderInlineSource(node);
    } else if (ev) {
      filterBtn.hidden = true;
      labelDetails.hidden = true;
      const valueEl = document.getElementById("insp-value");
      if (valueEl) {
        valueEl.hidden = true;
        valueEl.textContent = "";
      }
      const evTitle = nodeDisplayName(ev.node_id || ev.id || ev.node_label || ev.label || ev.action || ev.event);
      whyTitle.textContent = evTitle;
      whyStory.innerHTML = `<p>${escapeHTML(formatEventDetails(ev) || "Step #" + currentStep)}</p>`;
      document.getElementById("insp-title").textContent = evTitle;
      document.getElementById("insp-meta-line").textContent = "";
      const runsEl = document.getElementById("insp-runs-badge");
      if (runsEl) runsEl.textContent = "";
      const inspType = document.getElementById("insp-type");
      if (inspType) inspType.textContent = ev.phase === "init" ? "Initialization event" : ev.action || "Event";
      document.getElementById("insp-upstream-section").hidden = true;
      document.getElementById("insp-downstream-section").hidden = true;
    }
  }
  var pythonKeywords = /* @__PURE__ */ new Set(["False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"]);
  var rKeywords = /* @__PURE__ */ new Set(["if", "else", "repeat", "while", "function", "for", "in", "next", "break", "return", "TRUE", "FALSE", "NULL", "NA", "NaN", "Inf", "library", "require"]);
  var highlightedSourceCache = /* @__PURE__ */ new Map();
  function highlightedSourceLines(source, filename = "") {
    if (highlightedSourceCache.has(source)) return highlightedSourceCache.get(source);
    const keywords = /\.r$/i.test(filename) ? rKeywords : pythonKeywords;
    const tokens = /#[^\r\n]*|[rRuUbBfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')|\b(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?[\d_]+)?[jJ]?)|\b[A-Za-z_]\w*\b|[-+*/%=<>!&|^~:@.,;()[\]{}]/g;
    let markup = "", cursor = 0;
    for (const match of source.matchAll(tokens)) {
      const token = match[0];
      markup += escapeHTML(source.slice(cursor, match.index));
      let kind = "";
      if (token.startsWith("#")) kind = "comment";
      else if (/^[rRuUbBfF]{0,2}["']/.test(token)) kind = "string";
      else if (/^\d/.test(token)) kind = "number";
      else if (keywords.has(token)) kind = "keyword";
      else if (!/^\w/.test(token)) kind = "operator";
      markup += token.split("\n").map((part) => kind && part ? `<span class="syntax-${kind}">${escapeHTML(part)}</span>` : escapeHTML(part)).join("\n");
      cursor = match.index + token.length;
    }
    markup += escapeHTML(source.slice(cursor));
    const lines = markup.split("\n");
    if (lines.at(-1) === "") lines.pop();
    highlightedSourceCache.set(source, lines);
    return lines;
  }
  function sourceLineHTML(content, lineNum, active = false) {
    return `<div class="source-line${active ? " is-active" : ""}" data-line="${lineNum}"><span class="source-line-num" aria-hidden="true">${lineNum}</span><span class="source-line-content">${content}</span></div>`;
  }
  var displayedSourceFile = "";
  function nodeSource(node) {
    return (reactlogData.sources || {})[node?.source_file] || rawAppSource;
  }
  function showSourceFile(filename) {
    const sources = reactlogData.sources || {};
    if (!Object.prototype.hasOwnProperty.call(sources, filename)) return;
    const selector = document.getElementById("source-file-select");
    selector.replaceChildren();
    const groups = /* @__PURE__ */ new Map();
    Object.keys(sources).forEach((name) => {
      const option = document.createElement("option");
      const slash = name.indexOf("/");
      option.value = name;
      option.textContent = slash < 0 ? name : name.slice(slash + 1);
      if (slash < 0) {
        selector.appendChild(option);
        return;
      }
      const folder = name.slice(0, slash);
      if (!groups.has(folder)) {
        const group = document.createElement("optgroup");
        group.label = folder;
        groups.set(folder, group);
        selector.appendChild(group);
      }
      groups.get(folder).appendChild(option);
    });
    selector.hidden = false;
    selector.value = filename;
    displayedSourceFile = filename;
    const code = document.querySelector("#source-panel code");
    code.innerHTML = highlightedSourceLines(sources[filename], filename).map((line, i) => sourceLineHTML(line, i + 1)).join("");
  }
  function renderInlineSource(node) {
    const drawer = document.getElementById("insp-source-drawer");
    const codeBlock = document.getElementById("insp-source-code");
    const refsBlock = document.getElementById("insp-source-refs");
    const source = nodeSource(node);
    if (!drawer || !codeBlock || !source) return;
    if (!node.line) {
      drawer.hidden = true;
      return;
    }
    drawer.hidden = false;
    const lines = highlightedSourceLines(source, node.source_file || "");
    const startLine = Math.max(0, node.line - 1);
    const endLine = Math.min(lines.length, startLine + 4);
    let snippetHtml = "";
    for (let i = startLine; i < endLine; i++) {
      const lineNum = i + 1;
      snippetHtml += sourceLineHTML(lines[i], lineNum, lineNum === node.line);
    }
    codeBlock.querySelector("code").innerHTML = snippetHtml;
    if (refsBlock) {
      const children = Array.from(adjDownstream.get(node.id) || []);
      if (children.length > 0) {
        refsBlock.hidden = false;
        const refButtons = children.map((c) => {
          const cNode = nodeIndex.get(c);
          const lbl = cNode ? nodeDisplayName(cNode) : nodeDisplayName(c);
          const lineStr = Number.isInteger(cNode?.line) ? ` · line ${cNode.line}` : "";
          return `<button type="button" class="conn-pill" data-node-id="${escapeHTML(c)}">${escapeHTML(lbl)}${lineStr}</button>`;
        }).join(" ");
        refsBlock.innerHTML = `<span>Referenced by:</span> ${refButtons}`;
      } else {
        refsBlock.hidden = true;
      }
    }
  }
  function toggleSourceDrawer() {
    const codeBlock = document.getElementById("insp-source-code");
    const arrow = document.getElementById("source-drawer-arrow");
    const btn = document.getElementById("btn-toggle-source-drawer");
    if (!codeBlock || !arrow || !btn) return;
    isSourceDrawerOpen = !isSourceDrawerOpen;
    codeBlock.hidden = !isSourceDrawerOpen;
    arrow.textContent = isSourceDrawerOpen ? "▴" : "▾";
    btn.setAttribute("aria-expanded", String(isSourceDrawerOpen));
  }
  function selectNode(nodeId) {
    selectedEdge = null;
    selectedNodeId = nodeId;
    focusedNodeId = nodeId;
    renderInspector();
    renderGraph();
    updateSourceHighlight();
    updateTraceTimelineScrubber(getCurrentStepTime());
  }
  function selectEdge(fromRep, toRep) {
    selectedEdge = { from: fromRep, to: toRep };
    focusedNodeId = null;
    selectedNodeId = null;
    renderInspector();
    renderGraph();
    updateSourceHighlight();
    updateTraceTimelineScrubber(getCurrentStepTime());
  }
  function clearNodeSelection() {
    focusedNodeId = null;
    selectedNodeId = null;
    selectedEdge = null;
    if (selectedSearchNodeId || focusedEdge) {
      selectedSearchNodeId = null;
      focusedEdge = null;
      searchQuery = "";
      searchRawQuery = "";
      document.getElementById("search-input").value = "";
    }
    if (secondaryTimelineMode === "node") {
      closeSecondaryTimeline();
    }
    renderInspector();
    renderGraph();
    updateSourceHighlight();
    updateTraceTimelineScrubber(getCurrentStepTime());
  }
  var collapsedModules = /* @__PURE__ */ new Set();
  var autoCollapsedGroups = /* @__PURE__ */ new Set();
  var autoCollapseActive = false;
  function isCollapsed(name) {
    return collapsedModules.has(name) || autoCollapseActive && autoCollapsedGroups.has(name);
  }
  var layoutCache = /* @__PURE__ */ new Map();
  function cachedLayout(nodes, edges, size) {
    const svg = document.getElementById("reactlog-svg");
    const shape = svg.clientWidth && svg.clientHeight ? svg.clientWidth / svg.clientHeight : 1.6;
    const aspect = Math.round(Math.min(3, Math.max(1.2, shape)) * 4) / 4;
    const key = JSON.stringify([aspect, nodes, edges.map((e) => [e.from, e.to])]);
    let layout = layoutCache.get(key);
    if (!layout) {
      if (layoutCache.size >= 12) layoutCache.clear();
      layout = layoutBoxes(nodes, edges, size, aspect);
      layoutCache.set(key, layout);
    }
    return layout;
  }
  function edgePath(route) {
    const points = route.map((p) => ({ x: p.x + 50, y: p.y + 78 }));
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], reach = (b.x - a.x) / 2;
      d += ` C ${a.x + reach} ${a.y} ${b.x - reach} ${b.y} ${b.x} ${b.y}`;
    }
    return d;
  }
  function filterToModule(name) {
    collapsedModules.delete(name);
    autoCollapsedGroups.delete(name);
    selectedSearchNodeId = null;
    focusedNodeId = null;
    selectedNodeId = null;
    selectedEdge = null;
    focusedEdge = null;
    const query = "module:" + name;
    document.getElementById("search-input").value = query;
    handleSearch(query, true);
    closeSearchChoices();
  }
  function autoHighlightNode(step) {
    const events = replayTrace.log;
    const wave = allBursts[getCurrentFlushIndex(step)];
    let held = null;
    for (let i = Math.max(0, wave?.startStep ?? 0); i <= step && i < events.length; i++) {
      const event = events[i], id = event.reactId;
      if (!id) continue;
      if (!held && (event.action === "invalidateStart" || event.action === "enter")) {
        held = { id, until: event.action === "enter" ? "exit" : "invalidateEnd" };
      } else if (held && held.id === id && event.action === held.until && i < step) {
        held = null;
      }
    }
    return held && nodeIndex.has(held.id) ? held.id : null;
  }
  function toggleModule(name) {
    if (isCollapsed(name)) {
      collapsedModules.delete(name);
      autoCollapsedGroups.delete(name);
    } else collapsedModules.add(name);
    renderGraph();
    fitGraph();
  }
  function renderPlotPreview(node) {
    const panel = document.getElementById("insp-plot");
    const img = document.getElementById("insp-plot-image");
    const caption = document.getElementById("insp-plot-caption");
    const events = reactlogData.events || reactlogData.log || [];
    const preview = node && events.slice(0, currentStep + 1).reverse().find((e) => e.node_id === node.id && e.plot);
    panel.hidden = !node || node.render_type !== "plot" && node.render_type !== "image" && !preview;
    img.hidden = !preview;
    img.removeAttribute("src");
    if (preview && /^data:image\/(png|jpeg|gif|webp);base64,/.test(preview.plot.src)) {
      img.src = preview.plot.src;
      img.alt = preview.plot.alt || node.label;
      caption.textContent = `Recorded plot · ${Number(preview.time_sec || 0).toFixed(2)}s`;
    } else {
      img.hidden = true;
      caption.textContent = "No plot captured at this step. Record the app to preview rendered plots here.";
    }
  }
  function getNodeExecutionCounts() {
    const counts = /* @__PURE__ */ new Map();
    const events = reactlogData.events || reactlogData.log || [];
    events.forEach((ev) => {
      const nid = ev.node_id || ev.id;
      if (!nid) return;
      if (ev.event === "enter" || ev.event === "ordered" || ev.event === "outputUpdated" || ev.event === "inputChange" || ev.event === "assumeValue") {
        counts.set(nid, (counts.get(nid) || 0) + 1);
      }
    });
    return counts;
  }
  function toggleShortcutsModal() {
    const modal = document.getElementById("shortcuts-modal");
    if (!modal) return;
    const isHidden = modal.hidden;
    modal.hidden = !isHidden;
    if (isHidden) {
      modal.querySelector(".modal-close-btn")?.focus();
    }
  }
  function getNodeShapePath(n, p, width, height) {
    const role = n.role || n.type;
    const x0 = p.x - width / 2;
    const x1 = p.x + width / 2;
    const y0 = p.y - height / 2;
    const y1 = p.y + height / 2;
    const ym = p.y;
    const wc = 20;
    if (n.type === "module") {
      return `M ${x0} ${y0} H ${x1} V ${y1} H ${x0} Z`;
    }
    if (role === "source" || n.type === "input") {
      return `M ${x0} ${y0} H ${x1 - wc} L ${x1} ${ym} L ${x1 - wc} ${y1} H ${x0} Z`;
    }
    if (role === "conductor" || n.type === "calc") {
      return `M ${x0} ${y0} H ${x1 - wc} L ${x1} ${ym} L ${x1 - wc} ${y1} H ${x0} L ${x0 + wc} ${ym} Z`;
    }
    return `M ${x0} ${y0} H ${x1} V ${y1} H ${x0} L ${x0 + wc} ${ym} Z`;
  }
  function graphRepresentative(node) {
    const group = nodeGroup(node);
    return group && isCollapsed(group) ? `module:${group}` : node.id;
  }
  var hoverHighlightFrame = 0;
  function showNodeCallout(nodeId) {
    const callout = document.getElementById("graph-node-callout");
    const container = document.getElementById("graph-container");
    const svg = document.getElementById("reactlog-svg");
    if (!callout || !container || !svg || !nodeId) {
      if (callout) callout.hidden = true;
      return;
    }
    const nodeEl = Array.from(svg.querySelectorAll(".graph-node")).find((el) => el.dataset.id === nodeId);
    if (!nodeEl) {
      callout.hidden = true;
      return;
    }
    const node = nodeIndex.get(nodeId);
    const fullLabel = node ? nodeDisplayName(node) : nodeId.startsWith("module:") ? `Module ${nodeId.slice(7)}` : nodeDisplayName(nodeId);
    const replay = graphStateAtStep();
    const role = node ? node.role || node.type : "module";
    const isSource = role === "source" || node?.type === "input";
    const liveVal = isSource ? replay.values.get(nodeId) : void 0;
    const duration = !isSource ? replay.calculationTimes.get(nodeId) : void 0;
    const showDuration = duration !== void 0 && document.documentElement.dataset.calculationTime !== "false";
    const state = replay.states.get(nodeId);
    const cancelInfo = state === "cancelled" ? replay.cancelledInfo.get(nodeId) : void 0;
    const isIsolated = replay.isolatedNodes.has(nodeId);
    let html = `<pre class="callout-label">${escapeHTML(fullLabel)}</pre>`;
    if (liveVal !== void 0 && liveVal !== "") {
      html += `<div class="callout-section"><div class="callout-heading">Value</div><pre class="callout-value">${escapeHTML(liveVal)}</pre></div>`;
    }
    if (showDuration) {
      html += `<div class="callout-section"><div class="callout-meta">Calculation Time: ${escapeHTML(formatDuration(duration))}</div></div>`;
    }
    if (cancelInfo || isIsolated) {
      const bits = [];
      if (isIsolated) bits.push("Isolated");
      if (cancelInfo) {
        bits.push(cancelInfo.origin ? `Early return (${cancelInfo.reason || "req(FALSE)"})` : `Early return (from ${nodeDisplayName(cancelInfo.cause || "upstream")})`);
      }
      html += `<div class="callout-section"><div class="callout-meta">${escapeHTML(bits.join(" · "))}</div></div>`;
    }
    callout.innerHTML = html;
    callout.hidden = false;
    const containerRect = container.getBoundingClientRect();
    const nodeRect = nodeEl.getBoundingClientRect();
    const calloutRect = callout.getBoundingClientRect();
    const pad = 12;
    const maxLeft = Math.max(pad, containerRect.width - calloutRect.width - pad);
    const left = Math.min(maxLeft, Math.max(pad, nodeRect.left - containerRect.left));
    let top = nodeRect.bottom - containerRect.top + 8;
    if (top + calloutRect.height + pad > containerRect.height && nodeRect.top - containerRect.top - calloutRect.height - 8 >= pad) {
      top = nodeRect.top - containerRect.top - calloutRect.height - 8;
    }
    top = Math.max(pad, Math.min(Math.max(pad, containerRect.height - calloutRect.height - pad), top));
    callout.style.left = `${Math.round(left)}px`;
    callout.style.top = `${Math.round(top)}px`;
  }
  function updateActiveCallout() {
    if (activeHoverTarget?.kind === "node") {
      showNodeCallout(activeHoverTarget.id);
    } else if (activeHoverTarget?.kind === "edge") {
      showNodeCallout(null);
    } else {
      showNodeCallout(focusedNodeId || null);
    }
  }
  function renderGraph() {
    const svg = document.getElementById("graph-content");
    if (!svg) return;
    cancelAnimationFrame(hoverHighlightFrame);
    if (hoverDebounceTimer) {
      clearTimeout(hoverDebounceTimer);
      hoverDebounceTimer = null;
    }
    activeHoverTarget = null;
    svg.classList.remove("has-hover-highlight");
    svg.innerHTML = "";
    const isLight = getActiveTheme() === "light";
    const visibleNodes = [];
    const representatives = /* @__PURE__ */ new Map();
    const moduleNodes = /* @__PURE__ */ new Map();
    const hasExplicitSticky = Boolean(focusedNodeId || selectedEdge);
    const autoNodeId = !hasExplicitSticky && currentViewMode === "highlight" ? autoHighlightNode(currentStep) : null;
    const focusId = focusedNodeId || autoNodeId;
    const focusedNodes = selectedEdge ? collectEdgeFamily(selectedEdge.from, selectedEdge.to) : focusId ? /* @__PURE__ */ new Set([focusId, ...getUpstreamNodes(focusId), ...getDownstreamNodes(focusId)]) : null;
    const clearBtn = document.getElementById("btn-clear-selection");
    if (clearBtn) clearBtn.hidden = !hasExplicitSticky;
    const inspectBtn = document.getElementById("btn-inspect-selection");
    if (inspectBtn) inspectBtn.hidden = !hasExplicitSticky || !document.getElementById("sidebar").hidden;
    const railInspectorBtn = document.getElementById("btn-toggle-inspector-bottom");
    if (railInspectorBtn) railInspectorBtn.classList.toggle("has-selection", hasExplicitSticky);
    const scopedNodes = getScopedNodes();
    document.getElementById("empty-graph-message").hidden = !(changedNodesOnly && changedNodeIds && !scopedNodes.length && !searchQuery);
    updateFilterState(scopedNodes);
    autoCollapseActive = scopedNodes.length >= LARGE_GRAPH_NODE_COUNT;
    scopedNodes.forEach((n) => {
      const name = nodeGroup(n);
      if (name && isCollapsed(name)) {
        const id = graphRepresentative(n);
        representatives.set(n.id, id);
        if (!moduleNodes.has(id)) {
          const group = { id, label: name, type: "module", role: "conductor", module: name, members: [] };
          moduleNodes.set(id, group);
          visibleNodes.push(group);
        }
        moduleNodes.get(id).members.push(n.id);
      } else {
        representatives.set(n.id, n.id);
        visibleNodes.push(n);
      }
    });
    const nodes = visibleNodes;
    const replay = graphStateAtStep();
    const edges = [], edgeKeys = /* @__PURE__ */ new Map();
    visibleAdjUp.clear();
    visibleAdjDown.clear();
    (reactlogData.edges || []).forEach((e) => {
      const from = representatives.get(e.from), to = representatives.get(e.to);
      if (!from || !to || from === to) return;
      const key = JSON.stringify([from, to]);
      const rawKey = JSON.stringify([e.from, e.to]);
      const hasPersistent = replay.persistentActiveEdges.has(rawKey);
      const hasIsolated = replay.isolatedEdges.has(rawKey);
      const inactive = replay.inactiveEdges.has(rawKey);
      const everIsolatedOnly = inactive && Boolean(e.isolated);
      const related = !focusedNodes || focusedNodes.has(e.from) && focusedNodes.has(e.to);
      if (!edgeKeys.has(key)) {
        const edge = { from, to, hasPersistent, hasIsolated, inactive, everIsolatedOnly, related };
        edges.push(edge);
        edgeKeys.set(key, edge);
        if (!visibleAdjDown.has(from)) visibleAdjDown.set(from, /* @__PURE__ */ new Set());
        visibleAdjDown.get(from).add(to);
        if (!visibleAdjUp.has(to)) visibleAdjUp.set(to, /* @__PURE__ */ new Set());
        visibleAdjUp.get(to).add(from);
      } else {
        const existing = edgeKeys.get(key);
        if (related) existing.related = true;
        if (hasPersistent) existing.hasPersistent = true;
        if (hasIsolated) existing.hasIsolated = true;
        if (!inactive) existing.inactive = false;
        if (!everIsolatedOnly) existing.everIsolatedOnly = false;
      }
    });
    svg.classList.toggle("is-overview", nodes.length >= LARGE_GRAPH_NODE_COUNT);
    const nodeWidth = 280, nodeHeight = 64;
    const pos = {};
    const totalNodesByModule = /* @__PURE__ */ new Map();
    (reactlogData.nodes || []).forEach((n) => {
      const mKey = nodeGroup(n);
      totalNodesByModule.set(mKey, (totalNodesByModule.get(mKey) || 0) + 1);
    });
    const autoGroupNames = new Set((reactlogData.nodes || []).map((n) => n.group).filter(Boolean));
    const bands = /* @__PURE__ */ new Map();
    const ordered = nodes.slice().sort(
      (a, b) => ALL_ROLES.indexOf(nodeRoleKey(a)) - ALL_ROLES.indexOf(nodeRoleKey(b))
    );
    ordered.forEach((n) => {
      const key = n.type === "module" ? "" : nodeGroup(n);
      if (!bands.has(key)) bands.set(key, []);
      bands.get(key).push(n);
    });
    const layout = cachedLayout(
      ordered.map((n) => ({ id: n.id, box: n.type === "module" ? "" : nodeGroup(n) })),
      edges,
      { width: nodeWidth, height: nodeHeight }
    );
    layout.positions.forEach((p, id) => {
      pos[id] = { x: p.x + 50, y: p.y + 78 };
    });
    const routes = layout.routes;
    const placedBands = [...bands].map(([name, members]) => ({ name, members, rect: layout.boxes.get(name) })).sort((a, b) => Number(Boolean(a.name)) - Number(Boolean(b.name)));
    nodes.forEach((n) => {
      if (pos[n.id]) {
        pos[n.id].nodeType = n.type;
        pos[n.id].nodeRole = n.role || n.type;
      }
    });
    for (const { name, members, rect: frame } of placedBands) {
      {
        const left = frame.x + 50, right = left + frame.width, bandTop = frame.y + 78 + 28;
        const box = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const dimmed = focusedNodes && !members.some((n) => focusedNodes.has(n.id));
        box.setAttribute("class", String((name ? "module-box" : "app-box") + (dimmed ? " is-dimmed" : "")));
        if (name) {
          box.setAttribute("data-module", String(name));
          box.setAttribute("tabindex", "0");
          box.setAttribute("role", "region");
          box.setAttribute("aria-label", `Module ${name}`);
          box.onkeydown = (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              toggleModule(name);
            }
          };
        }
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        const totalModNodes = totalNodesByModule.get(name) || members.length;
        const countText = members.length < totalModNodes ? `${members.length}/${totalModNodes} nodes` : `${members.length} node${members.length === 1 ? "" : "s"}`;
        rect.setAttribute("x", String(left));
        rect.setAttribute("y", String(bandTop - 28));
        rect.setAttribute("width", String(right - left));
        rect.setAttribute("height", String(frame.height));
        rect.setAttribute("rx", "12");
        rect.setAttribute("fill", String(isLight ? "#e0f2fe66" : "#17314b55"));
        rect.setAttribute("stroke", String(isLight ? "#3b6b91" : "#5b82a6"));
        rect.setAttribute("stroke-dasharray", "5 4");
        box.appendChild(rect);
        svg.appendChild(box);
        if (name) {
          const headerBtn = document.createElementNS("http://www.w3.org/2000/svg", "g");
          headerBtn.setAttribute("class", "module-collapse-btn");
          headerBtn.setAttribute("tabindex", "0");
          headerBtn.setAttribute("role", "button");
          headerBtn.setAttribute("aria-expanded", "true");
          headerBtn.setAttribute("aria-label", `Collapse module ${name}`);
          headerBtn.appendChild(Object.assign(document.createElementNS("http://www.w3.org/2000/svg", "title"), { textContent: `Module ${name}. Double-click to filter to it.` }));
          headerBtn.onclick = (e) => e.stopPropagation();
          headerBtn.ondblclick = (e) => {
            e.stopPropagation();
            filterToModule(name);
          };
          headerBtn.onkeydown = (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              toggleModule(name);
            }
          };
          const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
          label.setAttribute("x", String(left + 14));
          label.setAttribute("y", String(bandTop - 8));
          label.setAttribute("fill", String(isLight ? "#315575" : "#a4c7e7"));
          label.setAttribute("font-size", "12");
          label.innerHTML = (autoGroupNames.has(name) ? "Module " : "") + nodeLabelHTML({ label: name, module: name }, true) + escapeHTML(` · ${countText}`);
          headerBtn.appendChild(label);
          box.appendChild(headerBtn);
          const textWidth = label.getComputedTextLength && label.getComputedTextLength() || name.length * 8 + 190;
          const iconX = left + 14 + textWidth + 6;
          const iconY = bandTop - 19;
          const iconG = document.createElementNS("http://www.w3.org/2000/svg", "g");
          iconG.setAttribute("class", "module-toggle-icon");
          iconG.setAttribute("transform", `translate(${iconX - 2}, ${iconY - 4})`);
          iconG.innerHTML = `<rect width="24" height="24" rx="5"/><path d="M6.5 10.5h4v-4M6.5 6.5l4 4M17.5 13.5h-4v4M17.5 17.5l-4-4"/><title>Collapse ${escapeHTML(name)}</title>`;
          iconG.onclick = (e) => {
            e.stopPropagation();
            toggleModule(name);
          };
          iconG.ondblclick = (e) => e.stopPropagation();
          headerBtn.appendChild(iconG);
          const hitRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          hitRect.setAttribute("x", String(left + 8));
          hitRect.setAttribute("y", String(bandTop - 24));
          hitRect.setAttribute("width", String(textWidth + 30));
          hitRect.setAttribute("height", String(22));
          hitRect.setAttribute("fill", "transparent");
          hitRect.setAttribute("class", "module-header-hit");
          headerBtn.insertBefore(hitRect, label);
        } else {
          const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
          label.setAttribute("x", String(left + 14));
          label.setAttribute("y", String(bandTop - 8));
          label.setAttribute("fill", String(isLight ? "#315575" : "#a4c7e7"));
          label.setAttribute("font-size", "12");
          label.textContent = escapeHTML(`App · ${countText}`);
          box.appendChild(label);
        }
      }
    }
    const events = reactlogData.events || reactlogData.log || [];
    const activeEvent = events[currentStep] || {};
    const activeNodeId = activeEvent.node_id || activeEvent.id;
    const curWave = allBursts.slice().reverse().find((w) => currentStep >= w.startStep) || allBursts[0];
    const executedInBurst = /* @__PURE__ */ new Set();
    if (curWave) {
      curWave.inputs.forEach((i) => executedInBurst.add(i.nodeId));
      curWave.calcs.forEach((c) => executedInBurst.add(c.nodeId));
      curWave.outputs.forEach((o) => executedInBurst.add(o.nodeId));
    }
    const offsetEdgeRoute = (route, dy) => {
      if (route.length <= 2) {
        const a = route[0], b = route[route.length - 1];
        return [a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + dy }, b];
      }
      return route.map((pt, idx) => idx === 0 || idx === route.length - 1 ? pt : { x: pt.x, y: pt.y + dy });
    };
    edges.forEach((e) => {
      const p1 = pos[e.from];
      const p2 = pos[e.to];
      if (!p1 || !p2) return;
      const fromMatch = representatives.get(activeEvent.edge_from || activeEvent.dependsOn);
      const toMatch = representatives.get(activeEvent.edge_to || activeEvent.node_id || activeEvent.id);
      const isInvalidatedEdge = (activeEvent.action === "invalidate" || activeEvent.action === "invalidateStart" || activeEvent.semantic_state === "invalidated") && (activeEvent.invalidated_node_ids && activeEvent.invalidated_node_ids.includes(e.to) || activeEvent.node_id === e.to);
      const isDependsOn = activeEvent.event === "dependsOn" || activeEvent.action === "dependsOn";
      const isEdgeMatch = !e.inactive && (fromMatch && toMatch ? fromMatch === e.from && toMatch === e.to : isInvalidatedEdge || activeEvent.node_id === e.to && (isDependsOn || activeEvent.event === "propagate"));
      const baseRoute = routes.get(edgeKey(e.from, e.to)) || [p1, p2];
      const isConnected = (focusId || selectedEdge) && e.related;
      const isStickyEdge = Boolean(hasExplicitSticky && e.related);
      const isSelectedEdge = Boolean(selectedEdge && selectedEdge.from === e.from && selectedEdge.to === e.to);
      const fromLabel = nodeDisplayName(e.from);
      const toLabel = nodeDisplayName(e.to);
      const drawEdge = (route, isolated, inactive, isActive) => {
        const d = String(edgePath(route));
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke-linecap", "butt");
        path.setAttribute("stroke-linejoin", "round");
        path.setAttribute("data-from", String(e.from));
        path.setAttribute("data-to", String(e.to));
        path.setAttribute("data-active", String(isActive ? "true" : "false"));
        path.setAttribute(
          "class",
          "graph-edge" + (isolated ? " is-isolated" : "") + (inactive ? " is-inactive" : "") + (isConnected ? " is-connected" : "") + (isStickyEdge ? " is-sticky-connected" : "") + (isSelectedEdge ? " is-selected" : "") + (!e.related ? " is-dimmed" : "")
        );
        const edgeTitle = document.createElementNS("http://www.w3.org/2000/svg", "title");
        if (isolated) {
          path.setAttribute("stroke-dasharray", "5 4");
          path.setAttribute("data-isolated", "true");
          edgeTitle.textContent = `Isolated read (reactive.isolate) from ${fromLabel} to ${toLabel}`;
        } else {
          edgeTitle.textContent = `${fromLabel} → ${toLabel}`;
        }
        path.appendChild(edgeTitle);
        path.setAttribute("marker-end", String(isActive ? "url(#arrow-active)" : isolated ? "url(#arrow-isolated)" : "url(#arrow)"));
        svg.appendChild(path);
        const hitPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        hitPath.setAttribute("d", d);
        hitPath.setAttribute("class", "graph-edge-hit");
        hitPath.setAttribute("data-from", String(e.from));
        hitPath.setAttribute("data-to", String(e.to));
        const onEnterEdge = () => scheduleHoverHighlight({ kind: "edge", from: e.from, to: e.to });
        const onLeaveEdge = () => clearHoverHighlight();
        const onClickEdge = (evt) => {
          evt.stopPropagation();
          if (evt.detail >= 2) return;
          selectEdge(e.from, e.to);
        };
        const onDblClickEdge = (evt) => {
          evt.stopPropagation();
          filterLineageForEdge(e.from, e.to);
          openSecondaryTimelineForFlush();
        };
        for (const targetEl of [path, hitPath]) {
          targetEl.onmouseenter = onEnterEdge;
          targetEl.onmouseleave = onLeaveEdge;
          targetEl.onclick = onClickEdge;
          targetEl.ondblclick = onDblClickEdge;
        }
        svg.appendChild(hitPath);
      };
      if (e.hasPersistent && e.hasIsolated) {
        const activeIsolated = isEdgeMatch && isDependsOn && Boolean(activeEvent.isolate);
        drawEdge(baseRoute, false, false, isEdgeMatch && !activeIsolated);
        drawEdge(offsetEdgeRoute(baseRoute, 12), true, false, activeIsolated);
      } else if (e.hasIsolated) {
        drawEdge(baseRoute, true, false, isEdgeMatch);
      } else if (e.hasPersistent) {
        drawEdge(baseRoute, false, false, isEdgeMatch);
      } else {
        drawEdge(baseRoute, e.everIsolatedOnly, true, false);
      }
    });
    const execCounts = getNodeExecutionCounts();
    nodes.forEach((n) => {
      const p = pos[n.id] || { x: 200, y: 200 };
      const isActive = activeNodeId === n.id || (n.members || []).includes(activeNodeId);
      const isSelected = selectedNodeId === n.id || (n.members || []).includes(selectedNodeId);
      const isInFocusTree = Boolean(focusedNodes && (n.members || [n.id]).some((id) => focusedNodes.has(id)));
      const isConnected = Boolean((focusId || selectedEdge) && isInFocusTree && !isSelected);
      const isStickyNode = Boolean(hasExplicitSticky && isInFocusTree);
      const isSearchMatch = Boolean(searchMatchedNodeIds.has(n.id) || (n.members || []).some((id) => searchMatchedNodeIds.has(id)));
      const isHighlighted = Boolean(autoNodeId) && (n.members || [n.id]).includes(autoNodeId);
      const isExecuted = (n.members || []).some((id) => executedInBurst.has(id)) || executedInBurst.has(n.id) || n.id.startsWith("input:") && executedInBurst.has(n.id.replace("input:", ""));
      const isInvalidated = (activeEvent.action === "invalidate" || activeEvent.action === "invalidateStart" || activeEvent.semantic_state === "invalidated") && (activeEvent.invalidated_node_ids && activeEvent.invalidated_node_ids.includes(n.id) || activeNodeId === n.id);
      const kind = nodeKind(n);
      const isDimmed = Boolean(focusedNodes && !isInFocusTree);
      const isClientData = isClientDataNode(n);
      const definedAt = nodeDefinitionSteps.get(n.id);
      const isGhost = definedAt !== void 0 && currentStep < definedAt;
      const state = isGhost ? "ghost" : replay.states.get(n.id) || "ready";
      const isIsolatedNode = !isGhost && (n.members ? n.members.some((id) => replay.isolatedNodes.has(id)) : replay.isolatedNodes.has(n.id));
      const cancelInfo = state === "cancelled" ? replay.cancelledInfo.get(n.id) : void 0;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "graph-node" + (isSelected ? " is-selected" : "") + (isConnected ? " is-connected" : "") + (isStickyNode ? " is-sticky-connected" : "") + (isSearchMatch ? " is-search-match" : "") + (isHighlighted ? " is-highlighted" : "") + (isActive ? " is-active" : "") + (isExecuted ? " is-executed" : "") + (isDimmed ? " is-dimmed" : "") + (isInvalidated ? " is-invalidated" : "") + (isIsolatedNode ? " is-isolated" : "") + (isClientData ? " is-clientdata" : ""));
      g.setAttribute("data-id", String(n.id));
      g.setAttribute("data-role", String(n.role));
      g.setAttribute("data-state", String(state));
      if (isIsolatedNode) g.setAttribute("data-isolated", "true");
      if (state === "cancelled") g.setAttribute("data-cancel-kind", cancelInfo?.origin === false ? "propagated" : "origin");
      g.setAttribute("aria-pressed", String(isSelected));
      g.style.setProperty("--node-selection-stroke", isLight ? "#0f172a" : "#ffffff");
      g.setAttribute("data-active", String(isActive ? "true" : "false"));
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      const stateAria = state === "cancelled" ? "early return" : state;
      g.setAttribute("aria-label", `${kind.label} ${nodeDisplayName(n)}${isGhost ? "" : ", " + stateAria}${isIsolatedNode ? ", isolated" : ""}, line ${n.line || "unknown"}`);
      g.onclick = (e) => {
        e.stopPropagation();
        if (e.detail >= 2 || n.type === "module") return;
        selectNode(n.id);
      };
      g.ondblclick = (e) => {
        e.stopPropagation();
        if (n.type === "module") {
          filterToModule(n.module);
        } else {
          filterLineageForNode(n.id);
          openSecondaryTimelineForFlush();
        }
      };
      g.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          if (n.type === "module") toggleModule(n.module);
          else selectNode(n.id);
          document.querySelectorAll(".graph-node").forEach((el) => {
            if (el.dataset.id === n.id) el.focus();
          });
        }
      };
      if (n.type === "module") {
        g.setAttribute("aria-expanded", "false");
        g.setAttribute("aria-label", `Expand module ${n.module}`);
      }
      g.onmouseenter = () => scheduleHoverHighlight({ kind: "node", id: n.id });
      g.onmouseleave = () => clearHoverHighlight();
      const role = n.role || n.type;
      const cardPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      cardPath.setAttribute("d", String(getNodeShapePath(n, p, nodeWidth, nodeHeight)));
      const fillCol = reactiveStateColors[state];
      const defaultStroke = state === "frozen" ? isLight ? "#073859" : "#7dd3fc" : isLight ? "#475569" : "#1e293b";
      const strokeCol = isSelected ? isLight ? "#0f172a" : "#ffffff" : defaultStroke;
      const strokeW = isSelected ? "3" : "1.5";
      const filterVal = isSelected ? isLight ? "drop-shadow(0 0 8px rgba(2,132,199,0.35))" : "drop-shadow(0 0 10px rgba(99,179,255,0.4))" : "url(#card-shadow)";
      cardPath.setAttribute("fill", String(fillCol));
      cardPath.setAttribute("stroke", String(strokeCol));
      cardPath.setAttribute("stroke-width", String(strokeW));
      cardPath.setAttribute("stroke-linejoin", "round");
      cardPath.setAttribute("stroke-linecap", "round");
      cardPath.setAttribute("filter", String(filterVal));
      cardPath.setAttribute("class", "node-card");
      g.appendChild(cardPath);
      const focusRing = cardPath.cloneNode(false);
      focusRing.setAttribute("class", "node-focus-ring");
      focusRing.setAttribute("fill", "none");
      focusRing.removeAttribute("filter");
      focusRing.setAttribute("aria-hidden", "true");
      g.appendChild(focusRing);
      const textX = p.x - nodeWidth / 2 + (role === "source" || n.type === "input" || n.type === "module" ? 22 : 36);
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", String(textX));
      text.setAttribute("y", String(p.y - 4));
      text.setAttribute("fill", String(state === "frozen" ? "#ffffff" : "#0f172a"));
      text.setAttribute("font-family", "var(--mono)");
      text.setAttribute("font-size", "14px");
      text.setAttribute("font-weight", "700");
      text.innerHTML = graphNodeLabel(n);
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      const liveVal = !isGhost && (role === "source" || n.type === "input") ? replay.values.get(n.id) : void 0;
      const stateLabel = state === "cancelled" ? cancelInfo?.origin === false ? "early return (upstream)" : "early return" : state;
      const cancelDetail = cancelInfo ? cancelInfo.origin ? ` · ${cancelInfo.reason || "req(FALSE)"}` : ` · from ${nodeDisplayName(cancelInfo.cause || "upstream")}` : "";
      title.textContent = `${nodeDisplayName(n)}${isGhost ? "" : " · " + stateLabel}${cancelDetail}${isIsolatedNode ? " · isolated" : ""}${n.line ? " · line " + n.line : ""}${liveVal ? " · " + liveVal : ""}`;
      const duration = replay.calculationTimes.get(n.id);
      const showDuration = duration !== void 0 && document.documentElement.dataset.calculationTime !== "false";
      const timing = showDuration ? ` · ${formatDuration(duration)}` : "";
      title.textContent += timing;
      g.appendChild(title);
      g.appendChild(text);
      const subText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      subText.setAttribute("x", String(textX));
      subText.setAttribute("y", String(p.y + 14));
      subText.setAttribute("fill", String(state === "frozen" ? "#e2e8f0" : "#1e293b"));
      subText.setAttribute("font-size", "12px");
      const totalModNodes = n.module ? totalNodesByModule.get(n.module) || n.members.length : n.members ? n.members.length : 0;
      const modCountText = n.members && n.members.length < totalModNodes ? `${n.members.length}/${totalModNodes} nodes` : `${n.members ? n.members.length : 0} node${n.members && n.members.length === 1 ? "" : "s"}`;
      const shortVal = liveVal ? ` · ${liveVal.length > 22 ? liveVal.slice(0, 21) + "…" : liveVal}` : "";
      const isolatedTag = isIsolatedNode ? " · isolated" : "";
      const stateText = isGhost ? "" : ` · ${stateLabel}${isolatedTag}${timing}${shortVal}`;
      subText.textContent = n.type === "module" ? modCountText : kind.label + stateText;
      g.appendChild(subText);
      if (n.type === "module") {
        title.textContent = `Module ${n.module}. Double-click to filter to it.`;
        const expand = document.createElementNS("http://www.w3.org/2000/svg", "g");
        expand.setAttribute("class", "module-toggle-icon");
        expand.setAttribute("transform", `translate(${p.x + nodeWidth / 2 - 28}, ${p.y - nodeHeight / 2 + 4})`);
        expand.innerHTML = `<rect width="24" height="24" rx="5"/><path d="M13.5 6.5h4v4M17.5 6.5 13 11M10.5 17.5h-4v-4M6.5 17.5 11 13"/><title>Expand ${escapeHTML(n.module)}</title>`;
        expand.onclick = (e) => {
          e.stopPropagation();
          toggleModule(n.module);
        };
        expand.ondblclick = (e) => e.stopPropagation();
        g.appendChild(expand);
      }
      const execCount = execCounts.get(n.id) || 0;
      if (execCount > 1) {
        const badgeG = document.createElementNS("http://www.w3.org/2000/svg", "g");
        badgeG.setAttribute("class", "node-exec-badge");
        const badgeWidth = 34;
        const badgeHeight = 18;
        const hasRightChevron = role === "source" || n.type === "input" || role === "conductor" || n.type === "calc";
        const badgeX = p.x + nodeWidth / 2 - badgeWidth - (hasRightChevron ? 28 : 10);
        const badgeY = p.y - nodeHeight / 2 - 9;
        const badgeRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        badgeRect.setAttribute("x", String(badgeX));
        badgeRect.setAttribute("y", String(badgeY));
        badgeRect.setAttribute("width", String(badgeWidth));
        badgeRect.setAttribute("height", String(badgeHeight));
        badgeRect.setAttribute("rx", "9");
        badgeRect.setAttribute("fill", String(isLight ? "#f1f5f9" : "#1e293b"));
        badgeRect.setAttribute("stroke", String(isLight ? "#cbd5e1" : "#475569"));
        badgeRect.setAttribute("stroke-width", "1.2");
        badgeRect.setAttribute("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.18))");
        badgeG.appendChild(badgeRect);
        const badgeText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        badgeText.setAttribute("x", String(badgeX + badgeWidth / 2));
        badgeText.setAttribute("y", String(badgeY + 12));
        badgeText.setAttribute("text-anchor", "middle");
        badgeText.setAttribute("fill", String(isLight ? "#475569" : "#94a3b8"));
        badgeText.setAttribute("font-size", "10px");
        badgeText.setAttribute("font-weight", "700");
        badgeText.textContent = `${execCount}×`;
        badgeG.appendChild(badgeText);
        const badgeTitle = document.createElementNS("http://www.w3.org/2000/svg", "title");
        badgeTitle.textContent = `Executed ${execCount} times during session`;
        badgeG.appendChild(badgeTitle);
        g.appendChild(badgeG);
      }
      svg.appendChild(g);
    });
    updateActiveCallout();
  }
  function collectVisibleFamily(startId) {
    const family = /* @__PURE__ */ new Set([startId]);
    for (const adj of [visibleAdjUp, visibleAdjDown]) {
      const queue = [startId];
      const seen = /* @__PURE__ */ new Set([startId]);
      for (let i = 0; i < queue.length; i++) {
        const neighbors = adj.get(queue[i]);
        if (!neighbors) continue;
        for (const next of neighbors) {
          if (!seen.has(next)) {
            seen.add(next);
            family.add(next);
            queue.push(next);
          }
        }
      }
    }
    return family;
  }
  function applyHoverHighlight(target) {
    cancelAnimationFrame(hoverHighlightFrame);
    activeHoverTarget = target;
    hoverHighlightFrame = requestAnimationFrame(() => {
      const graph = document.getElementById("graph-content");
      if (!graph) return;
      graph.querySelectorAll(".is-hover-connected").forEach((el) => el.classList.remove("is-hover-connected"));
      graph.querySelectorAll(".is-hovered-target").forEach((el) => el.classList.remove("is-hovered-target"));
      if (target !== null) {
        const family = target.kind === "node" ? collectVisibleFamily(target.id) : collectVisibleEdgeFamily(target.from, target.to);
        graph.querySelectorAll(".graph-node").forEach((node) => {
          if (node.dataset.id && family.has(node.dataset.id)) {
            node.classList.add("is-hover-connected");
            if (target.kind === "node" && node.dataset.id === target.id) {
              node.classList.add("is-hovered-target");
            }
          }
        });
        graph.querySelectorAll(".graph-edge").forEach((edge) => {
          if (edge.dataset.from && edge.dataset.to && family.has(edge.dataset.from) && family.has(edge.dataset.to)) {
            edge.classList.add("is-hover-connected");
            if (target.kind === "edge" && edge.dataset.from === target.from && edge.dataset.to === target.to) {
              edge.classList.add("is-hovered-target");
            }
          }
        });
      }
      graph.classList.toggle("has-hover-highlight", target !== null);
      if (target === null) {
        showNodeCallout(focusedNodeId || null);
      } else if (target.kind === "edge") {
        showNodeCallout(null);
      }
    });
  }
  function scheduleHoverHighlight(target) {
    applyHoverHighlight(target);
    if (hoverDebounceTimer) {
      clearTimeout(hoverDebounceTimer);
      hoverDebounceTimer = null;
    }
    if (target.kind === "node") {
      hoverDebounceTimer = setTimeout(() => {
        hoverDebounceTimer = null;
        if (activeHoverTarget?.kind === "node" && activeHoverTarget.id === target.id) {
          showNodeCallout(target.id);
        }
      }, HOVER_DEBOUNCE_MS);
    } else {
      showNodeCallout(null);
    }
  }
  function clearHoverHighlight() {
    if (hoverDebounceTimer) {
      clearTimeout(hoverDebounceTimer);
      hoverDebounceTimer = null;
    }
    if (activeHoverTarget !== null) {
      applyHoverHighlight(null);
    }
  }
  function highlightDependencies(nodeId) {
    if (nodeId === null) {
      clearHoverHighlight();
    } else {
      scheduleHoverHighlight({ kind: "node", id: nodeId });
    }
  }
  function resetHighlight() {
    highlightDependencies(null);
  }
  function seekTo(step, fromVideo = false, mediaTime = null) {
    const events = reactlogData.events || reactlogData.log || [];
    currentStep = Math.max(0, Math.min(step, events.length - 1));
    document.getElementById("scrubber-range").value = currentStep;
    document.getElementById("step-display").textContent = `Step ${currentStep} / ${Math.max(0, events.length - 1)}`;
    document.querySelectorAll(".event-item").forEach((item) => {
      const stepNum = Number(item.getAttribute("data-step"));
      const isCur = stepNum === currentStep;
      item.classList.toggle("is-current", isCur);
      if (isCur) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        item.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
    const ev = events[currentStep];
    const evNodeId = ev && (ev.node_id || ev.id);
    if (!focusedNodeId && !selectedEdge && !focusedEdge && evNodeId) {
      const lineageSet = getActiveLineageSet();
      if (!lineageSet || lineageSet.has(evNodeId)) {
        selectedNodeId = evNodeId;
      }
    }
    renderInspector();
    renderGraph();
    updateSourceHighlight();
    updateActionToast();
    updateFlushUI();
    renderRawJsonPanel();
    const evTime = ev && (ev.time_sec !== void 0 ? ev.time_sec : ev.time);
    const curSec = fromVideo && mediaTime !== null ? mediaTime : evTime !== void 0 ? evTime : 0;
    updateTraceTimelineScrubber(curSec);
    if (!fromVideo) {
      const video = document.getElementById("session-video");
      if (video && evTime !== void 0 && !isNaN(evTime)) {
        try {
          graphSeekTime = Math.max(0, evTime);
          video.currentTime = graphSeekTime;
        } catch {
        }
      }
    }
  }
  function updateActionToast() {
    const events = reactlogData.events || reactlogData.log || [];
    const ev = events[currentStep];
    const toast = document.getElementById("live-action-toast");
    if (!toast) return;
    const act = ev ? ev.action || ev.event || "" : "";
    if (ev && (ev.phase === "interaction" || !["define", "analysisInit", "createContext", "sessionInit"].includes(act)) && (act === "inputChange" || act === "userClick" || act === "userAction" || act === "outputUpdated" || act === "valueChange")) {
      const evTime = ev.time_sec !== void 0 ? ev.time_sec : ev.time;
      const timeStr = evTime !== void 0 ? `[${formatTime(evTime)}] ` : "";
      toast.innerHTML = `${ICONS.video} ${escapeHTML(timeStr)}${escapeHTML(formatEventDetails(ev) || act)}`;
      toast.hidden = false;
    } else {
      toast.hidden = true;
    }
  }
  var disconnectVideo;
  function setupVideoSync() {
    const video = document.getElementById("session-video");
    if (!video) return;
    const speedSelect = document.querySelector("#video-speed-select");
    document.getElementById("video-speed-setting").hidden = false;
    speedSelect.onchange = () => {
      video.playbackRate = Number(speedSelect.value);
    };
    const btn = document.getElementById("btn-play");
    const syncStatus = document.getElementById("video-sync-status");
    const updatePlayButton = (playing) => {
      if (!btn) return;
      btn.textContent = playing ? "❚❚ Pause" : "▶ Play";
      btn.setAttribute("aria-label", String(playing ? "Pause recording" : "Play recording"));
      btn.title = playing ? "Pause recording" : "Play recording";
    };
    const updateSyncStatus = (message) => {
      if (syncStatus) syncStatus.textContent = `● ${message}`;
    };
    const syncGraphToTime = (curSec) => {
      if (video.paused && graphSeekTime !== null && Math.abs(curSec - graphSeekTime) < 0.05) return;
      graphSeekTime = null;
      syncGraphToPlaybackTime(curSec);
    };
    const stopFrameSync = () => {
      if (videoFrameRequest === null) return;
      if (videoFrameRequestKind === "video" && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(videoFrameRequest);
      } else if (videoFrameRequestKind === "animation") {
        cancelAnimationFrame(videoFrameRequest);
      }
      videoFrameRequest = null;
      videoFrameRequestKind = null;
    };
    const syncVideoFrame = (_now, metadata) => {
      videoFrameRequest = null;
      videoFrameRequestKind = null;
      if (video.paused || video.ended) return;
      const mediaTime = metadata && Number.isFinite(metadata.mediaTime) ? metadata.mediaTime : video.currentTime;
      syncGraphToTime(mediaTime);
      requestNextFrame();
    };
    const requestNextFrame = () => {
      if (videoFrameRequest !== null || video.paused || video.ended) return;
      if (typeof video.requestVideoFrameCallback === "function") {
        videoFrameRequestKind = "video";
        videoFrameRequest = video.requestVideoFrameCallback(syncVideoFrame);
      } else {
        videoFrameRequestKind = "animation";
        videoFrameRequest = requestAnimationFrame((now) => syncVideoFrame(now, null));
      }
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    disconnectVideo = () => {
      listeners.abort();
      stopFrameSync();
      speedSelect.onchange = null;
      disconnectVideo = void 0;
    };
    video.addEventListener("loadedmetadata", () => {
      updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
      if (video.duration && !isNaN(video.duration)) {
        maxSessionDuration = Math.max(maxSessionDuration, video.duration);
        const totalDisplay = document.getElementById("trace-total-time");
        if (totalDisplay) totalDisplay.textContent = formatTime(maxSessionDuration);
        initTraceTimeline();
      }
    }, { signal });
    video.addEventListener("play", () => {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      realtimePlayLastTick = null;
      graphSeekTime = null;
      isPlaying = true;
      updatePlayButton(true);
      updateSyncStatus("Following recording");
      requestNextFrame();
    }, { signal });
    video.addEventListener("pause", () => {
      isPlaying = false;
      stopFrameSync();
      updatePlayButton(false);
      updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
    }, { signal });
    video.addEventListener("ended", () => {
      isPlaying = false;
      stopFrameSync();
      updatePlayButton(false);
      updateSyncStatus("Recording complete");
    }, { signal });
    video.addEventListener("timeupdate", () => syncGraphToTime(video.currentTime), { signal });
    video.addEventListener("seeked", () => {
      syncGraphToTime(video.currentTime);
      if (video.paused && !video.ended) updateSyncStatus(`Paused at ${formatTime(video.currentTime)}`);
    }, { signal });
  }
  function updateSourceHighlight() {
    const events = reactlogData.events || reactlogData.log || [];
    const ev = events[currentStep];
    const isMark = ["mark", "userMark"].includes(ev?.action || ev?.event || "");
    const isError = isErrorEvent(ev);
    const eventNode = nodeIndex.get(ev?.node_id || ev?.reactId || ev?.id);
    const selected = nodeIndex.get(selectedNodeId);
    const target = (isMark || isError) && ev?.line ? ev : isError ? eventNode : selected?.line ? selected : eventNode;
    const panel = document.getElementById("source-panel");
    panel.querySelector(".source-line.is-active")?.classList.remove("is-active", "is-mark", "is-error");
    if (!Number.isInteger(target?.line)) return;
    if (target.source_file && target.source_file !== displayedSourceFile) {
      showSourceFile(target.source_file);
      if (target.source_file !== displayedSourceFile) return;
    }
    const line = panel.querySelector(`.source-line[data-line="${target.line}"]`);
    if (!line) return;
    line.classList.add("is-active");
    if (isMark && target === ev) line.classList.add("is-mark");
    if (isError) line.classList.add("is-error");
    if (!panel.hidden) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      line.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  function togglePlay() {
    const video = document.getElementById("session-video");
    if (video && playbackSpeed === "realtime") {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      realtimePlayLastTick = null;
      if (video.paused) {
        const atVideoEnd = video.ended || Number.isFinite(video.duration) && video.duration > 0 && video.currentTime >= video.duration - 0.05;
        if (atVideoEnd) {
          video.currentTime = 0;
          seekTo(0, true);
        }
        video.play().catch(() => void 0);
      } else {
        video.pause();
      }
      return;
    }
    if (video && !video.paused) {
      video.pause();
    }
    const events = reactlogData.events || reactlogData.log || [];
    isPlaying = !isPlaying;
    const btn = document.getElementById("btn-play");
    if (btn) {
      btn.textContent = isPlaying ? "❚❚ Pause" : "▶ Play";
      btn.setAttribute("aria-label", String(isPlaying ? "Pause timeline" : "Play timeline"));
    }
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    realtimePlayLastTick = null;
    if (isPlaying) {
      if (playbackSpeed === "realtime") {
        if (currentTimelineTime >= maxSessionDuration - 0.01 || currentStep >= events.length - 1) {
          currentTimelineTime = 0;
          seekTo(0, true, 0);
        }
        realtimePlayLastTick = performance.now();
        playTimer = setInterval(() => {
          const now = performance.now();
          const dt = Math.max(0, (now - (realtimePlayLastTick || now)) / 1e3);
          realtimePlayLastTick = now;
          const nextSec = Math.min(maxSessionDuration, currentTimelineTime + dt);
          syncGraphToPlaybackTime(nextSec);
          if (nextSec >= maxSessionDuration) {
            togglePlay();
          }
        }, 50);
      } else {
        const last = events.length - 1;
        let fromStart = findVisibleStep(currentStep + 1, last, 1) === null;
        playTimer = setInterval(() => {
          const step = findVisibleStep(fromStart ? 0 : currentStep + 1, last, 1);
          fromStart = false;
          if (step === null) togglePlay();
          else seekTo(step);
        }, PLAY_STEP_MS);
      }
    }
  }
  function findVisibleStep(start, end, direction) {
    const events = replayTrace.log;
    const scopeByActivity = currentViewMode === "flush" && !focusedNodeId || selectedStageFilter;
    let lastScope;
    let representatives = /* @__PURE__ */ new Map();
    function hasVisibleActivity(step) {
      const event = events[step];
      if (event.action === "userMark" || event.action === "mark") return true;
      if (!event.reactId && !event.invalidated_node_ids?.length) return false;
      if (hiddenIsolateRemoveSteps.has(step) || event.action === "isolateInvalidateStart" || event.action === "isolateInvalidateEnd" || event.action === "invalidateEnd" || event.action === "define" || event.action === "createContext" || event.action === "asyncStart" || event.action === "asyncStop") {
        return false;
      }
      const scope = scopeByActivity ? getCurrentFlushIndex(step) : 0;
      if (scope !== lastScope) {
        representatives = new Map(getScopedNodes(step).map((node) => [node.id, graphRepresentative(node)]));
        lastScope = scope;
      }
      const target = event.reactId ? representatives.get(event.reactId) : void 0;
      if (event.action === "dependsOn" || event.action === "dependsOnRemove") {
        const source = event.depOnReactId ? representatives.get(event.depOnReactId) : void 0;
        return Boolean(source && target && source !== target);
      }
      return Boolean(target || event.invalidated_node_ids?.some((id) => representatives.has(id)));
    }
    function idleAt(step) {
      const event = events[step];
      return event !== void 0 && isIdleEvent(event);
    }
    for (let step = start; step >= 0 && step < events.length && direction * (end - step) >= 0; step += direction) {
      if (!idleAt(step)) {
        if (hasVisibleActivity(step)) return step;
        continue;
      }
      if (idleAt(step - 1) && idleAt(step + 1)) continue;
      let preceding = step - 1;
      while (idleAt(preceding)) preceding--;
      for (; preceding >= 0 && !idleAt(preceding); preceding--) {
        const event = events[preceding];
        if (event.reactId || event.invalidated_node_ids?.length) {
          if (hasVisibleActivity(preceding)) return step;
          break;
        }
      }
    }
    return null;
  }
  function syncGraphToPlaybackTime(seconds) {
    const events = reactlogData.events || reactlogData.log || [];
    let last = events.length - 1;
    while (last >= 0) {
      const event = events[last];
      if ((event.time_sec ?? event.time ?? 0) <= seconds) break;
      last--;
    }
    const step = findVisibleStep(last, 0, -1);
    if (step !== null && step !== currentStep) seekTo(step, true, seconds);
    else updateTraceTimelineScrubber(seconds);
  }
  function stepForward() {
    const step = findVisibleStep(currentStep + 1, replayTrace.log.length - 1, 1);
    if (step !== null) seekTo(step);
  }
  function stepBack() {
    const step = findVisibleStep(currentStep - 1, 0, -1);
    if (step !== null) seekTo(step);
  }
  function resetTimeline() {
    seekTo(0);
  }
  function nodeSearchScore(node, query) {
    const qStr = String(query || "");
    const qLower = qStr.toLowerCase();
    const moduleOnly = qLower.startsWith("module:");
    if (moduleOnly) {
      const needle2 = qLower.slice(7).trim();
      const module = String(nodeGroup(node) || "__root__").toLowerCase();
      if (moduleNames.has(needle2)) return module === needle2 ? 0 : Infinity;
      return !needle2 || module.includes(needle2) ? 0 : Infinity;
    }
    const idOnly = qLower.startsWith("id:");
    const needle = (idOnly ? qLower.slice(3) : qLower).trim();
    if (!needle) return 0;
    if (idOnly) {
      const nid = String(node.id || "").toLowerCase();
      const nlabel = String(node.label || "").toLowerCase();
      const nname = String(node.name || "").toLowerCase();
      if (nid === needle || nid.endsWith(":" + needle) || nlabel === needle || nname === needle) return 0;
      if (nid.includes(needle) || nlabel.includes(needle) || nname.includes(needle)) return 1;
      return Infinity;
    }
    const parsed = parseSearchRegex(qStr);
    if (parsed.isRegexQuery) {
      if (!parsed.regex) return Infinity;
      const fields2 = [node.id, node.label, node.name, node.module, node.group, node.type, node.role];
      for (let i = 0; i < fields2.length; i++) {
        const str = String(fields2[i] || "");
        if (parsed.regex.test(str)) return i < 3 ? 0.5 : 1.5;
      }
      return Infinity;
    }
    const fields = [node.id, node.label, node.name, node.type, node.role, node.module, node.group];
    let best = Infinity;
    fields.forEach((field) => {
      const value = String(field || "").toLowerCase();
      if (value === needle) best = Math.min(best, 0);
      else if (value.includes(needle)) best = Math.min(best, 1 + value.indexOf(needle) / Math.max(1, value.length));
      else {
        let pos = 0;
        for (const char of value) if (char === needle[pos]) pos++;
        if (pos === needle.length) best = Math.min(best, 3 + value.length / 1e3);
      }
    });
    return best;
  }
  function closeSearchChoices() {
    document.getElementById("search-results").hidden = true;
    document.getElementById("search-input").setAttribute("aria-expanded", "false");
    document.querySelector(".search-toggle").setAttribute("aria-expanded", "false");
  }
  function toggleSearchChoices() {
    if (!document.getElementById("search-results").hidden) closeSearchChoices();
    else {
      handleSearch(document.getElementById("search-input").value, false);
      document.getElementById("search-input").focus();
    }
  }
  function clearSearchFilter() {
    selectedSearchNodeId = null;
    focusedNodeId = null;
    selectedNodeId = null;
    selectedEdge = null;
    focusedEdge = null;
    selectedEdge = null;
    focusedEdge = null;
    searchQuery = "";
    searchRawQuery = "";
    searchMatchedNodeIds.clear();
    document.getElementById("search-input").value = "";
    syncSearchClearButton();
    closeSearchChoices();
    refreshExploration();
    renderInspector();
    updateSourceHighlight();
    updateTraceTimelineScrubber(getCurrentStepTime());
    fitGraph();
  }
  function handleSearch(q, isTyping = true) {
    const trimmed = (q || "").trim();
    const rawQuery = trimmed.toLowerCase();
    if (isTyping) {
      searchRawQuery = trimmed;
      searchQuery = rawQuery;
      if (!rawQuery) {
        selectedSearchNodeId = null;
        focusedNodeId = null;
        selectedNodeId = null;
        focusedEdge = null;
        selectedEdge = null;
      } else {
        if (selectedSearchNodeId) {
          const selNode = nodeIndex.get(selectedSearchNodeId);
          if (!selNode || rawQuery !== nodeDisplayName(selNode).toLowerCase()) {
            selectedSearchNodeId = null;
            focusedNodeId = null;
            selectedNodeId = null;
          }
        }
        if (focusedEdge) {
          const edgeQuery = `${nodeDisplayName(focusedEdge.from)} -> ${nodeDisplayName(focusedEdge.to)}`.toLowerCase();
          if (rawQuery !== edgeQuery) {
            focusedEdge = null;
            selectedEdge = null;
          }
        }
      }
    } else {
      searchRawQuery = trimmed;
      searchQuery = rawQuery;
    }
    syncSearchClearButton();
    const dropdownQuery = !isTyping && (selectedSearchNodeId || focusedEdge) ? "" : searchRawQuery || searchQuery;
    const dropdownLower = dropdownQuery.toLowerCase();
    const parsed = parseSearchRegex(dropdownQuery);
    const results = document.getElementById("search-results");
    results.replaceChildren();
    results.hidden = false;
    document.getElementById("search-input").setAttribute("aria-expanded", "true");
    document.querySelector(".search-toggle").setAttribute("aria-expanded", "true");
    {
      const matches = filterItems(
        filterItems(reactlogData.nodes || [], (n) => dropdownLower || n.id === selectedSearchNodeId || (!hideClientData || !isClientDataNode(n)) && (!changedNodesOnly || !changedNodeIds || changedNodeIds.has(n.id))).map((n) => ({ node: n, score: dropdownQuery ? nodeSearchScore(n, dropdownQuery) : n.id === selectedSearchNodeId ? -1 : 0 })),
        (m) => Number.isFinite(m.score)
      ).sort((a, b) => a.score - b.score);
      const isEdgeText = dropdownLower.includes("->") || dropdownLower.includes("→");
      const edgeMatches = dropdownLower && (matches.length === 0 || isEdgeText) ? findMatchingEdges(dropdownLower, parsed.regex) : [];
      const totalCount = matches.length + edgeMatches.length;
      const summary = document.createElement("div");
      summary.className = "search-summary";
      summary.setAttribute("role", "status");
      summary.textContent = totalCount ? `${totalCount} matches${totalCount > 50 ? " · showing first 50" : ""}${selectedSearchNodeId ? " · click checked item to clear" : " · ↓ to select"}` : "0 matches. Try a node name, regex, or module:name. Press Escape to clear.";
      results.appendChild(summary);
      const moduleQuery = dropdownLower.startsWith("module:") || dropdownLower.startsWith("id:") ? "" : dropdownLower;
      const moduleSizes = /* @__PURE__ */ new Map();
      (reactlogData.nodes || []).forEach((n) => {
        if (nodeGroup(n)) moduleSizes.set(nodeGroup(n), (moduleSizes.get(nodeGroup(n)) || 0) + 1);
      });
      [...moduleSizes].filter(([name]) => moduleQuery && name.toLowerCase().includes(moduleQuery)).sort(([a], [b]) => a.length - b.length).slice(0, 5).forEach(([name, size]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-option search-module";
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", "false");
        button.innerHTML = '<span class="search-item-main"><span class="search-check" aria-hidden="true"></span><span><b>module: ' + escapeHTML(name) + '</b></span></span><span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">' + size + " node" + (size === 1 ? "" : "s") + "</span>";
        button.onclick = () => filterToModule(name);
        results.appendChild(button);
      });
      edgeMatches.slice(0, 20).forEach((em) => {
        const isSelected = Boolean(focusedEdge && focusedEdge.from === em.from && focusedEdge.to === em.to);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-option search-edge" + (isSelected ? " is-selected" : "");
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", String(isSelected));
        const checkSvg = '<span class="search-check" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
        button.innerHTML = '<span class="search-item-main">' + checkSvg + "<span><b>" + escapeHTML(`${em.fromLabel} → ${em.toLabel}`) + '</b></span></span><span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">Dependency</span>';
        button.onclick = () => {
          if (isSelected) {
            clearSearchFilter();
            return;
          }
          filterLineageForEdge(em.from, em.to);
          openSecondaryTimelineForFlush();
        };
        results.appendChild(button);
      });
      matches.slice(0, 50).forEach(({ node }) => {
        const isSelected = selectedSearchNodeId === node.id;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-option" + (isSelected ? " is-selected" : "");
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", String(isSelected));
        const kind = nodeKind(node);
        const checkSvg = '<span class="search-check" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
        button.innerHTML = '<span class="search-item-main">' + checkSvg + "<span><b>" + nodeLabelHTML(node) + '</b></span></span><span style="color:var(--text-muted);font-size:0.68rem;flex-shrink:0;">' + escapeHTML(kind.label) + "</span>";
        button.onclick = () => {
          if (isSelected) {
            clearSearchFilter();
            return;
          }
          filterLineageForNode(node.id);
          openSecondaryTimelineForFlush();
        };
        results.appendChild(button);
      });
    }
    refreshExploration();
    fitGraph();
  }
  function resetGraphView() {
    toggleSettingsMenu(false);
    selectedNodeId = null;
    focusedNodeId = null;
    selectedEdge = null;
    focusedEdge = null;
    selectedSearchNodeId = null;
    if (secondaryTimelineMode === "node") {
      closeSecondaryTimeline();
    }
    searchQuery = "";
    searchRawQuery = "";
    searchMatchedNodeIds.clear();
    selectedStageFilter = null;
    hideClientData = false;
    changedNodesOnly = false;
    document.getElementById("search-input").value = "";
    closeSearchChoices();
    activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
    if (currentViewMode !== "highlight") setViewMode("highlight");
    setPlaybackSpeed("step");
    refreshExploration();
    renderInspector();
    updateTraceTimelineScrubber(getCurrentStepTime());
    fitGraph();
  }
  function handleSearchKey(event) {
    const input = document.getElementById("search-input");
    const results = document.getElementById("search-results");
    const buttons = Array.from(results.querySelectorAll("button"));
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (!input.value && !searchQuery) {
        const open = !results.hidden;
        if (open) input.focus();
        else document.activeElement?.blur();
        closeSearchChoices();
        return;
      }
      input.value = "";
      handleSearch("");
      input.focus();
      closeSearchChoices();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (results.hidden || !buttons.length) return;
      event.preventDefault();
      const index = buttons.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? (index + 1) % buttons.length : index <= 0 ? buttons.length - 1 : index - 1;
      buttons[next].focus();
    } else if (event.key === "Enter" && event.target === input && !results.hidden && buttons.length) {
      event.preventDefault();
      buttons[0].click();
    }
  }
  function setupPanZoom() {
    const svg = document.querySelector("#reactlog-svg");
    if (!svg) return;
    if (svg.dataset.panZoomBound) return;
    svg.dataset.panZoomBound = "true";
    svg.addEventListener("mousedown", (e) => {
      if (e.target.closest(".graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon")) return;
      isPanning = true;
      didPan = false;
      panOrigin = { x: e.clientX, y: e.clientY };
      startPan = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
    });
    svg.addEventListener("click", (e) => {
      if (didPan || e.target.closest(".graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon")) return;
      if (focusedNodeId || selectedNodeId || selectedEdge) clearNodeSelection();
    });
    svg.addEventListener("dblclick", (e) => {
      if (e.target.closest(".graph-node, .graph-edge, .graph-edge-hit, .module-collapse-btn, .module-toggle-icon")) return;
      if (focusedNodeId || selectedNodeId || selectedEdge || focusedEdge || searchQuery || selectedSearchNodeId) clearSearchFilter();
    });
    let moduleHoverFrame = 0;
    let hoveredModule;
    function setHoveredModule(box) {
      if (hoveredModule === box) return;
      hoveredModule?.classList.remove("is-hovered");
      box?.classList.add("is-hovered");
      hoveredModule = box;
    }
    svg.addEventListener("mousemove", ({ clientX, clientY }) => {
      cancelAnimationFrame(moduleHoverFrame);
      moduleHoverFrame = requestAnimationFrame(() => {
        const box = Array.from(svg.querySelectorAll(".module-box")).find((module) => {
          const rect = module.firstElementChild.getBoundingClientRect();
          return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
        });
        setHoveredModule(box);
      });
    });
    svg.addEventListener("mouseleave", () => {
      cancelAnimationFrame(moduleHoverFrame);
      setHoveredModule();
    });
    window.addEventListener("mousemove", (e) => {
      if (!isPanning) return;
      if (!didPan && Math.hypot(e.clientX - panOrigin.x, e.clientY - panOrigin.y) > 4) didPan = true;
      panOffset = { x: e.clientX - startPan.x, y: e.clientY - startPan.y };
      applyZoom();
    });
    window.addEventListener("mouseup", () => isPanning = false);
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      const rect = svg.getBoundingClientRect();
      zoomAt(delta, e.clientX - rect.left, e.clientY - rect.top);
    });
  }
  function applyZoom() {
    const g = document.getElementById("viewport-g");
    if (g) {
      g.setAttribute("transform", `translate(${panOffset.x}, ${panOffset.y}) scale(${zoomLevel})`);
      g.classList.toggle("is-zoomed-out", zoomLevel < 0.65);
    }
    updateActiveCallout();
  }
  function zoomAt(factor, x, y) {
    const svg = document.getElementById("reactlog-svg");
    x = x ?? svg.clientWidth / 2;
    y = y ?? svg.clientHeight / 2;
    const next = Math.max(Math.min(1e-3, zoomLevel), Math.min(2.5, zoomLevel * factor));
    const ratio = next / zoomLevel;
    panOffset = { x: x - (x - panOffset.x) * ratio, y: y - (y - panOffset.y) * ratio };
    zoomLevel = next;
    applyZoom();
  }
  function zoomIn() {
    zoomAt(1.2);
  }
  function zoomOut() {
    zoomAt(0.8);
  }
  function resetZoom() {
    zoomLevel = 1;
    panOffset = { x: 0, y: 0 };
    applyZoom();
  }
  function fitGraph() {
    const svg = document.getElementById("reactlog-svg");
    const g = document.getElementById("graph-content");
    if (!svg || !g || !g.childElementCount) return;
    const box = g.getBBox();
    const width = svg.clientWidth, height = svg.clientHeight;
    if (!width || !height || !box.width || !box.height) return;
    zoomLevel = Math.min(1, Math.max(1, width - 48) / box.width, Math.max(1, height - 96) / box.height);
    panOffset = {
      x: (width - box.width * zoomLevel) / 2 - box.x * zoomLevel,
      y: (height - box.height * zoomLevel) / 2 - box.y * zoomLevel
    };
    applyZoom();
  }
  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
  }
  function updateFullscreenButton() {
    const btn = document.getElementById("btn-fullscreen");
    if (!btn) return;
    const fs = isFullscreen();
    btn.setAttribute("aria-label", String(fs ? "Exit full screen" : "Full screen"));
    btn.title = fs ? "Exit full screen" : "Full screen";
    btn.innerHTML = fs ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>' : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
  }
  function toggleFullscreen() {
    if (!isFullscreen()) {
      const root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => void 0);
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      } else if (root.msRequestFullscreen) {
        root.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => void 0);
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  }
  document.addEventListener("fullscreenchange", () => {
    updateFullscreenButton();
    setTimeout(fitGraph, 100);
  });
  document.addEventListener("webkitfullscreenchange", () => {
    updateFullscreenButton();
    setTimeout(fitGraph, 100);
  });
  var SOURCE_NODE_TYPES = /* @__PURE__ */ new Set([
    "input",
    "reactiveval",
    "reactivevalueskey",
    "reactivevaluesnames",
    "reactivevaluesaslist",
    "reactivevaluesaslistall"
  ]);
  function classifyNodeType(ntype, nid, label) {
    const ctype = String(ntype || "calc").toLowerCase();
    if (SOURCE_NODE_TYPES.has(ctype) || nid.startsWith("input:") || nid.startsWith("input$")) {
      return { role: "source", ctype: "input" };
    }
    if (["observer", "output", "effect"].includes(ctype) || nid.startsWith("output:") || nid.startsWith("output$") || nid.startsWith("effect:")) {
      const isEffect = ctype === "effect" || nid.startsWith("effect:") || ctype === "observer" && !nid.startsWith("output:") && !nid.startsWith("output$") && /^(?:observe(?:Event)?\b|reactive\.effect\b)/i.test(label);
      return { role: "observer", ctype: isEffect ? "effect" : "output" };
    }
    if (["calc", "reactive", "observable"].includes(ctype)) {
      return { role: "conductor", ctype: "calc" };
    }
    return { role: "conductor", ctype };
  }
  var R_SENTINEL_IDS = /* @__PURE__ */ new Set(["rNoCtxReactId", "rNoCtx", "rDummyReactId"]);
  function normalizeReactlogData(loadedData) {
    checkTraceVersion(loadedData?.trace_version);
    if (!loadedData || typeof loadedData !== "object") {
      return loadedData;
    }
    if (!Array.isArray(loadedData) && Array.isArray(loadedData.nodes) && Array.isArray(loadedData.events)) {
      const hasSentinel = loadedData.nodes.some((n) => n && R_SENTINEL_IDS.has(String(n.reactId || n.id || "")));
      if (!hasSentinel) {
        return loadedData;
      }
      return {
        ...loadedData,
        nodes: loadedData.nodes.filter((n) => n && !R_SENTINEL_IDS.has(String(n.reactId || n.id || ""))),
        edges: Array.isArray(loadedData.edges) ? loadedData.edges.filter((e) => e && !R_SENTINEL_IDS.has(String(e.from || "")) && !R_SENTINEL_IDS.has(String(e.to || ""))) : []
      };
    }
    const entries = Array.isArray(loadedData) ? loadedData : loadedData.log || loadedData.events || loadedData.entries || [];
    const rawEvents = entries.filter((entry) => entry && typeof entry === "object");
    const nodesMap = /* @__PURE__ */ Object.create(null);
    const edgesMap = /* @__PURE__ */ new Map();
    const normEvents = [];
    const invalidations = /* @__PURE__ */ new Set(["invalidate", "invalidateStart", "propagate"]);
    let minEpochTime = Infinity;
    let isEpoch = false;
    rawEvents.forEach((item) => {
      const t = Number(item.time || item.time_sec || Number(item.timestamp || 0) / 1e3 || 0);
      if (t > 1e5) isEpoch = true;
      if (t > 0 && t < minEpochTime) minEpochTime = t;
    });
    const baseEpoch = isEpoch && isFinite(minEpochTime) ? minEpochTime : 0;
    rawEvents.forEach((item) => {
      const act = item.action || item.event || "";
      const nid = item.reactId || item.node_id || item.id;
      if (!nid || R_SENTINEL_IDS.has(String(nid))) return;
      const rawLbl = item.label || item.node_label;
      const existing = nodesMap[nid];
      if (!existing || act === "define" || rawLbl && rawLbl !== nid && (!existing.label || existing.label === nid)) {
        const ntype = item.type || item.node_type || existing?.type || "calc";
        const resolvedLbl = rawLbl && rawLbl !== nid ? String(rawLbl) : String(existing?.label || rawLbl || nid);
        const { role, ctype } = classifyNodeType(ntype, String(nid), resolvedLbl);
        const fallbackName = String(nid).includes(":") ? String(nid).split(":")[1] : String(nid).includes("$") ? String(nid).split("$")[1] : resolvedLbl !== String(nid) ? resolvedLbl : String(nid);
        nodesMap[nid] = {
          id: nid,
          name: fallbackName,
          type: ctype,
          role,
          label: resolvedLbl,
          line: item.line ?? existing?.line,
          module: item.module ?? existing?.module,
          render_type: item.render_type ?? existing?.render_type,
          source_file: item.source_file ?? existing?.source_file
        };
      }
    });
    const resolveNodeLabel = (id, fallback = "") => {
      const sid = String(id || "");
      const mapped = String(nodesMap[sid]?.label || "");
      const fb = String(fallback || "");
      if (mapped && mapped !== sid) return mapped;
      if (fb && fb !== sid) return fb;
      return mapped || fb || sid;
    };
    let initEnd = -1;
    for (const [index, entry] of rawEvents.entries()) {
      const action = entry.action || entry.event;
      if (["userClick", "userAction", "userMark"].includes(action)) break;
      if (initEnd >= 0 && action === "valueChange") {
        const id = String(entry.reactId || entry.node_id || entry.id || "");
        const label = String(entry.label || entry.node_label || "");
        if ((entry.type || entry.node_type) === "input" || id.startsWith("input:") || label.startsWith("input.")) break;
      }
      if (action === "queueEmpty") initEnd = index;
    }
    const isolateDepthBySession = /* @__PURE__ */ new Map();
    const contextSource = /* @__PURE__ */ new Map();
    rawEvents.forEach((item) => {
      if (Array.isArray(item.srcref) && item.srcfile && item.ctxId) {
        contextSource.set(item.ctxId, { source_file: String(item.srcfile), line: item.srcref[0], endLine: item.srcref[2] });
      }
      const node = nodesMap[item.reactId], source = contextSource.get(item.ctxId);
      if (node && source && node.line === void 0 && (item.action || item.event) === "enter") Object.assign(node, source);
    });
    rawEvents.forEach((item, rawIndex) => {
      const step = normEvents.length;
      const act = item.action || item.event || "";
      const sessKey = String(item.session || loadedData.session || "default");
      if (act === "isolateEnter") {
        isolateDepthBySession.set(sessKey, (isolateDepthBySession.get(sessKey) || 0) + 1);
      } else if (act === "isolateExit") {
        isolateDepthBySession.set(sessKey, Math.max(0, (isolateDepthBySession.get(sessKey) || 0) - 1));
      }
      const nid = item.reactId || item.node_id || item.id;
      const lbl = resolveNodeLabel(nid, item.label || item.node_label);
      const ntype = item.type || item.node_type || nodesMap[nid]?.type || "calc";
      const depFrom = item.depOnReactId || item.dependsOn || item.edge_from;
      const depTo = nid || item.reactId || item.edge_to;
      const depFromLbl = depFrom ? resolveNodeLabel(depFrom) : "";
      const depToLbl = depTo ? resolveNodeLabel(depTo, lbl) : lbl;
      const rawT = Number(item.time || item.time_sec || Number(item.timestamp || 0) / 1e3 || 0);
      const tSec = Math.max(0, baseEpoch > 0 ? rawT - baseEpoch : rawT);
      const tMs = Number(item.timestamp || tSec * 1e3);
      const prov = item.provenance || "observed";
      const phase = item.phase || (rawIndex <= initEnd || ["define", "analysisInit", "createContext", "sessionInit"].includes(act) ? "init" : "interaction");
      const isIsolated = Boolean(item.isolate || (isolateDepthBySession.get(sessKey) || 0) > 0);
      if (act === "dependsOn" && depFrom && depTo && !R_SENTINEL_IDS.has(String(depFrom)) && !R_SENTINEL_IDS.has(String(depTo))) {
        const edgeKey2 = `${depFrom}==>${depTo}`;
        const prevEdge = edgesMap.get(edgeKey2);
        if (!prevEdge) {
          edgesMap.set(edgeKey2, { from: depFrom, to: depTo, ...isIsolated ? { isolated: true } : {} });
        } else if (!isIsolated && prevEdge.isolated) {
          edgesMap.set(edgeKey2, { from: depFrom, to: depTo });
        }
      }
      let details = item.details;
      if (!details) {
        if (act === "define") details = `Defined reactive node '${lbl}'`;
        else if (act === "dependsOn") details = `Dependency: '${depFromLbl}' used by '${depToLbl}'`;
        else if (act === "dependsOnRemove") details = `Removed dependency: '${depFromLbl}' used by '${depToLbl}'`;
        else if (act === "invalidate" || act === "invalidateEnd") details = `Invalidated '${lbl}'`;
        else if (act === "invalidateStart") details = `Invalidating '${lbl}'`;
        else if (act === "valueChange" || act === "inputChange") details = `Value change for '${lbl}': ${item.value !== void 0 ? String(item.value) : ""}`;
        else if (act === "enter" || act === "wouldEvaluate") details = `Evaluating '${lbl}'`;
        else if (act === "exit" || act === "ordered") details = `Completed evaluation of '${lbl}'`;
        else if (act === "idle" || act === "queueEmpty") details = "Idle";
        else details = lbl ? `Event '${act}' on '${lbl}'` : `Event '${act}'`;
      }
      if (act === "userMark") {
        const label = String(item.label || "Bookmark");
        const title = `🔖 ${label}`;
        normEvents.push({
          step,
          action: act,
          event: act,
          node_label: title,
          label: title,
          type: "mark",
          phase: "interaction",
          session: sessKey,
          time: tSec,
          time_sec: tSec,
          provenance: prov,
          details: `User mark: ${label}`,
          line: item.line,
          source_file: item.source_file,
          mark_wave: {
            is_mark: true,
            start_step: step,
            end_step: step,
            start_time: tSec,
            end_time: tSec,
            trigger_label: title,
            short_label: `🔖 ${label.slice(0, 20)}`,
            human_action: `Mark: ${label}`
          }
        });
        return;
      }
      const isInvalidation = invalidations.has(act);
      normEvents.push({
        ...isInvalidation && {
          invalidated_node_ids: item.invalidated_node_ids || (nid ? [nid] : []),
          invalidated_node_labels: item.invalidated_node_labels || (lbl ? [lbl] : [])
        },
        step,
        ctxId: item.ctxId,
        action: act,
        event: act,
        id: nid,
        reactId: nid,
        node_id: nid,
        label: lbl,
        node_label: lbl,
        type: ntype,
        node_type: ntype,
        status: item.status || (act === "define" ? "discovered" : act === "invalidate" ? "affected" : "scheduled"),
        phase,
        provenance: prov,
        session: sessKey,
        time: tSec,
        time_sec: tSec,
        timestamp: tMs,
        value: item.value !== void 0 ? String(item.value) : null,
        depOnReactId: depFrom,
        edge_from: depFrom,
        edge_to: depTo,
        isolate: isIsolated,
        details,
        error: item.error,
        silentCancel: item.silentCancel,
        cancelled: item.cancelled,
        reason: item.reason,
        propagatedFrom: item.propagatedFrom,
        line: item.line,
        source_file: item.source_file,
        plot: item.plot
      });
    });
    const finalNodes = Object.values(nodesMap);
    const finalEdges = Array.from(edgesMap.values());
    return {
      success: true,
      version: !Array.isArray(loadedData) && loadedData.version || "1.0",
      session: !Array.isArray(loadedData) && loadedData.session || "default",
      title: loadedData.title,
      sources: loadedData.sources,
      entry_file: loadedData.entry_file,
      nodes: finalNodes,
      edges: finalEdges,
      events: normEvents,
      log: normEvents,
      summary: `Loaded Reactlog: ${finalNodes.length} nodes, ${finalEdges.length} edges, ${normEvents.length} log events`
    };
  }
  function loadReactlogObject(loadedData, title = "Reactlog") {
    const normalized = normalizeReactlogData(loadedData);
    if (!Array.isArray(normalized?.events)) throw new Error("Expected a Reactlog event list");
    clearInterval(playTimer);
    playTimer = null;
    isPlaying = false;
    realtimePlayLastTick = null;
    const video = document.querySelector("#session-video");
    video?.pause();
    if (video && !(normalized.video_path && normalized.video_path === reactlogData.video_path)) {
      disconnectVideo?.();
      document.getElementById("video-panel")?.remove();
      document.getElementById("video-tab")?.remove();
      document.getElementById("video-speed-setting").hidden = true;
    }
    const play = document.getElementById("btn-play");
    play.textContent = "▶ Play";
    play.setAttribute("aria-label", "Play timeline");
    play.title = "Play / Pause (Space)";
    reactlogData = normalized;
    document.title = normalized.title || title;
    document.querySelector(".brand-title").textContent = document.title;
    rawAppSource = null;
    displayedSourceFile = "";
    highlightedSourceCache.clear();
    if (isSourceDrawerOpen) toggleSourceDrawer();
    document.getElementById("insp-source-drawer").hidden = true;
    document.querySelector("#insp-source-code code").replaceChildren();
    document.getElementById("insp-source-refs").replaceChildren();
    document.querySelector("#source-panel code").replaceChildren();
    const sourceSelect = document.querySelector("#source-file-select");
    sourceSelect.replaceChildren();
    sourceSelect.hidden = true;
    showSidebarPanel("timeline");
    selectedSearchNodeId = null;
    activeBurstIndex = 0;
    selectedNodeId = null;
    focusedNodeId = null;
    selectedEdge = null;
    focusedEdge = null;
    collapsedModules.clear();
    graphSeekTime = null;
    currentStep = 0;
    searchQuery = "";
    searchRawQuery = "";
    searchMatchedNodeIds.clear();
    selectedStageFilter = null;
    document.getElementById("search-input").value = "";
    closeSearchChoices();
    activeRoles = /* @__PURE__ */ new Set(["source", "conductor", "observer", "effect", "output"]);
    hideClientData = true;
    changedNodesOnly = false;
    eventListScope = null;
    init();
  }
  function importReactlogJson() {
    document.getElementById("json-menu")?.hidePopover?.();
    document.getElementById("reactlog-file-input")?.click();
  }
  function exportReactlogJson() {
    document.getElementById("json-menu")?.hidePopover?.();
    const json = JSON.stringify({ ...reactlogData, ...traceForReplay(reactlogData) }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const rawTitle = (document.querySelector(".brand-title")?.textContent || "reactlog").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "reactlog";
    const link = document.createElement("a");
    link.href = url;
    link.download = `${rawTitle}-reactlog.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function handleReactlogFileUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        loadReactlogObject(parsed, file.name.replace(/\.json$/i, ""));
      } catch (err) {
        alert("Error parsing JSON file: " + err.message);
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  }
  function positionAnchoredPopover(anchor, popover) {
    if (typeof CSS !== "undefined" && CSS.supports && CSS.supports("position-area", "block-end")) return;
    const a = anchor.getBoundingClientRect();
    const pad = 8;
    popover.style.top = "0px";
    popover.style.left = "0px";
    const rect = popover.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const left = Math.max(pad, Math.min(vw - rect.width - pad, a.right - rect.width));
    let top = a.bottom + 6;
    if (top + rect.height + pad > vh && a.top - rect.height - 6 >= pad) {
      top = a.top - rect.height - 6;
    }
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }
  function setupAnchoredPopover(buttonId, popoverId) {
    const btn = document.getElementById(buttonId);
    const pop = document.getElementById(popoverId);
    if (!btn || !pop) return;
    pop.addEventListener("toggle", (e) => {
      const open = e.newState === "open";
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("is-active", open);
      if (open) positionAnchoredPopover(btn, pop);
    });
    window.addEventListener("resize", () => {
      if (pop.matches(":popover-open")) positionAnchoredPopover(btn, pop);
    });
  }
  document.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const isInput = tag === "input" && e.target.type !== "range" || tag === "textarea" || tag === "select" || e.target && e.target.isContentEditable;
    const searchInput = document.getElementById("search-input");
    if (e.key === "/" && !isInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (isInput) {
      if (e.target.id === "scrubber-range" && !e.shiftKey && !e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        if (e.key === "ArrowLeft") stepBack();
        else stepForward();
        return;
      }
      if (e.key === "Escape") {
        const openPopover = document.querySelector("[popover]:popover-open");
        if (openPopover) {
          openPopover.hidePopover?.();
          e.preventDefault();
          return;
        }
        const modal = document.getElementById("shortcuts-modal");
        if (modal && !modal.hidden) {
          toggleShortcutsModal();
          e.preventDefault();
          return;
        }
        const settingsMenu = document.getElementById("settings-menu");
        if (settingsMenu && !settingsMenu.hidden) {
          toggleSettingsMenu(false);
          e.preventDefault();
          return;
        }
        const rawJsonPanel = document.getElementById("raw-json-panel");
        if (rawJsonPanel && !rawJsonPanel.hidden) {
          toggleRawJsonPanel(false);
          e.preventDefault();
          return;
        }
      }
      return;
    }
    if (e.key === "Escape") {
      const openPopover = document.querySelector("[popover]:popover-open");
      if (openPopover) {
        openPopover.hidePopover?.();
        e.preventDefault();
        return;
      }
      const modal = document.getElementById("shortcuts-modal");
      if (modal && !modal.hidden) {
        toggleShortcutsModal();
        e.preventDefault();
        return;
      }
      const settingsMenu = document.getElementById("settings-menu");
      if (settingsMenu && !settingsMenu.hidden) {
        toggleSettingsMenu(false);
        e.preventDefault();
        return;
      }
      const rawJsonPanel = document.getElementById("raw-json-panel");
      if (rawJsonPanel && !rawJsonPanel.hidden) {
        toggleRawJsonPanel(false);
        e.preventDefault();
        return;
      }
      if (searchQuery || searchInput.value) {
        clearSearchFilter();
        searchInput.focus();
        e.preventDefault();
        return;
      }
      if (selectedNodeId || selectedEdge) {
        clearNodeSelection();
        e.preventDefault();
        return;
      }
      if (secondaryTimelineMode) {
        closeSecondaryTimeline();
        e.preventDefault();
        return;
      }
      document.activeElement?.blur();
    }
    if (e.shiftKey && e.key === "ArrowLeft" || e.key === "[") {
      e.preventDefault();
      prevFlush();
    } else if (e.shiftKey && e.key === "ArrowRight" || e.key === "]") {
      e.preventDefault();
      nextFlush();
    } else if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      seekTimelineStop("output", e.key === "ArrowLeft" ? -1 : 1);
    } else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      seekTimelineStop("mark", e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      setViewMode(currentViewMode === "flush" ? "highlight" : "flush");
    } else if ((e.key === "l" || e.key === "L") && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      toggleRawJsonPanel();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBack();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepForward();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      prevAction();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      nextAction();
    } else if (e.key === " " || e.code === "Space") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "Home") {
      e.preventDefault();
      seekTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      const evs = reactlogData.events || reactlogData.log || [];
      seekTo(Math.max(0, evs.length - 1));
    } else if (e.key === "?") {
      e.preventDefault();
      toggleShortcutsModal();
    }
  });
  window.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest(".search-wrap")) closeSearchChoices();
      if (!event.target.closest(".settings-wrap")) toggleSettingsMenu(false);
      const nodeButton = event.target.closest("[data-node-id]");
      if (nodeButton?.dataset.nodeId) {
        selectNode(nodeButton.dataset.nodeId);
        return;
      }
      const jumpButton = event.target.closest("[data-seek-step]");
      if (jumpButton?.dataset.seekStep) {
        seekTo(Number(jumpButton.dataset.seekStep));
      }
    });
    setupAnchoredPopover("btn-graph-legend", "graph-legend-popover");
    setupAnchoredPopover("btn-json-menu", "json-menu");
    setupPanZoom();
    setupVideoSync();
    init();
    new ResizeObserver(() => fitGraph()).observe(document.getElementById("graph-container"));
  });
  if (typeof window !== "undefined") {
    Object.defineProperties(window, {
      zoomLevel: { get: () => zoomLevel, configurable: true },
      panOffset: { get: () => panOffset, configurable: true },
      currentStep: { get: () => currentStep, configurable: true },
      selectedNodeId: { get: () => selectedNodeId, configurable: true },
      allBursts: { get: () => allBursts, configurable: true },
      actionWaves: { get: () => actionWaves, configurable: true },
      activeBurstIndex: { get: () => activeBurstIndex, configurable: true },
      playbackSpeed: { get: () => playbackSpeed, configurable: true }
    });
  }
  return __toCommonJS(reactlog_exports);
})();
if (typeof window !== "undefined") Object.assign(window, ReactlogViewer);
