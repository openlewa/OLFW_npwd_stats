import { importShared as R, __tla as __tla_0 } from "./__federation_fn_import-CuGCVdWG.js";
import { r as wn } from "./index-CYS_L9sf.js";
import { _ as y, a as En } from "./hoist-non-react-statics.cjs-3wE6KoJ0.js";
import { m as Pn, g as On, s as Er, r as Mn, u as zn, i as In, c as jn, T as Bn, a as An, k as Ze, __tla as __tla_1 } from "./emotion-react.browser.esm-D2oWFWSv.js";
import { a as K, _ as Ln } from "./inheritsLoose-G6YR9G09.js";
import { a as ae } from "./_commonjsHelpers-C932wzq6.js";
let nl, m;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch {
    }
  })()
]).then(async () => {
  var Pr = {
    exports: {}
  }, Me = {};
  var Fn = wn, Or = 60103;
  Me.Fragment = 60107;
  if (typeof Symbol == "function" && Symbol.for) {
    var Yt = Symbol.for;
    Or = Yt("react.element"), Me.Fragment = Yt("react.fragment");
  }
  var Wn = Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Nn = Object.prototype.hasOwnProperty, Dn = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  function Mr(e, t, r) {
    var n, o = {}, i = null, a = null;
    r !== void 0 && (i = "" + r), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (a = t.ref);
    for (n in t) Nn.call(t, n) && !Dn.hasOwnProperty(n) && (o[n] = t[n]);
    if (e && e.defaultProps) for (n in t = e.defaultProps, t) o[n] === void 0 && (o[n] = t[n]);
    return {
      $$typeof: Or,
      type: e,
      key: i,
      ref: a,
      props: o,
      _owner: Wn.current
    };
  }
  Me.jsx = Mr;
  Me.jsxs = Mr;
  Pr.exports = Me;
  let Vn, Kn;
  m = Pr.exports;
  Vn = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
  Kn = Pn(function(e) {
    return Vn.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  });
  const { withEmotionCache: Un, ThemeContext: Hn } = await R("@emotion/react"), ke = await R("react");
  var qn = Kn, Yn = function(t) {
    return t !== "theme";
  }, Gt = function(t) {
    return typeof t == "string" && t.charCodeAt(0) > 96 ? qn : Yn;
  }, Xt = function(t, r, n) {
    var o;
    if (r) {
      var i = r.shouldForwardProp;
      o = t.__emotion_forwardProp && i ? function(a) {
        return t.__emotion_forwardProp(a) && i(a);
      } : i;
    }
    return typeof o != "function" && n && (o = t.__emotion_forwardProp), o;
  }, Gn = function(t) {
    var r = t.cache, n = t.serialized, o = t.isStringTag;
    return Mn(r, n, o), zn(function() {
      return In(r, n, o);
    }), null;
  }, Xn = function e(t, r) {
    var n = t.__emotion_real === t, o = n && t.__emotion_base || t, i, a;
    r !== void 0 && (i = r.label, a = r.target);
    var c = Xt(t, r, n), l = c || Gt(o), s = !l("as");
    return function() {
      var p = arguments, f = n && t.__emotion_styles !== void 0 ? t.__emotion_styles.slice(0) : [];
      if (i !== void 0 && f.push("label:" + i + ";"), p[0] == null || p[0].raw === void 0) f.push.apply(f, p);
      else {
        var d = p[0];
        f.push(d[0]);
        for (var g = p.length, h = 1; h < g; h++) f.push(p[h], d[h]);
      }
      var u = Un(function(b, S, w) {
        var O = s && b.as || o, x = "", j = [], $ = b;
        if (b.theme == null) {
          $ = {};
          for (var _ in b) $[_] = b[_];
          $.theme = ke.useContext(Hn);
        }
        typeof b.className == "string" ? x = On(S.registered, j, b.className) : b.className != null && (x = b.className + " ");
        var F = Er(f.concat(j), S.registered, $);
        x += S.key + "-" + F.name, a !== void 0 && (x += " " + a);
        var N = s && c === void 0 ? Gt(O) : l, B = {};
        for (var W in b) s && W === "as" || N(W) && (B[W] = b[W]);
        return B.className = x, w && (B.ref = w), ke.createElement(ke.Fragment, null, ke.createElement(Gn, {
          cache: S,
          serialized: F,
          isStringTag: typeof O == "string"
        }), ke.createElement(O, B));
      });
      return u.displayName = i !== void 0 ? i : "Styled(" + (typeof o == "string" ? o : o.displayName || o.name || "Component") + ")", u.defaultProps = t.defaultProps, u.__emotion_real = u, u.__emotion_base = o, u.__emotion_styles = f, u.__emotion_forwardProp = c, Object.defineProperty(u, "toString", {
        value: function() {
          return "." + a;
        }
      }), u.withComponent = function(b, S) {
        var w = e(b, y({}, r, S, {
          shouldForwardProp: Xt(u, S, true)
        }));
        return w.apply(void 0, f);
      }, u;
    };
  }, Jn = [
    "a",
    "abbr",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "bdi",
    "bdo",
    "big",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "col",
    "colgroup",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "small",
    "source",
    "span",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "title",
    "tr",
    "track",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
    "circle",
    "clipPath",
    "defs",
    "ellipse",
    "foreignObject",
    "g",
    "image",
    "line",
    "linearGradient",
    "mask",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "stop",
    "svg",
    "text",
    "tspan"
  ], ce = Xn.bind(null);
  Jn.forEach(function(e) {
    ce[e] = ce(e);
  });
  const zr = await R("react");
  function le(e) {
    if (typeof e != "object" || e === null) return false;
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
  }
  function Ir(e) {
    if (zr.isValidElement(e) || !le(e)) return e;
    const t = {};
    return Object.keys(e).forEach((r) => {
      t[r] = Ir(e[r]);
    }), t;
  }
  function re(e, t, r = {
    clone: true
  }) {
    const n = r.clone ? y({}, e) : e;
    return le(e) && le(t) && Object.keys(t).forEach((o) => {
      zr.isValidElement(t[o]) ? n[o] = t[o] : le(t[o]) && Object.prototype.hasOwnProperty.call(e, o) && le(e[o]) ? n[o] = re(e[o], t[o], r) : r.clone ? n[o] = le(t[o]) ? Ir(t[o]) : t[o] : n[o] = t[o];
    }), n;
  }
  const Zn = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: re,
    isPlainObject: le
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function Pe(e) {
    let t = "https://mui.com/production-error/?code=" + e;
    for (let r = 1; r < arguments.length; r += 1) t += "&args[]=" + encodeURIComponent(arguments[r]);
    return "Minified MUI error #" + e + "; visit " + t + " for the full message.";
  }
  const Qn = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Pe
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  var jr = {
    exports: {}
  }, C = {};
  var zt = Symbol.for("react.transitional.element"), It = Symbol.for("react.portal"), Qe = Symbol.for("react.fragment"), et = Symbol.for("react.strict_mode"), tt = Symbol.for("react.profiler"), rt = Symbol.for("react.consumer"), nt = Symbol.for("react.context"), ot = Symbol.for("react.forward_ref"), it = Symbol.for("react.suspense"), at = Symbol.for("react.suspense_list"), st = Symbol.for("react.memo"), lt = Symbol.for("react.lazy"), Br = Symbol.for("react.view_transition"), eo = Symbol.for("react.client.reference");
  function Z(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case zt:
          switch (e = e.type, e) {
            case Qe:
            case tt:
            case et:
            case it:
            case at:
            case Br:
              return e;
            default:
              switch (e = e && e.$$typeof, e) {
                case nt:
                case ot:
                case lt:
                case st:
                  return e;
                case rt:
                  return e;
                default:
                  return t;
              }
          }
        case It:
          return t;
      }
    }
  }
  C.ContextConsumer = rt;
  C.ContextProvider = nt;
  C.Element = zt;
  C.ForwardRef = ot;
  C.Fragment = Qe;
  C.Lazy = lt;
  C.Memo = st;
  C.Portal = It;
  C.Profiler = tt;
  C.StrictMode = et;
  C.Suspense = it;
  C.SuspenseList = at;
  C.isContextConsumer = function(e) {
    return Z(e) === rt;
  };
  C.isContextProvider = function(e) {
    return Z(e) === nt;
  };
  C.isElement = function(e) {
    return typeof e == "object" && e !== null && e.$$typeof === zt;
  };
  C.isForwardRef = function(e) {
    return Z(e) === ot;
  };
  C.isFragment = function(e) {
    return Z(e) === Qe;
  };
  C.isLazy = function(e) {
    return Z(e) === lt;
  };
  C.isMemo = function(e) {
    return Z(e) === st;
  };
  C.isPortal = function(e) {
    return Z(e) === It;
  };
  C.isProfiler = function(e) {
    return Z(e) === tt;
  };
  C.isStrictMode = function(e) {
    return Z(e) === et;
  };
  C.isSuspense = function(e) {
    return Z(e) === it;
  };
  C.isSuspenseList = function(e) {
    return Z(e) === at;
  };
  C.isValidElementType = function(e) {
    return typeof e == "string" || typeof e == "function" || e === Qe || e === tt || e === et || e === it || e === at || e === Br || typeof e == "object" && e !== null && (e.$$typeof === lt || e.$$typeof === st || e.$$typeof === nt || e.$$typeof === rt || e.$$typeof === ot || e.$$typeof === eo || e.getModuleId !== void 0);
  };
  C.typeOf = Z;
  jr.exports = C;
  var Jt = jr.exports;
  const to = /^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;
  function Ar(e) {
    const t = `${e}`.match(to);
    return t && t[1] || "";
  }
  function Lr(e, t = "") {
    return e.displayName || e.name || Ar(e) || t;
  }
  function Zt(e, t, r) {
    const n = Lr(t);
    return e.displayName || (n !== "" ? `${r}(${n})` : r);
  }
  function ro(e) {
    if (e != null) {
      if (typeof e == "string") return e;
      if (typeof e == "function") return Lr(e, "Component");
      if (typeof e == "object") switch (e.$$typeof) {
        case Jt.ForwardRef:
          return Zt(e, e.render, "ForwardRef");
        case Jt.Memo:
          return Zt(e, e.type, "memo");
        default:
          return;
      }
    }
  }
  const no = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ro,
    getFunctionName: Ar
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function T(e) {
    if (typeof e != "string") throw new Error(Pe(7));
    return e.charAt(0).toUpperCase() + e.slice(1);
  }
  const oo = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: T
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function io(e, t) {
    typeof e == "function" ? e(t) : e && (e.current = t);
  }
  const Qt = await R("react"), ao = typeof window < "u" ? Qt.useLayoutEffect : Qt.useEffect, er = await R("react");
  function We(e) {
    const t = er.useRef(e);
    return ao(() => {
      t.current = e;
    }), er.useRef((...r) => (0, t.current)(...r)).current;
  }
  const so = await R("react");
  function tr(...e) {
    return so.useMemo(() => e.every((t) => t == null) ? null : (t) => {
      e.forEach((r) => {
        io(r, t);
      });
    }, e);
  }
  const lo = await R("react"), rr = {};
  function co(e, t) {
    const r = lo.useRef(rr);
    return r.current === rr && (r.current = e(t)), r;
  }
  const uo = await R("react"), fo = [];
  function po(e) {
    uo.useEffect(e, fo);
  }
  class ct {
    constructor() {
      this.currentId = null, this.clear = () => {
        this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
      }, this.disposeEffect = () => this.clear;
    }
    static create() {
      return new ct();
    }
    start(t, r) {
      this.clear(), this.currentId = setTimeout(() => {
        this.currentId = null, r();
      }, t);
    }
  }
  function ho() {
    const e = co(ct.create).current;
    return po(e.disposeEffect), e;
  }
  const nr = await R("react");
  let ut = true, Et = false;
  const mo = new ct(), go = {
    text: true,
    search: true,
    url: true,
    tel: true,
    email: true,
    password: true,
    number: true,
    date: true,
    month: true,
    week: true,
    time: true,
    datetime: true,
    "datetime-local": true
  };
  function yo(e) {
    const { type: t, tagName: r } = e;
    return !!(r === "INPUT" && go[t] && !e.readOnly || r === "TEXTAREA" && !e.readOnly || e.isContentEditable);
  }
  function bo(e) {
    e.metaKey || e.altKey || e.ctrlKey || (ut = true);
  }
  function St() {
    ut = false;
  }
  function vo() {
    this.visibilityState === "hidden" && Et && (ut = true);
  }
  function xo(e) {
    e.addEventListener("keydown", bo, true), e.addEventListener("mousedown", St, true), e.addEventListener("pointerdown", St, true), e.addEventListener("touchstart", St, true), e.addEventListener("visibilitychange", vo, true);
  }
  function $o(e) {
    const { target: t } = e;
    try {
      return t.matches(":focus-visible");
    } catch {
    }
    return ut || yo(t);
  }
  function So() {
    const e = nr.useCallback((o) => {
      o != null && xo(o.ownerDocument);
    }, []), t = nr.useRef(false);
    function r() {
      return t.current ? (Et = true, mo.start(100, () => {
        Et = false;
      }), t.current = false, true) : false;
    }
    function n(o) {
      return $o(o) ? (t.current = true, true) : false;
    }
    return {
      isFocusVisibleRef: t,
      onFocus: n,
      onBlur: r,
      ref: e
    };
  }
  function Ye(e, t) {
    const r = y({}, t);
    return Object.keys(e).forEach((n) => {
      if (n.toString().match(/^(components|slots)$/)) r[n] = y({}, e[n], r[n]);
      else if (n.toString().match(/^(componentsProps|slotProps)$/)) {
        const o = e[n] || {}, i = t[n];
        r[n] = {}, !i || !Object.keys(i) ? r[n] = o : !o || !Object.keys(o) ? r[n] = i : (r[n] = y({}, i), Object.keys(o).forEach((a) => {
          r[n][a] = Ye(o[a], i[a]);
        }));
      } else r[n] === void 0 && (r[n] = e[n]);
    }), r;
  }
  function ze(e, t, r = void 0) {
    const n = {};
    return Object.keys(e).forEach((o) => {
      n[o] = e[o].reduce((i, a) => {
        if (a) {
          const c = t(a);
          c !== "" && i.push(c), r && r[a] && i.push(r[a]);
        }
        return i;
      }, []).join(" ");
    }), n;
  }
  const or = (e) => e, Ro = () => {
    let e = or;
    return {
      configure(t) {
        e = t;
      },
      generate(t) {
        return e(t);
      },
      reset() {
        e = or;
      }
    };
  }, Co = Ro(), _o = {
    active: "active",
    checked: "checked",
    completed: "completed",
    disabled: "disabled",
    error: "error",
    expanded: "expanded",
    focused: "focused",
    focusVisible: "focusVisible",
    open: "open",
    readOnly: "readOnly",
    required: "required",
    selected: "selected"
  };
  function $e(e, t, r = "Mui") {
    const n = _o[t];
    return n ? `${r}-${n}` : `${Co.generate(e)}-${t}`;
  }
  function Se(e, t, r = "Mui") {
    const n = {};
    return t.forEach((o) => {
      n[o] = $e(e, o, r);
    }), n;
  }
  function To(e, t = Number.MIN_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER) {
    return Math.max(t, Math.min(e, r));
  }
  const ko = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: To
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function Fr(e) {
    var t, r, n = "";
    if (typeof e == "string" || typeof e == "number") n += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (r = Fr(e[t])) && (n && (n += " "), n += r);
    } else for (r in e) e[r] && (n && (n += " "), n += r);
    return n;
  }
  function V() {
    for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Fr(e)) && (n && (n += " "), n += t);
    return n;
  }
  const Wr = await R("react"), wo = Wr.createContext(void 0);
  function Eo(e) {
    const { theme: t, name: r, props: n } = e;
    if (!t || !t.components || !t.components[r]) return n;
    const o = t.components[r];
    return o.defaultProps ? Ye(o.defaultProps, n) : !o.styleOverrides && !o.variants ? Ye(o, n) : n;
  }
  function Po({ props: e, name: t }) {
    const r = Wr.useContext(wo);
    return Eo({
      props: e,
      name: t,
      theme: {
        components: r
      }
    });
  }
  await R("react");
  function Re(e) {
    return Po(e);
  }
  var Ie = {}, Nr = {
    exports: {}
  };
  (function(e) {
    function t(r) {
      return r && r.__esModule ? r : {
        default: r
      };
    }
    e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
  })(Nr);
  var Dr = Nr.exports;
  const Oo = ae(En);
  var Rt = {
    exports: {}
  }, ir;
  function Mo() {
    return ir || (ir = 1, function(e) {
      function t(r, n) {
        if (r == null) return {};
        var o = {};
        for (var i in r) if ({}.hasOwnProperty.call(r, i)) {
          if (n.indexOf(i) !== -1) continue;
          o[i] = r[i];
        }
        return o;
      }
      e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
    }(Rt)), Rt.exports;
  }
  const zo = await R("react"), { CacheProvider: Io } = await R("@emotion/react");
  function jo(e, t) {
    const r = jn({
      key: "css",
      prepend: e
    });
    if (t) {
      const n = r.insert;
      r.insert = (...o) => (o[1].styles.match(/^@layer\s+[^{]*$/) || (o[1].styles = `@layer mui {${o[1].styles}}`), n(...o));
    }
    return r;
  }
  const Ct = /* @__PURE__ */ new Map();
  function Bo(e) {
    const { injectFirst: t, enableCssLayer: r, children: n } = e, o = zo.useMemo(() => {
      const i = `${t}-${r}`;
      if (typeof document == "object" && Ct.has(i)) return Ct.get(i);
      const a = jo(t, r);
      return Ct.set(i, a), a;
    }, [
      t,
      r
    ]);
    return t || r ? m.jsx(Io, {
      value: o,
      children: n
    }) : n;
  }
  await R("react");
  const { Global: Ao } = await R("@emotion/react");
  function Lo(e) {
    return e == null || Object.keys(e).length === 0;
  }
  function Fo(e) {
    const { styles: t, defaultTheme: r = {} } = e, n = typeof t == "function" ? (o) => t(Lo(o) ? r : o) : t;
    return m.jsx(Ao, {
      styles: n
    });
  }
  function Wo(e, t) {
    return ce(e, t);
  }
  const No = (e, t) => {
    Array.isArray(e.__emotion_styles) && (e.__emotion_styles = t(e.__emotion_styles));
  }, ar = [];
  function Do(e) {
    return ar[0] = e, Er(ar);
  }
  const Vo = Object.freeze(Object.defineProperty({
    __proto__: null,
    GlobalStyles: Fo,
    StyledEngineProvider: Bo,
    ThemeContext: Bn,
    css: An,
    default: Wo,
    internal_processStyles: No,
    internal_serializeStyles: Do,
    keyframes: Ze
  }, Symbol.toStringTag, {
    value: "Module"
  })), Ko = ae(Vo), Uo = ae(Zn), Ho = ae(oo), qo = ae(no), Yo = [
    "values",
    "unit",
    "step"
  ], Go = (e) => {
    const t = Object.keys(e).map((r) => ({
      key: r,
      val: e[r]
    })) || [];
    return t.sort((r, n) => r.val - n.val), t.reduce((r, n) => y({}, r, {
      [n.key]: n.val
    }), {});
  };
  function Vr(e) {
    const { values: t = {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536
    }, unit: r = "px", step: n = 5 } = e, o = K(e, Yo), i = Go(t), a = Object.keys(i);
    function c(d) {
      return `@media (min-width:${typeof t[d] == "number" ? t[d] : d}${r})`;
    }
    function l(d) {
      return `@media (max-width:${(typeof t[d] == "number" ? t[d] : d) - n / 100}${r})`;
    }
    function s(d, g) {
      const h = a.indexOf(g);
      return `@media (min-width:${typeof t[d] == "number" ? t[d] : d}${r}) and (max-width:${(h !== -1 && typeof t[a[h]] == "number" ? t[a[h]] : g) - n / 100}${r})`;
    }
    function p(d) {
      return a.indexOf(d) + 1 < a.length ? s(d, a[a.indexOf(d) + 1]) : c(d);
    }
    function f(d) {
      const g = a.indexOf(d);
      return g === 0 ? c(a[1]) : g === a.length - 1 ? l(a[g]) : s(d, a[a.indexOf(d) + 1]).replace("@media", "@media not all and");
    }
    return y({
      keys: a,
      values: i,
      up: c,
      down: l,
      between: s,
      only: p,
      not: f,
      unit: r
    }, o);
  }
  const Xo = {
    borderRadius: 4
  };
  function Ee(e, t) {
    return t ? re(e, t, {
      clone: false
    }) : e;
  }
  const jt = {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
  }, sr = {
    keys: [
      "xs",
      "sm",
      "md",
      "lg",
      "xl"
    ],
    up: (e) => `@media (min-width:${jt[e]}px)`
  };
  function ie(e, t, r) {
    const n = e.theme || {};
    if (Array.isArray(t)) {
      const i = n.breakpoints || sr;
      return t.reduce((a, c, l) => (a[i.up(i.keys[l])] = r(t[l]), a), {});
    }
    if (typeof t == "object") {
      const i = n.breakpoints || sr;
      return Object.keys(t).reduce((a, c) => {
        if (Object.keys(i.values || jt).indexOf(c) !== -1) {
          const l = i.up(c);
          a[l] = r(t[c], c);
        } else {
          const l = c;
          a[l] = t[l];
        }
        return a;
      }, {});
    }
    return r(t);
  }
  function Jo(e = {}) {
    var t;
    return ((t = e.keys) == null ? void 0 : t.reduce((n, o) => {
      const i = e.up(o);
      return n[i] = {}, n;
    }, {})) || {};
  }
  function lr(e, t) {
    return e.reduce((r, n) => {
      const o = r[n];
      return (!o || Object.keys(o).length === 0) && delete r[n], r;
    }, t);
  }
  function dt(e, t, r = true) {
    if (!t || typeof t != "string") return null;
    if (e && e.vars && r) {
      const n = `vars.${t}`.split(".").reduce((o, i) => o && o[i] ? o[i] : null, e);
      if (n != null) return n;
    }
    return t.split(".").reduce((n, o) => n && n[o] != null ? n[o] : null, e);
  }
  function Ge(e, t, r, n = r) {
    let o;
    return typeof e == "function" ? o = e(r) : Array.isArray(e) ? o = e[r] || n : o = dt(e, r) || n, t && (o = t(o, n, e)), o;
  }
  function z(e) {
    const { prop: t, cssProperty: r = e.prop, themeKey: n, transform: o } = e, i = (a) => {
      if (a[t] == null) return null;
      const c = a[t], l = a.theme, s = dt(l, n) || {};
      return ie(a, c, (f) => {
        let d = Ge(s, o, f);
        return f === d && typeof f == "string" && (d = Ge(s, o, `${t}${f === "default" ? "" : T(f)}`, f)), r === false ? d : {
          [r]: d
        };
      });
    };
    return i.propTypes = {}, i.filterProps = [
      t
    ], i;
  }
  function Zo(e) {
    const t = {};
    return (r) => (t[r] === void 0 && (t[r] = e(r)), t[r]);
  }
  const Qo = {
    m: "margin",
    p: "padding"
  }, ei = {
    t: "Top",
    r: "Right",
    b: "Bottom",
    l: "Left",
    x: [
      "Left",
      "Right"
    ],
    y: [
      "Top",
      "Bottom"
    ]
  }, cr = {
    marginX: "mx",
    marginY: "my",
    paddingX: "px",
    paddingY: "py"
  }, ti = Zo((e) => {
    if (e.length > 2) if (cr[e]) e = cr[e];
    else return [
      e
    ];
    const [t, r] = e.split(""), n = Qo[t], o = ei[r] || "";
    return Array.isArray(o) ? o.map((i) => n + i) : [
      n + o
    ];
  }), Bt = [
    "m",
    "mt",
    "mr",
    "mb",
    "ml",
    "mx",
    "my",
    "margin",
    "marginTop",
    "marginRight",
    "marginBottom",
    "marginLeft",
    "marginX",
    "marginY",
    "marginInline",
    "marginInlineStart",
    "marginInlineEnd",
    "marginBlock",
    "marginBlockStart",
    "marginBlockEnd"
  ], At = [
    "p",
    "pt",
    "pr",
    "pb",
    "pl",
    "px",
    "py",
    "padding",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "paddingX",
    "paddingY",
    "paddingInline",
    "paddingInlineStart",
    "paddingInlineEnd",
    "paddingBlock",
    "paddingBlockStart",
    "paddingBlockEnd"
  ];
  [
    ...Bt,
    ...At
  ];
  function je(e, t, r, n) {
    var o;
    const i = (o = dt(e, t, false)) != null ? o : r;
    return typeof i == "number" ? (a) => typeof a == "string" ? a : i * a : Array.isArray(i) ? (a) => typeof a == "string" ? a : i[a] : typeof i == "function" ? i : () => {
    };
  }
  function Kr(e) {
    return je(e, "spacing", 8);
  }
  function Be(e, t) {
    if (typeof t == "string" || t == null) return t;
    const r = Math.abs(t), n = e(r);
    return t >= 0 ? n : typeof n == "number" ? -n : `-${n}`;
  }
  function ri(e, t) {
    return (r) => e.reduce((n, o) => (n[o] = Be(t, r), n), {});
  }
  function ni(e, t, r, n) {
    if (t.indexOf(r) === -1) return null;
    const o = ti(r), i = ri(o, n), a = e[r];
    return ie(e, a, i);
  }
  function Ur(e, t) {
    const r = Kr(e.theme);
    return Object.keys(e).map((n) => ni(e, t, n, r)).reduce(Ee, {});
  }
  function E(e) {
    return Ur(e, Bt);
  }
  E.propTypes = {};
  E.filterProps = Bt;
  function P(e) {
    return Ur(e, At);
  }
  P.propTypes = {};
  P.filterProps = At;
  function oi(e = 8) {
    if (e.mui) return e;
    const t = Kr({
      spacing: e
    }), r = (...n) => (n.length === 0 ? [
      1
    ] : n).map((i) => {
      const a = t(i);
      return typeof a == "number" ? `${a}px` : a;
    }).join(" ");
    return r.mui = true, r;
  }
  function ft(...e) {
    const t = e.reduce((n, o) => (o.filterProps.forEach((i) => {
      n[i] = o;
    }), n), {}), r = (n) => Object.keys(n).reduce((o, i) => t[i] ? Ee(o, t[i](n)) : o, {});
    return r.propTypes = {}, r.filterProps = e.reduce((n, o) => n.concat(o.filterProps), []), r;
  }
  function X(e) {
    return typeof e != "number" ? e : `${e}px solid`;
  }
  function Q(e, t) {
    return z({
      prop: e,
      themeKey: "borders",
      transform: t
    });
  }
  const ii = Q("border", X), ai = Q("borderTop", X), si = Q("borderRight", X), li = Q("borderBottom", X), ci = Q("borderLeft", X), ui = Q("borderColor"), di = Q("borderTopColor"), fi = Q("borderRightColor"), pi = Q("borderBottomColor"), hi = Q("borderLeftColor"), mi = Q("outline", X), gi = Q("outlineColor"), pt = (e) => {
    if (e.borderRadius !== void 0 && e.borderRadius !== null) {
      const t = je(e.theme, "shape.borderRadius", 4), r = (n) => ({
        borderRadius: Be(t, n)
      });
      return ie(e, e.borderRadius, r);
    }
    return null;
  };
  pt.propTypes = {};
  pt.filterProps = [
    "borderRadius"
  ];
  ft(ii, ai, si, li, ci, ui, di, fi, pi, hi, pt, mi, gi);
  const ht = (e) => {
    if (e.gap !== void 0 && e.gap !== null) {
      const t = je(e.theme, "spacing", 8), r = (n) => ({
        gap: Be(t, n)
      });
      return ie(e, e.gap, r);
    }
    return null;
  };
  ht.propTypes = {};
  ht.filterProps = [
    "gap"
  ];
  const mt = (e) => {
    if (e.columnGap !== void 0 && e.columnGap !== null) {
      const t = je(e.theme, "spacing", 8), r = (n) => ({
        columnGap: Be(t, n)
      });
      return ie(e, e.columnGap, r);
    }
    return null;
  };
  mt.propTypes = {};
  mt.filterProps = [
    "columnGap"
  ];
  const gt = (e) => {
    if (e.rowGap !== void 0 && e.rowGap !== null) {
      const t = je(e.theme, "spacing", 8), r = (n) => ({
        rowGap: Be(t, n)
      });
      return ie(e, e.rowGap, r);
    }
    return null;
  };
  gt.propTypes = {};
  gt.filterProps = [
    "rowGap"
  ];
  const yi = z({
    prop: "gridColumn"
  }), bi = z({
    prop: "gridRow"
  }), vi = z({
    prop: "gridAutoFlow"
  }), xi = z({
    prop: "gridAutoColumns"
  }), $i = z({
    prop: "gridAutoRows"
  }), Si = z({
    prop: "gridTemplateColumns"
  }), Ri = z({
    prop: "gridTemplateRows"
  }), Ci = z({
    prop: "gridTemplateAreas"
  }), _i = z({
    prop: "gridArea"
  });
  ft(ht, mt, gt, yi, bi, vi, xi, $i, Si, Ri, Ci, _i);
  function xe(e, t) {
    return t === "grey" ? t : e;
  }
  const Ti = z({
    prop: "color",
    themeKey: "palette",
    transform: xe
  }), ki = z({
    prop: "bgcolor",
    cssProperty: "backgroundColor",
    themeKey: "palette",
    transform: xe
  }), wi = z({
    prop: "backgroundColor",
    themeKey: "palette",
    transform: xe
  });
  ft(Ti, ki, wi);
  function H(e) {
    return e <= 1 && e !== 0 ? `${e * 100}%` : e;
  }
  const Ei = z({
    prop: "width",
    transform: H
  }), Lt = (e) => {
    if (e.maxWidth !== void 0 && e.maxWidth !== null) {
      const t = (r) => {
        var n, o;
        const i = ((n = e.theme) == null || (n = n.breakpoints) == null || (n = n.values) == null ? void 0 : n[r]) || jt[r];
        return i ? ((o = e.theme) == null || (o = o.breakpoints) == null ? void 0 : o.unit) !== "px" ? {
          maxWidth: `${i}${e.theme.breakpoints.unit}`
        } : {
          maxWidth: i
        } : {
          maxWidth: H(r)
        };
      };
      return ie(e, e.maxWidth, t);
    }
    return null;
  };
  Lt.filterProps = [
    "maxWidth"
  ];
  const Pi = z({
    prop: "minWidth",
    transform: H
  }), Oi = z({
    prop: "height",
    transform: H
  }), Mi = z({
    prop: "maxHeight",
    transform: H
  }), zi = z({
    prop: "minHeight",
    transform: H
  });
  z({
    prop: "size",
    cssProperty: "width",
    transform: H
  });
  z({
    prop: "size",
    cssProperty: "height",
    transform: H
  });
  const Ii = z({
    prop: "boxSizing"
  });
  ft(Ei, Lt, Pi, Oi, Mi, zi, Ii);
  const Ae = {
    border: {
      themeKey: "borders",
      transform: X
    },
    borderTop: {
      themeKey: "borders",
      transform: X
    },
    borderRight: {
      themeKey: "borders",
      transform: X
    },
    borderBottom: {
      themeKey: "borders",
      transform: X
    },
    borderLeft: {
      themeKey: "borders",
      transform: X
    },
    borderColor: {
      themeKey: "palette"
    },
    borderTopColor: {
      themeKey: "palette"
    },
    borderRightColor: {
      themeKey: "palette"
    },
    borderBottomColor: {
      themeKey: "palette"
    },
    borderLeftColor: {
      themeKey: "palette"
    },
    outline: {
      themeKey: "borders",
      transform: X
    },
    outlineColor: {
      themeKey: "palette"
    },
    borderRadius: {
      themeKey: "shape.borderRadius",
      style: pt
    },
    color: {
      themeKey: "palette",
      transform: xe
    },
    bgcolor: {
      themeKey: "palette",
      cssProperty: "backgroundColor",
      transform: xe
    },
    backgroundColor: {
      themeKey: "palette",
      transform: xe
    },
    p: {
      style: P
    },
    pt: {
      style: P
    },
    pr: {
      style: P
    },
    pb: {
      style: P
    },
    pl: {
      style: P
    },
    px: {
      style: P
    },
    py: {
      style: P
    },
    padding: {
      style: P
    },
    paddingTop: {
      style: P
    },
    paddingRight: {
      style: P
    },
    paddingBottom: {
      style: P
    },
    paddingLeft: {
      style: P
    },
    paddingX: {
      style: P
    },
    paddingY: {
      style: P
    },
    paddingInline: {
      style: P
    },
    paddingInlineStart: {
      style: P
    },
    paddingInlineEnd: {
      style: P
    },
    paddingBlock: {
      style: P
    },
    paddingBlockStart: {
      style: P
    },
    paddingBlockEnd: {
      style: P
    },
    m: {
      style: E
    },
    mt: {
      style: E
    },
    mr: {
      style: E
    },
    mb: {
      style: E
    },
    ml: {
      style: E
    },
    mx: {
      style: E
    },
    my: {
      style: E
    },
    margin: {
      style: E
    },
    marginTop: {
      style: E
    },
    marginRight: {
      style: E
    },
    marginBottom: {
      style: E
    },
    marginLeft: {
      style: E
    },
    marginX: {
      style: E
    },
    marginY: {
      style: E
    },
    marginInline: {
      style: E
    },
    marginInlineStart: {
      style: E
    },
    marginInlineEnd: {
      style: E
    },
    marginBlock: {
      style: E
    },
    marginBlockStart: {
      style: E
    },
    marginBlockEnd: {
      style: E
    },
    displayPrint: {
      cssProperty: false,
      transform: (e) => ({
        "@media print": {
          display: e
        }
      })
    },
    display: {},
    overflow: {},
    textOverflow: {},
    visibility: {},
    whiteSpace: {},
    flexBasis: {},
    flexDirection: {},
    flexWrap: {},
    justifyContent: {},
    alignItems: {},
    alignContent: {},
    order: {},
    flex: {},
    flexGrow: {},
    flexShrink: {},
    alignSelf: {},
    justifyItems: {},
    justifySelf: {},
    gap: {
      style: ht
    },
    rowGap: {
      style: gt
    },
    columnGap: {
      style: mt
    },
    gridColumn: {},
    gridRow: {},
    gridAutoFlow: {},
    gridAutoColumns: {},
    gridAutoRows: {},
    gridTemplateColumns: {},
    gridTemplateRows: {},
    gridTemplateAreas: {},
    gridArea: {},
    position: {},
    zIndex: {
      themeKey: "zIndex"
    },
    top: {},
    right: {},
    bottom: {},
    left: {},
    boxShadow: {
      themeKey: "shadows"
    },
    width: {
      transform: H
    },
    maxWidth: {
      style: Lt
    },
    minWidth: {
      transform: H
    },
    height: {
      transform: H
    },
    maxHeight: {
      transform: H
    },
    minHeight: {
      transform: H
    },
    boxSizing: {},
    fontFamily: {
      themeKey: "typography"
    },
    fontSize: {
      themeKey: "typography"
    },
    fontStyle: {
      themeKey: "typography"
    },
    fontWeight: {
      themeKey: "typography"
    },
    letterSpacing: {},
    textTransform: {},
    lineHeight: {},
    textAlign: {},
    typography: {
      cssProperty: false,
      themeKey: "typography"
    }
  };
  function ji(...e) {
    const t = e.reduce((n, o) => n.concat(Object.keys(o)), []), r = new Set(t);
    return e.every((n) => r.size === Object.keys(n).length);
  }
  function Bi(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function Hr() {
    function e(r, n, o, i) {
      const a = {
        [r]: n,
        theme: o
      }, c = i[r];
      if (!c) return {
        [r]: n
      };
      const { cssProperty: l = r, themeKey: s, transform: p, style: f } = c;
      if (n == null) return null;
      if (s === "typography" && n === "inherit") return {
        [r]: n
      };
      const d = dt(o, s) || {};
      return f ? f(a) : ie(a, n, (h) => {
        let u = Ge(d, p, h);
        return h === u && typeof h == "string" && (u = Ge(d, p, `${r}${h === "default" ? "" : T(h)}`, h)), l === false ? u : {
          [l]: u
        };
      });
    }
    function t(r) {
      var n;
      const { sx: o, theme: i = {}, nested: a } = r || {};
      if (!o) return null;
      const c = (n = i.unstable_sxConfig) != null ? n : Ae;
      function l(s) {
        let p = s;
        if (typeof s == "function") p = s(i);
        else if (typeof s != "object") return s;
        if (!p) return null;
        const f = Jo(i.breakpoints), d = Object.keys(f);
        let g = f;
        return Object.keys(p).forEach((h) => {
          const u = Bi(p[h], i);
          if (u != null) if (typeof u == "object") if (c[h]) g = Ee(g, e(h, u, i, c));
          else {
            const b = ie({
              theme: i
            }, u, (S) => ({
              [h]: S
            }));
            ji(b, u) ? g[h] = t({
              sx: u,
              theme: i,
              nested: true
            }) : g = Ee(g, b);
          }
          else g = Ee(g, e(h, u, i, c));
        }), !a && i.modularCssLayers ? {
          "@layer sx": lr(d, g)
        } : lr(d, g);
      }
      return Array.isArray(o) ? o.map(l) : l(o);
    }
    return t;
  }
  const yt = Hr();
  yt.filterProps = [
    "sx"
  ];
  function qr(e, t) {
    const r = this;
    return r.vars && typeof r.getColorSchemeSelector == "function" ? {
      [r.getColorSchemeSelector(e).replace(/(\[[^\]]+\])/, "*:where($1)")]: t
    } : r.palette.mode === e ? t : {};
  }
  const Ai = [
    "breakpoints",
    "palette",
    "spacing",
    "shape"
  ];
  function Yr(e = {}, ...t) {
    const { breakpoints: r = {}, palette: n = {}, spacing: o, shape: i = {} } = e, a = K(e, Ai), c = Vr(r), l = oi(o);
    let s = re({
      breakpoints: c,
      direction: "ltr",
      components: {},
      palette: y({
        mode: "light"
      }, n),
      spacing: l,
      shape: y({}, Xo, i)
    }, a);
    return s.applyStyles = qr, s = t.reduce((p, f) => re(p, f), s), s.unstable_sxConfig = y({}, Ae, a == null ? void 0 : a.unstable_sxConfig), s.unstable_sx = function(f) {
      return yt({
        sx: f,
        theme: this
      });
    }, s;
  }
  const Li = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Yr,
    private_createBreakpoints: Vr,
    unstable_applyStyles: qr
  }, Symbol.toStringTag, {
    value: "Module"
  })), Fi = ae(Li), Wi = [
    "sx"
  ], Ni = (e) => {
    var t, r;
    const n = {
      systemProps: {},
      otherProps: {}
    }, o = (t = e == null || (r = e.theme) == null ? void 0 : r.unstable_sxConfig) != null ? t : Ae;
    return Object.keys(e).forEach((i) => {
      o[i] ? n.systemProps[i] = e[i] : n.otherProps[i] = e[i];
    }), n;
  };
  function Gr(e) {
    const { sx: t } = e, r = K(e, Wi), { systemProps: n, otherProps: o } = Ni(r);
    let i;
    return Array.isArray(t) ? i = [
      n,
      ...t
    ] : typeof t == "function" ? i = (...a) => {
      const c = t(...a);
      return le(c) ? y({}, n, c) : n;
    } : i = y({}, n, t), y({}, o, {
      sx: i
    });
  }
  const Di = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: yt,
    extendSxProp: Gr,
    unstable_createStyleFunctionSx: Hr,
    unstable_defaultSxConfig: Ae
  }, Symbol.toStringTag, {
    value: "Module"
  })), Vi = ae(Di);
  var Ce = Dr;
  Object.defineProperty(Ie, "__esModule", {
    value: true
  });
  var Ki = Ie.default = na;
  Ie.shouldForwardProp = Ke;
  Ie.systemDefaultTheme = void 0;
  var Y = Ce(Oo), Pt = Ce(Mo()), Xe = Ji(Ko), Ui = Uo;
  Ce(Ho);
  Ce(qo);
  var Hi = Ce(Fi), qi = Ce(Vi);
  const Yi = [
    "ownerState"
  ], Gi = [
    "variants"
  ], Xi = [
    "name",
    "slot",
    "skipVariantsResolver",
    "skipSx",
    "overridesResolver"
  ];
  function Xr(e) {
    if (typeof WeakMap != "function") return null;
    var t = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap();
    return (Xr = function(n) {
      return n ? r : t;
    })(e);
  }
  function Ji(e, t) {
    if (e && e.__esModule) return e;
    if (e === null || typeof e != "object" && typeof e != "function") return {
      default: e
    };
    var r = Xr(t);
    if (r && r.has(e)) return r.get(e);
    var n = {
      __proto__: null
    }, o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var i in e) if (i !== "default" && Object.prototype.hasOwnProperty.call(e, i)) {
      var a = o ? Object.getOwnPropertyDescriptor(e, i) : null;
      a && (a.get || a.set) ? Object.defineProperty(n, i, a) : n[i] = e[i];
    }
    return n.default = e, r && r.set(e, n), n;
  }
  function Zi(e) {
    return Object.keys(e).length === 0;
  }
  function Qi(e) {
    return typeof e == "string" && e.charCodeAt(0) > 96;
  }
  function Ke(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  function ur(e, t) {
    return t && e && typeof e == "object" && e.styles && !e.styles.startsWith("@layer") && (e.styles = `@layer ${t}{${String(e.styles)}}`), e;
  }
  const ea = Ie.systemDefaultTheme = (0, Hi.default)(), ta = (e) => e && e.charAt(0).toLowerCase() + e.slice(1);
  function Ne({ defaultTheme: e, theme: t, themeId: r }) {
    return Zi(t) ? e : t[r] || t;
  }
  function ra(e) {
    return e ? (t, r) => r[e] : null;
  }
  function Ue(e, t, r) {
    let { ownerState: n } = t, o = (0, Pt.default)(t, Yi);
    const i = typeof e == "function" ? e((0, Y.default)({
      ownerState: n
    }, o)) : e;
    if (Array.isArray(i)) return i.flatMap((a) => Ue(a, (0, Y.default)({
      ownerState: n
    }, o), r));
    if (i && typeof i == "object" && Array.isArray(i.variants)) {
      const { variants: a = [] } = i;
      let l = (0, Pt.default)(i, Gi);
      return a.forEach((s) => {
        let p = true;
        if (typeof s.props == "function" ? p = s.props((0, Y.default)({
          ownerState: n
        }, o, n)) : Object.keys(s.props).forEach((f) => {
          (n == null ? void 0 : n[f]) !== s.props[f] && o[f] !== s.props[f] && (p = false);
        }), p) {
          Array.isArray(l) || (l = [
            l
          ]);
          const f = typeof s.style == "function" ? s.style((0, Y.default)({
            ownerState: n
          }, o, n)) : s.style;
          l.push(r ? ur((0, Xe.internal_serializeStyles)(f), r) : f);
        }
      }), l;
    }
    return r ? ur((0, Xe.internal_serializeStyles)(i), r) : i;
  }
  function na(e = {}) {
    const { themeId: t, defaultTheme: r = ea, rootShouldForwardProp: n = Ke, slotShouldForwardProp: o = Ke } = e, i = (a) => (0, qi.default)((0, Y.default)({}, a, {
      theme: Ne((0, Y.default)({}, a, {
        defaultTheme: r,
        themeId: t
      }))
    }));
    return i.__mui_systemSx = true, (a, c = {}) => {
      (0, Xe.internal_processStyles)(a, ($) => $.filter((_) => !(_ != null && _.__mui_systemSx)));
      const { name: l, slot: s, skipVariantsResolver: p, skipSx: f, overridesResolver: d = ra(ta(s)) } = c, g = (0, Pt.default)(c, Xi), h = l && l.startsWith("Mui") || s ? "components" : "custom", u = p !== void 0 ? p : s && s !== "Root" && s !== "root" || false, b = f || false;
      let S, w = Ke;
      s === "Root" || s === "root" ? w = n : s ? w = o : Qi(a) && (w = void 0);
      const O = (0, Xe.default)(a, (0, Y.default)({
        shouldForwardProp: w,
        label: S
      }, g)), x = ($) => typeof $ == "function" && $.__emotion_real !== $ || (0, Ui.isPlainObject)($) ? (_) => {
        const F = Ne({
          theme: _.theme,
          defaultTheme: r,
          themeId: t
        });
        return Ue($, (0, Y.default)({}, _, {
          theme: F
        }), F.modularCssLayers ? h : void 0);
      } : $, j = ($, ..._) => {
        let F = x($);
        const N = _ ? _.map(x) : [];
        l && d && N.push((L) => {
          const A = Ne((0, Y.default)({}, L, {
            defaultTheme: r,
            themeId: t
          }));
          if (!A.components || !A.components[l] || !A.components[l].styleOverrides) return null;
          const D = A.components[l].styleOverrides, q = {};
          return Object.entries(D).forEach(([ee, ue]) => {
            q[ee] = Ue(ue, (0, Y.default)({}, L, {
              theme: A
            }), A.modularCssLayers ? "theme" : void 0);
          }), d(L, q);
        }), l && !u && N.push((L) => {
          var A;
          const D = Ne((0, Y.default)({}, L, {
            defaultTheme: r,
            themeId: t
          })), q = D == null || (A = D.components) == null || (A = A[l]) == null ? void 0 : A.variants;
          return Ue({
            variants: q
          }, (0, Y.default)({}, L, {
            theme: D
          }), D.modularCssLayers ? "theme" : void 0);
        }), b || N.push(i);
        const B = N.length - _.length;
        if (Array.isArray($) && B > 0) {
          const L = new Array(B).fill("");
          F = [
            ...$,
            ...L
          ], F.raw = [
            ...$.raw,
            ...L
          ];
        }
        const W = O(F, ...N);
        return a.muiName && (W.muiName = a.muiName), W;
      };
      return O.withConfig && (j.withConfig = O.withConfig), j;
    };
  }
  function oa(e, t) {
    return y({
      toolbar: {
        minHeight: 56,
        [e.up("xs")]: {
          "@media (orientation: landscape)": {
            minHeight: 48
          }
        },
        [e.up("sm")]: {
          minHeight: 64
        }
      }
    }, t);
  }
  var I = {};
  const ia = ae(Qn), aa = ae(ko);
  var Jr = Dr;
  Object.defineProperty(I, "__esModule", {
    value: true
  });
  var ve = I.alpha = tn;
  I.blend = va;
  I.colorChannel = void 0;
  var sa = I.darken = Wt;
  I.decomposeColor = J;
  I.emphasize = rn;
  var la = I.getContrastRatio = ha;
  I.getLuminance = Je;
  I.hexToRgb = Zr;
  I.hslToRgb = en;
  var ca = I.lighten = Nt;
  I.private_safeAlpha = ma;
  I.private_safeColorChannel = void 0;
  I.private_safeDarken = ga;
  I.private_safeEmphasize = ba;
  I.private_safeLighten = ya;
  I.recomposeColor = _e;
  I.rgbToHex = pa;
  var dr = Jr(ia), ua = Jr(aa);
  function Ft(e, t = 0, r = 1) {
    return (0, ua.default)(e, t, r);
  }
  function Zr(e) {
    e = e.slice(1);
    const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
    let r = e.match(t);
    return r && r[0].length === 1 && (r = r.map((n) => n + n)), r ? `rgb${r.length === 4 ? "a" : ""}(${r.map((n, o) => o < 3 ? parseInt(n, 16) : Math.round(parseInt(n, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
  }
  function da(e) {
    const t = e.toString(16);
    return t.length === 1 ? `0${t}` : t;
  }
  function J(e) {
    if (e.type) return e;
    if (e.charAt(0) === "#") return J(Zr(e));
    const t = e.indexOf("("), r = e.substring(0, t);
    if ([
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "color"
    ].indexOf(r) === -1) throw new Error((0, dr.default)(9, e));
    let n = e.substring(t + 1, e.length - 1), o;
    if (r === "color") {
      if (n = n.split(" "), o = n.shift(), n.length === 4 && n[3].charAt(0) === "/" && (n[3] = n[3].slice(1)), [
        "srgb",
        "display-p3",
        "a98-rgb",
        "prophoto-rgb",
        "rec-2020"
      ].indexOf(o) === -1) throw new Error((0, dr.default)(10, o));
    } else n = n.split(",");
    return n = n.map((i) => parseFloat(i)), {
      type: r,
      values: n,
      colorSpace: o
    };
  }
  const Qr = (e) => {
    const t = J(e);
    return t.values.slice(0, 3).map((r, n) => t.type.indexOf("hsl") !== -1 && n !== 0 ? `${r}%` : r).join(" ");
  };
  I.colorChannel = Qr;
  const fa = (e, t) => {
    try {
      return Qr(e);
    } catch {
      return e;
    }
  };
  I.private_safeColorChannel = fa;
  function _e(e) {
    const { type: t, colorSpace: r } = e;
    let { values: n } = e;
    return t.indexOf("rgb") !== -1 ? n = n.map((o, i) => i < 3 ? parseInt(o, 10) : o) : t.indexOf("hsl") !== -1 && (n[1] = `${n[1]}%`, n[2] = `${n[2]}%`), t.indexOf("color") !== -1 ? n = `${r} ${n.join(" ")}` : n = `${n.join(", ")}`, `${t}(${n})`;
  }
  function pa(e) {
    if (e.indexOf("#") === 0) return e;
    const { values: t } = J(e);
    return `#${t.map((r, n) => da(n === 3 ? Math.round(255 * r) : r)).join("")}`;
  }
  function en(e) {
    e = J(e);
    const { values: t } = e, r = t[0], n = t[1] / 100, o = t[2] / 100, i = n * Math.min(o, 1 - o), a = (s, p = (s + r / 30) % 12) => o - i * Math.max(Math.min(p - 3, 9 - p, 1), -1);
    let c = "rgb";
    const l = [
      Math.round(a(0) * 255),
      Math.round(a(8) * 255),
      Math.round(a(4) * 255)
    ];
    return e.type === "hsla" && (c += "a", l.push(t[3])), _e({
      type: c,
      values: l
    });
  }
  function Je(e) {
    e = J(e);
    let t = e.type === "hsl" || e.type === "hsla" ? J(en(e)).values : e.values;
    return t = t.map((r) => (e.type !== "color" && (r /= 255), r <= 0.03928 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
  }
  function ha(e, t) {
    const r = Je(e), n = Je(t);
    return (Math.max(r, n) + 0.05) / (Math.min(r, n) + 0.05);
  }
  function tn(e, t) {
    return e = J(e), t = Ft(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, _e(e);
  }
  function ma(e, t, r) {
    try {
      return tn(e, t);
    } catch {
      return e;
    }
  }
  function Wt(e, t) {
    if (e = J(e), t = Ft(t), e.type.indexOf("hsl") !== -1) e.values[2] *= 1 - t;
    else if (e.type.indexOf("rgb") !== -1 || e.type.indexOf("color") !== -1) for (let r = 0; r < 3; r += 1) e.values[r] *= 1 - t;
    return _e(e);
  }
  function ga(e, t, r) {
    try {
      return Wt(e, t);
    } catch {
      return e;
    }
  }
  function Nt(e, t) {
    if (e = J(e), t = Ft(t), e.type.indexOf("hsl") !== -1) e.values[2] += (100 - e.values[2]) * t;
    else if (e.type.indexOf("rgb") !== -1) for (let r = 0; r < 3; r += 1) e.values[r] += (255 - e.values[r]) * t;
    else if (e.type.indexOf("color") !== -1) for (let r = 0; r < 3; r += 1) e.values[r] += (1 - e.values[r]) * t;
    return _e(e);
  }
  function ya(e, t, r) {
    try {
      return Nt(e, t);
    } catch {
      return e;
    }
  }
  function rn(e, t = 0.15) {
    return Je(e) > 0.5 ? Wt(e, t) : Nt(e, t);
  }
  function ba(e, t, r) {
    try {
      return rn(e, t);
    } catch {
      return e;
    }
  }
  function va(e, t, r, n = 1) {
    const o = (l, s) => Math.round((l ** (1 / n) * (1 - r) + s ** (1 / n) * r) ** n), i = J(e), a = J(t), c = [
      o(i.values[0], a.values[0]),
      o(i.values[1], a.values[1]),
      o(i.values[2], a.values[2])
    ];
    return _e({
      type: "rgb",
      values: c
    });
  }
  const Oe = {
    black: "#000",
    white: "#fff"
  }, xa = {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
    A100: "#f5f5f5",
    A200: "#eeeeee",
    A400: "#bdbdbd",
    A700: "#616161"
  }, pe = {
    50: "#f3e5f5",
    200: "#ce93d8",
    300: "#ba68c8",
    400: "#ab47bc",
    500: "#9c27b0",
    700: "#7b1fa2"
  }, he = {
    300: "#e57373",
    400: "#ef5350",
    500: "#f44336",
    700: "#d32f2f",
    800: "#c62828"
  }, we = {
    300: "#ffb74d",
    400: "#ffa726",
    500: "#ff9800",
    700: "#f57c00",
    900: "#e65100"
  }, me = {
    50: "#e3f2fd",
    200: "#90caf9",
    400: "#42a5f5",
    700: "#1976d2",
    800: "#1565c0"
  }, ge = {
    300: "#4fc3f7",
    400: "#29b6f6",
    500: "#03a9f4",
    700: "#0288d1",
    900: "#01579b"
  }, ye = {
    300: "#81c784",
    400: "#66bb6a",
    500: "#4caf50",
    700: "#388e3c",
    800: "#2e7d32",
    900: "#1b5e20"
  }, $a = [
    "mode",
    "contrastThreshold",
    "tonalOffset"
  ], fr = {
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    divider: "rgba(0, 0, 0, 0.12)",
    background: {
      paper: Oe.white,
      default: Oe.white
    },
    action: {
      active: "rgba(0, 0, 0, 0.54)",
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      disabled: "rgba(0, 0, 0, 0.26)",
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  }, _t = {
    text: {
      primary: Oe.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: Oe.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
  function pr(e, t, r, n) {
    const o = n.light || n, i = n.dark || n * 1.5;
    e[t] || (e.hasOwnProperty(r) ? e[t] = e[r] : t === "light" ? e.light = ca(e.main, o) : t === "dark" && (e.dark = sa(e.main, i)));
  }
  function Sa(e = "light") {
    return e === "dark" ? {
      main: me[200],
      light: me[50],
      dark: me[400]
    } : {
      main: me[700],
      light: me[400],
      dark: me[800]
    };
  }
  function Ra(e = "light") {
    return e === "dark" ? {
      main: pe[200],
      light: pe[50],
      dark: pe[400]
    } : {
      main: pe[500],
      light: pe[300],
      dark: pe[700]
    };
  }
  function Ca(e = "light") {
    return e === "dark" ? {
      main: he[500],
      light: he[300],
      dark: he[700]
    } : {
      main: he[700],
      light: he[400],
      dark: he[800]
    };
  }
  function _a(e = "light") {
    return e === "dark" ? {
      main: ge[400],
      light: ge[300],
      dark: ge[700]
    } : {
      main: ge[700],
      light: ge[500],
      dark: ge[900]
    };
  }
  function Ta(e = "light") {
    return e === "dark" ? {
      main: ye[400],
      light: ye[300],
      dark: ye[700]
    } : {
      main: ye[800],
      light: ye[500],
      dark: ye[900]
    };
  }
  function ka(e = "light") {
    return e === "dark" ? {
      main: we[400],
      light: we[300],
      dark: we[700]
    } : {
      main: "#ed6c02",
      light: we[500],
      dark: we[900]
    };
  }
  function wa(e) {
    const { mode: t = "light", contrastThreshold: r = 3, tonalOffset: n = 0.2 } = e, o = K(e, $a), i = e.primary || Sa(t), a = e.secondary || Ra(t), c = e.error || Ca(t), l = e.info || _a(t), s = e.success || Ta(t), p = e.warning || ka(t);
    function f(u) {
      return la(u, _t.text.primary) >= r ? _t.text.primary : fr.text.primary;
    }
    const d = ({ color: u, name: b, mainShade: S = 500, lightShade: w = 300, darkShade: O = 700 }) => {
      if (u = y({}, u), !u.main && u[S] && (u.main = u[S]), !u.hasOwnProperty("main")) throw new Error(Pe(11, b ? ` (${b})` : "", S));
      if (typeof u.main != "string") throw new Error(Pe(12, b ? ` (${b})` : "", JSON.stringify(u.main)));
      return pr(u, "light", w, n), pr(u, "dark", O, n), u.contrastText || (u.contrastText = f(u.main)), u;
    }, g = {
      dark: _t,
      light: fr
    };
    return re(y({
      common: y({}, Oe),
      mode: t,
      primary: d({
        color: i,
        name: "primary"
      }),
      secondary: d({
        color: a,
        name: "secondary",
        mainShade: "A400",
        lightShade: "A200",
        darkShade: "A700"
      }),
      error: d({
        color: c,
        name: "error"
      }),
      warning: d({
        color: p,
        name: "warning"
      }),
      info: d({
        color: l,
        name: "info"
      }),
      success: d({
        color: s,
        name: "success"
      }),
      grey: xa,
      contrastThreshold: r,
      getContrastText: f,
      augmentColor: d,
      tonalOffset: n
    }, g[t]), o);
  }
  const Ea = [
    "fontFamily",
    "fontSize",
    "fontWeightLight",
    "fontWeightRegular",
    "fontWeightMedium",
    "fontWeightBold",
    "htmlFontSize",
    "allVariants",
    "pxToRem"
  ];
  function Pa(e) {
    return Math.round(e * 1e5) / 1e5;
  }
  const hr = {
    textTransform: "uppercase"
  }, mr = '"Roboto", "Helvetica", "Arial", sans-serif';
  function Oa(e, t) {
    const r = typeof t == "function" ? t(e) : t, { fontFamily: n = mr, fontSize: o = 14, fontWeightLight: i = 300, fontWeightRegular: a = 400, fontWeightMedium: c = 500, fontWeightBold: l = 700, htmlFontSize: s = 16, allVariants: p, pxToRem: f } = r, d = K(r, Ea), g = o / 14, h = f || ((S) => `${S / s * g}rem`), u = (S, w, O, x, j) => y({
      fontFamily: n,
      fontWeight: S,
      fontSize: h(w),
      lineHeight: O
    }, n === mr ? {
      letterSpacing: `${Pa(x / w)}em`
    } : {}, j, p), b = {
      h1: u(i, 96, 1.167, -1.5),
      h2: u(i, 60, 1.2, -0.5),
      h3: u(a, 48, 1.167, 0),
      h4: u(a, 34, 1.235, 0.25),
      h5: u(a, 24, 1.334, 0),
      h6: u(c, 20, 1.6, 0.15),
      subtitle1: u(a, 16, 1.75, 0.15),
      subtitle2: u(c, 14, 1.57, 0.1),
      body1: u(a, 16, 1.5, 0.15),
      body2: u(a, 14, 1.43, 0.15),
      button: u(c, 14, 1.75, 0.4, hr),
      caption: u(a, 12, 1.66, 0.4),
      overline: u(a, 12, 2.66, 1, hr),
      inherit: {
        fontFamily: "inherit",
        fontWeight: "inherit",
        fontSize: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    };
    return re(y({
      htmlFontSize: s,
      pxToRem: h,
      fontFamily: n,
      fontSize: o,
      fontWeightLight: i,
      fontWeightRegular: a,
      fontWeightMedium: c,
      fontWeightBold: l
    }, b), d, {
      clone: false
    });
  }
  const Ma = 0.2, za = 0.14, Ia = 0.12;
  function k(...e) {
    return [
      `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,${Ma})`,
      `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,${za})`,
      `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,${Ia})`
    ].join(",");
  }
  const ja = [
    "none",
    k(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0),
    k(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0),
    k(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0),
    k(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
    k(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
    k(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
    k(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
    k(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
    k(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
    k(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
    k(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
    k(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
    k(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
    k(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
    k(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
    k(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
    k(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
    k(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
    k(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
    k(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
    k(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
    k(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
    k(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
    k(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)
  ], Ba = [
    "duration",
    "easing",
    "delay"
  ], Aa = {
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
  }, La = {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195
  };
  function gr(e) {
    return `${Math.round(e)}ms`;
  }
  function Fa(e) {
    if (!e) return 0;
    const t = e / 36;
    return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
  }
  function Wa(e) {
    const t = y({}, Aa, e.easing), r = y({}, La, e.duration);
    return y({
      getAutoHeightDuration: Fa,
      create: (o = [
        "all"
      ], i = {}) => {
        const { duration: a = r.standard, easing: c = t.easeInOut, delay: l = 0 } = i;
        return K(i, Ba), (Array.isArray(o) ? o : [
          o
        ]).map((s) => `${s} ${typeof a == "string" ? a : gr(a)} ${c} ${typeof l == "string" ? l : gr(l)}`).join(",");
      }
    }, e, {
      easing: t,
      duration: r
    });
  }
  const Na = {
    mobileStepper: 1e3,
    fab: 1050,
    speedDial: 1050,
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500
  }, Da = [
    "breakpoints",
    "mixins",
    "spacing",
    "palette",
    "transitions",
    "typography",
    "shape"
  ];
  function Va(e = {}, ...t) {
    const { mixins: r = {}, palette: n = {}, transitions: o = {}, typography: i = {} } = e, a = K(e, Da);
    if (e.vars && e.generateCssVars === void 0) throw new Error(Pe(18));
    const c = wa(n), l = Yr(e);
    let s = re(l, {
      mixins: oa(l.breakpoints, r),
      palette: c,
      shadows: ja.slice(),
      typography: Oa(c, i),
      transitions: Wa(o),
      zIndex: y({}, Na)
    });
    return s = re(s, a), s = t.reduce((p, f) => re(p, f), s), s.unstable_sxConfig = y({}, Ae, a == null ? void 0 : a.unstable_sxConfig), s.unstable_sx = function(f) {
      return yt({
        sx: f,
        theme: this
      });
    }, s;
  }
  const Ka = Va(), Ua = "$$material";
  function Ha(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  const nn = (e) => Ha(e) && e !== "classes", se = Ki({
    themeId: Ua,
    defaultTheme: Ka,
    rootShouldForwardProp: nn
  });
  function qa(e) {
    return $e("MuiSvgIcon", e);
  }
  Se("MuiSvgIcon", [
    "root",
    "colorPrimary",
    "colorSecondary",
    "colorAction",
    "colorError",
    "colorDisabled",
    "fontSizeInherit",
    "fontSizeSmall",
    "fontSizeMedium",
    "fontSizeLarge"
  ]);
  const Ya = [
    "children",
    "className",
    "color",
    "component",
    "fontSize",
    "htmlColor",
    "inheritViewBox",
    "titleAccess",
    "viewBox"
  ], yr = await R("react"), Ga = (e) => {
    const { color: t, fontSize: r, classes: n } = e, o = {
      root: [
        "root",
        t !== "inherit" && `color${T(t)}`,
        `fontSize${T(r)}`
      ]
    };
    return ze(o, qa, n);
  }, Xa = se("svg", {
    name: "MuiSvgIcon",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.root,
        r.color !== "inherit" && t[`color${T(r.color)}`],
        t[`fontSize${T(r.fontSize)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var r, n, o, i, a, c, l, s, p, f, d, g, h;
    return {
      userSelect: "none",
      width: "1em",
      height: "1em",
      display: "inline-block",
      fill: t.hasSvgAsChild ? void 0 : "currentColor",
      flexShrink: 0,
      transition: (r = e.transitions) == null || (n = r.create) == null ? void 0 : n.call(r, "fill", {
        duration: (o = e.transitions) == null || (o = o.duration) == null ? void 0 : o.shorter
      }),
      fontSize: {
        inherit: "inherit",
        small: ((i = e.typography) == null || (a = i.pxToRem) == null ? void 0 : a.call(i, 20)) || "1.25rem",
        medium: ((c = e.typography) == null || (l = c.pxToRem) == null ? void 0 : l.call(c, 24)) || "1.5rem",
        large: ((s = e.typography) == null || (p = s.pxToRem) == null ? void 0 : p.call(s, 35)) || "2.1875rem"
      }[t.fontSize],
      color: (f = (d = (e.vars || e).palette) == null || (d = d[t.color]) == null ? void 0 : d.main) != null ? f : {
        action: (g = (e.vars || e).palette) == null || (g = g.action) == null ? void 0 : g.active,
        disabled: (h = (e.vars || e).palette) == null || (h = h.action) == null ? void 0 : h.disabled,
        inherit: void 0
      }[t.color]
    };
  }), Ot = yr.forwardRef(function(t, r) {
    const n = Re({
      props: t,
      name: "MuiSvgIcon"
    }), { children: o, className: i, color: a = "inherit", component: c = "svg", fontSize: l = "medium", htmlColor: s, inheritViewBox: p = false, titleAccess: f, viewBox: d = "0 0 24 24" } = n, g = K(n, Ya), h = yr.isValidElement(o) && o.type === "svg", u = y({}, n, {
      color: a,
      component: c,
      fontSize: l,
      instanceFontSize: t.fontSize,
      inheritViewBox: p,
      viewBox: d,
      hasSvgAsChild: h
    }), b = {};
    p || (b.viewBox = d);
    const S = Ga(u);
    return m.jsxs(Xa, y({
      as: c,
      className: V(S.root, i),
      focusable: "false",
      color: s,
      "aria-hidden": f ? void 0 : true,
      role: f ? "img" : void 0,
      ref: r
    }, b, g, h && o.props, {
      ownerState: u,
      children: [
        h ? o.props.children : o,
        f ? m.jsx("title", {
          children: f
        }) : null
      ]
    }));
  });
  Ot.muiName = "SvgIcon";
  const br = await R("react");
  function Ja(e, t) {
    function r(n, o) {
      return m.jsx(Ot, y({
        "data-testid": `${t}Icon`,
        ref: o
      }, n, {
        children: e
      }));
    }
    return r.muiName = Ot.muiName, br.memo(br.forwardRef(r));
  }
  const Za = Ja(m.jsx("path", {
    d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
  }), "ArrowBack"), Qa = await R("react"), vr = Qa.createContext(null);
  function es(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  const { Children: ts, cloneElement: He, isValidElement: qe } = await R("react");
  function Dt(e, t) {
    var r = function(i) {
      return t && qe(i) ? t(i) : i;
    }, n = /* @__PURE__ */ Object.create(null);
    return e && ts.map(e, function(o) {
      return o;
    }).forEach(function(o) {
      n[o.key] = r(o);
    }), n;
  }
  function rs(e, t) {
    e = e || {}, t = t || {};
    function r(p) {
      return p in t ? t[p] : e[p];
    }
    var n = /* @__PURE__ */ Object.create(null), o = [];
    for (var i in e) i in t ? o.length && (n[i] = o, o = []) : o.push(i);
    var a, c = {};
    for (var l in t) {
      if (n[l]) for (a = 0; a < n[l].length; a++) {
        var s = n[l][a];
        c[n[l][a]] = r(s);
      }
      c[l] = r(l);
    }
    for (a = 0; a < o.length; a++) c[o[a]] = r(o[a]);
    return c;
  }
  function fe(e, t, r) {
    return r[t] != null ? r[t] : e.props[t];
  }
  function ns(e, t) {
    return Dt(e.children, function(r) {
      return He(r, {
        onExited: t.bind(null, r),
        in: true,
        appear: fe(r, "appear", e),
        enter: fe(r, "enter", e),
        exit: fe(r, "exit", e)
      });
    });
  }
  function os(e, t, r) {
    var n = Dt(e.children), o = rs(t, n);
    return Object.keys(o).forEach(function(i) {
      var a = o[i];
      if (qe(a)) {
        var c = i in t, l = i in n, s = t[i], p = qe(s) && !s.props.in;
        l && (!c || p) ? o[i] = He(a, {
          onExited: r.bind(null, a),
          in: true,
          exit: fe(a, "exit", e),
          enter: fe(a, "enter", e)
        }) : !l && c && !p ? o[i] = He(a, {
          in: false
        }) : l && c && qe(s) && (o[i] = He(a, {
          onExited: r.bind(null, a),
          in: s.props.in,
          exit: fe(a, "exit", e),
          enter: fe(a, "enter", e)
        }));
      }
    }), o;
  }
  const De = await R("react");
  var is = Object.values || function(e) {
    return Object.keys(e).map(function(t) {
      return e[t];
    });
  }, as = {
    component: "div",
    childFactory: function(t) {
      return t;
    }
  }, Vt = function(e) {
    Ln(t, e);
    function t(n, o) {
      var i;
      i = e.call(this, n, o) || this;
      var a = i.handleExited.bind(es(i));
      return i.state = {
        contextValue: {
          isMounting: true
        },
        handleExited: a,
        firstRender: true
      }, i;
    }
    var r = t.prototype;
    return r.componentDidMount = function() {
      this.mounted = true, this.setState({
        contextValue: {
          isMounting: false
        }
      });
    }, r.componentWillUnmount = function() {
      this.mounted = false;
    }, t.getDerivedStateFromProps = function(o, i) {
      var a = i.children, c = i.handleExited, l = i.firstRender;
      return {
        children: l ? ns(o, c) : os(o, a, c),
        firstRender: false
      };
    }, r.handleExited = function(o, i) {
      var a = Dt(this.props.children);
      o.key in a || (o.props.onExited && o.props.onExited(i), this.mounted && this.setState(function(c) {
        var l = y({}, c.children);
        return delete l[o.key], {
          children: l
        };
      }));
    }, r.render = function() {
      var o = this.props, i = o.component, a = o.childFactory, c = K(o, [
        "component",
        "childFactory"
      ]), l = this.state.contextValue, s = is(this.state.children).map(a);
      return delete c.appear, delete c.enter, delete c.exit, i === null ? De.createElement(vr.Provider, {
        value: l
      }, s) : De.createElement(vr.Provider, {
        value: l
      }, De.createElement(i, c, s));
    }, t;
  }(De.Component);
  Vt.propTypes = {};
  Vt.defaultProps = as;
  const xr = await R("react");
  function ss(e) {
    const { className: t, classes: r, pulsate: n = false, rippleX: o, rippleY: i, rippleSize: a, in: c, onExited: l, timeout: s } = e, [p, f] = xr.useState(false), d = V(t, r.ripple, r.rippleVisible, n && r.ripplePulsate), g = {
      width: a,
      height: a,
      top: -(a / 2) + i,
      left: -(a / 2) + o
    }, h = V(r.child, p && r.childLeaving, n && r.childPulsate);
    return !c && !p && f(true), xr.useEffect(() => {
      if (!c && l != null) {
        const u = setTimeout(l, s);
        return () => {
          clearTimeout(u);
        };
      }
    }, [
      l,
      c,
      s
    ]), m.jsx("span", {
      className: d,
      style: g,
      children: m.jsx("span", {
        className: h
      })
    });
  }
  const G = Se("MuiTouchRipple", [
    "root",
    "ripple",
    "rippleVisible",
    "ripplePulsate",
    "child",
    "childLeaving",
    "childPulsate"
  ]), ls = [
    "center",
    "classes",
    "className"
  ];
  let bt = (e) => e, $r, Sr, Rr, Cr;
  const U = await R("react"), Mt = 550, cs = 80, us = Ze($r || ($r = bt`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`)), ds = Ze(Sr || (Sr = bt`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`)), fs = Ze(Rr || (Rr = bt`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`)), ps = se("span", {
    name: "MuiTouchRipple",
    slot: "Root"
  })({
    overflow: "hidden",
    pointerEvents: "none",
    position: "absolute",
    zIndex: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: "inherit"
  }), hs = se(ss, {
    name: "MuiTouchRipple",
    slot: "Ripple"
  })(Cr || (Cr = bt`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`), G.rippleVisible, us, Mt, ({ theme: e }) => e.transitions.easing.easeInOut, G.ripplePulsate, ({ theme: e }) => e.transitions.duration.shorter, G.child, G.childLeaving, ds, Mt, ({ theme: e }) => e.transitions.easing.easeInOut, G.childPulsate, fs, ({ theme: e }) => e.transitions.easing.easeInOut), ms = U.forwardRef(function(t, r) {
    const n = Re({
      props: t,
      name: "MuiTouchRipple"
    }), { center: o = false, classes: i = {}, className: a } = n, c = K(n, ls), [l, s] = U.useState([]), p = U.useRef(0), f = U.useRef(null);
    U.useEffect(() => {
      f.current && (f.current(), f.current = null);
    }, [
      l
    ]);
    const d = U.useRef(false), g = ho(), h = U.useRef(null), u = U.useRef(null), b = U.useCallback((x) => {
      const { pulsate: j, rippleX: $, rippleY: _, rippleSize: F, cb: N } = x;
      s((B) => [
        ...B,
        m.jsx(hs, {
          classes: {
            ripple: V(i.ripple, G.ripple),
            rippleVisible: V(i.rippleVisible, G.rippleVisible),
            ripplePulsate: V(i.ripplePulsate, G.ripplePulsate),
            child: V(i.child, G.child),
            childLeaving: V(i.childLeaving, G.childLeaving),
            childPulsate: V(i.childPulsate, G.childPulsate)
          },
          timeout: Mt,
          pulsate: j,
          rippleX: $,
          rippleY: _,
          rippleSize: F
        }, p.current)
      ]), p.current += 1, f.current = N;
    }, [
      i
    ]), S = U.useCallback((x = {}, j = {}, $ = () => {
    }) => {
      const { pulsate: _ = false, center: F = o || j.pulsate, fakeElement: N = false } = j;
      if ((x == null ? void 0 : x.type) === "mousedown" && d.current) {
        d.current = false;
        return;
      }
      (x == null ? void 0 : x.type) === "touchstart" && (d.current = true);
      const B = N ? null : u.current, W = B ? B.getBoundingClientRect() : {
        width: 0,
        height: 0,
        left: 0,
        top: 0
      };
      let L, A, D;
      if (F || x === void 0 || x.clientX === 0 && x.clientY === 0 || !x.clientX && !x.touches) L = Math.round(W.width / 2), A = Math.round(W.height / 2);
      else {
        const { clientX: q, clientY: ee } = x.touches && x.touches.length > 0 ? x.touches[0] : x;
        L = Math.round(q - W.left), A = Math.round(ee - W.top);
      }
      if (F) D = Math.sqrt((2 * W.width ** 2 + W.height ** 2) / 3), D % 2 === 0 && (D += 1);
      else {
        const q = Math.max(Math.abs((B ? B.clientWidth : 0) - L), L) * 2 + 2, ee = Math.max(Math.abs((B ? B.clientHeight : 0) - A), A) * 2 + 2;
        D = Math.sqrt(q ** 2 + ee ** 2);
      }
      x != null && x.touches ? h.current === null && (h.current = () => {
        b({
          pulsate: _,
          rippleX: L,
          rippleY: A,
          rippleSize: D,
          cb: $
        });
      }, g.start(cs, () => {
        h.current && (h.current(), h.current = null);
      })) : b({
        pulsate: _,
        rippleX: L,
        rippleY: A,
        rippleSize: D,
        cb: $
      });
    }, [
      o,
      b,
      g
    ]), w = U.useCallback(() => {
      S({}, {
        pulsate: true
      });
    }, [
      S
    ]), O = U.useCallback((x, j) => {
      if (g.clear(), (x == null ? void 0 : x.type) === "touchend" && h.current) {
        h.current(), h.current = null, g.start(0, () => {
          O(x, j);
        });
        return;
      }
      h.current = null, s(($) => $.length > 0 ? $.slice(1) : $), f.current = j;
    }, [
      g
    ]);
    return U.useImperativeHandle(r, () => ({
      pulsate: w,
      start: S,
      stop: O
    }), [
      w,
      S,
      O
    ]), m.jsx(ps, y({
      className: V(G.root, i.root, a),
      ref: u
    }, c, {
      children: m.jsx(Vt, {
        component: null,
        exit: true,
        children: l
      })
    }));
  });
  function gs(e) {
    return $e("MuiButtonBase", e);
  }
  const ys = Se("MuiButtonBase", [
    "root",
    "disabled",
    "focusVisible"
  ]), bs = [
    "action",
    "centerRipple",
    "children",
    "className",
    "component",
    "disabled",
    "disableRipple",
    "disableTouchRipple",
    "focusRipple",
    "focusVisibleClassName",
    "LinkComponent",
    "onBlur",
    "onClick",
    "onContextMenu",
    "onDragLeave",
    "onFocus",
    "onFocusVisible",
    "onKeyDown",
    "onKeyUp",
    "onMouseDown",
    "onMouseLeave",
    "onMouseUp",
    "onTouchEnd",
    "onTouchMove",
    "onTouchStart",
    "tabIndex",
    "TouchRippleProps",
    "touchRippleRef",
    "type"
  ], oe = await R("react"), vs = (e) => {
    const { disabled: t, focusVisible: r, focusVisibleClassName: n, classes: o } = e, a = ze({
      root: [
        "root",
        t && "disabled",
        r && "focusVisible"
      ]
    }, gs, o);
    return r && n && (a.root += ` ${n}`), a;
  }, xs = se("button", {
    name: "MuiButtonBase",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    boxSizing: "border-box",
    WebkitTapHighlightColor: "transparent",
    backgroundColor: "transparent",
    outline: 0,
    border: 0,
    margin: 0,
    borderRadius: 0,
    padding: 0,
    cursor: "pointer",
    userSelect: "none",
    verticalAlign: "middle",
    MozAppearance: "none",
    WebkitAppearance: "none",
    textDecoration: "none",
    color: "inherit",
    "&::-moz-focus-inner": {
      borderStyle: "none"
    },
    [`&.${ys.disabled}`]: {
      pointerEvents: "none",
      cursor: "default"
    },
    "@media print": {
      colorAdjust: "exact"
    }
  }), on = oe.forwardRef(function(t, r) {
    const n = Re({
      props: t,
      name: "MuiButtonBase"
    }), { action: o, centerRipple: i = false, children: a, className: c, component: l = "button", disabled: s = false, disableRipple: p = false, disableTouchRipple: f = false, focusRipple: d = false, LinkComponent: g = "a", onBlur: h, onClick: u, onContextMenu: b, onDragLeave: S, onFocus: w, onFocusVisible: O, onKeyDown: x, onKeyUp: j, onMouseDown: $, onMouseLeave: _, onMouseUp: F, onTouchEnd: N, onTouchMove: B, onTouchStart: W, tabIndex: L = 0, TouchRippleProps: A, touchRippleRef: D, type: q } = n, ee = K(n, bs), ue = oe.useRef(null), te = oe.useRef(null), sn = tr(te, D), { isFocusVisibleRef: Kt, onFocus: ln, onBlur: cn, ref: un } = So(), [de, Le] = oe.useState(false);
    s && de && Le(false), oe.useImperativeHandle(o, () => ({
      focusVisible: () => {
        Le(true), ue.current.focus();
      }
    }), []);
    const [vt, dn] = oe.useState(false);
    oe.useEffect(() => {
      dn(true);
    }, []);
    const fn = vt && !p && !s;
    oe.useEffect(() => {
      de && d && !p && vt && te.current.pulsate();
    }, [
      p,
      d,
      de,
      vt
    ]);
    function ne(v, Ht, kn = f) {
      return We((qt) => (Ht && Ht(qt), !kn && te.current && te.current[v](qt), true));
    }
    const pn = ne("start", $), hn = ne("stop", b), mn = ne("stop", S), gn = ne("stop", F), yn = ne("stop", (v) => {
      de && v.preventDefault(), _ && _(v);
    }), bn = ne("start", W), vn = ne("stop", N), xn = ne("stop", B), $n = ne("stop", (v) => {
      cn(), Kt.current === false && Le(false), h && h(v);
    }, false), Sn = We((v) => {
      ue.current || (ue.current = v.currentTarget), ln(v), Kt.current === true && (Le(true), O && O(v)), w && w(v);
    }), xt = () => {
      const v = ue.current;
      return l && l !== "button" && !(v.tagName === "A" && v.href);
    }, $t = oe.useRef(false), Rn = We((v) => {
      d && !$t.current && de && te.current && v.key === " " && ($t.current = true, te.current.stop(v, () => {
        te.current.start(v);
      })), v.target === v.currentTarget && xt() && v.key === " " && v.preventDefault(), x && x(v), v.target === v.currentTarget && xt() && v.key === "Enter" && !s && (v.preventDefault(), u && u(v));
    }), Cn = We((v) => {
      d && v.key === " " && te.current && de && !v.defaultPrevented && ($t.current = false, te.current.stop(v, () => {
        te.current.pulsate(v);
      })), j && j(v), u && v.target === v.currentTarget && xt() && v.key === " " && !v.defaultPrevented && u(v);
    });
    let Fe = l;
    Fe === "button" && (ee.href || ee.to) && (Fe = g);
    const Te = {};
    Fe === "button" ? (Te.type = q === void 0 ? "button" : q, Te.disabled = s) : (!ee.href && !ee.to && (Te.role = "button"), s && (Te["aria-disabled"] = s));
    const _n = tr(r, un, ue), Ut = y({}, n, {
      centerRipple: i,
      component: l,
      disabled: s,
      disableRipple: p,
      disableTouchRipple: f,
      focusRipple: d,
      tabIndex: L,
      focusVisible: de
    }), Tn = vs(Ut);
    return m.jsxs(xs, y({
      as: Fe,
      className: V(Tn.root, c),
      ownerState: Ut,
      onBlur: $n,
      onClick: u,
      onContextMenu: hn,
      onFocus: Sn,
      onKeyDown: Rn,
      onKeyUp: Cn,
      onMouseDown: pn,
      onMouseLeave: yn,
      onMouseUp: gn,
      onDragLeave: mn,
      onTouchEnd: vn,
      onTouchMove: xn,
      onTouchStart: bn,
      ref: _n,
      tabIndex: s ? -1 : L,
      type: q
    }, Te, ee, {
      children: [
        a,
        fn ? m.jsx(ms, y({
          ref: sn,
          center: i
        }, A)) : null
      ]
    }));
  });
  function $s(e) {
    return $e("MuiIconButton", e);
  }
  const Ss = Se("MuiIconButton", [
    "root",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorError",
    "colorInfo",
    "colorSuccess",
    "colorWarning",
    "edgeStart",
    "edgeEnd",
    "sizeSmall",
    "sizeMedium",
    "sizeLarge"
  ]), Rs = [
    "edge",
    "children",
    "className",
    "color",
    "disabled",
    "disableFocusRipple",
    "size"
  ], Cs = await R("react"), _s = (e) => {
    const { classes: t, disabled: r, color: n, edge: o, size: i } = e, a = {
      root: [
        "root",
        r && "disabled",
        n !== "default" && `color${T(n)}`,
        o && `edge${T(o)}`,
        `size${T(i)}`
      ]
    };
    return ze(a, $s, t);
  }, Ts = se(on, {
    name: "MuiIconButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.root,
        r.color !== "default" && t[`color${T(r.color)}`],
        r.edge && t[`edge${T(r.edge)}`],
        t[`size${T(r.size)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => y({
    textAlign: "center",
    flex: "0 0 auto",
    fontSize: e.typography.pxToRem(24),
    padding: 8,
    borderRadius: "50%",
    overflow: "visible",
    color: (e.vars || e).palette.action.active,
    transition: e.transitions.create("background-color", {
      duration: e.transitions.duration.shortest
    })
  }, !t.disableRipple && {
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})` : ve(e.palette.action.active, e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }
  }, t.edge === "start" && {
    marginLeft: t.size === "small" ? -3 : -12
  }, t.edge === "end" && {
    marginRight: t.size === "small" ? -3 : -12
  }), ({ theme: e, ownerState: t }) => {
    var r;
    const n = (r = (e.vars || e).palette) == null ? void 0 : r[t.color];
    return y({}, t.color === "inherit" && {
      color: "inherit"
    }, t.color !== "inherit" && t.color !== "default" && y({
      color: n == null ? void 0 : n.main
    }, !t.disableRipple && {
      "&:hover": y({}, n && {
        backgroundColor: e.vars ? `rgba(${n.mainChannel} / ${e.vars.palette.action.hoverOpacity})` : ve(n.main, e.palette.action.hoverOpacity)
      }, {
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      })
    }), t.size === "small" && {
      padding: 5,
      fontSize: e.typography.pxToRem(18)
    }, t.size === "large" && {
      padding: 12,
      fontSize: e.typography.pxToRem(28)
    }, {
      [`&.${Ss.disabled}`]: {
        backgroundColor: "transparent",
        color: (e.vars || e).palette.action.disabled
      }
    });
  }), ks = Cs.forwardRef(function(t, r) {
    const n = Re({
      props: t,
      name: "MuiIconButton"
    }), { edge: o = false, children: i, className: a, color: c = "default", disabled: l = false, disableFocusRipple: s = false, size: p = "medium" } = n, f = K(n, Rs), d = y({}, n, {
      edge: o,
      color: c,
      disabled: l,
      disableFocusRipple: s,
      size: p
    }), g = _s(d);
    return m.jsx(Ts, y({
      className: V(g.root, a),
      centerRipple: true,
      focusRipple: !s,
      disabled: l,
      ref: r
    }, f, {
      ownerState: d,
      children: i
    }));
  });
  function ws(e) {
    return $e("MuiTypography", e);
  }
  Se("MuiTypography", [
    "root",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "subtitle1",
    "subtitle2",
    "body1",
    "body2",
    "inherit",
    "button",
    "caption",
    "overline",
    "alignLeft",
    "alignRight",
    "alignCenter",
    "alignJustify",
    "noWrap",
    "gutterBottom",
    "paragraph"
  ]);
  const Es = [
    "align",
    "className",
    "component",
    "gutterBottom",
    "noWrap",
    "paragraph",
    "variant",
    "variantMapping"
  ], Ps = await R("react"), Os = (e) => {
    const { align: t, gutterBottom: r, noWrap: n, paragraph: o, variant: i, classes: a } = e, c = {
      root: [
        "root",
        i,
        e.align !== "inherit" && `align${T(t)}`,
        r && "gutterBottom",
        n && "noWrap",
        o && "paragraph"
      ]
    };
    return ze(c, ws, a);
  }, Ms = se("span", {
    name: "MuiTypography",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.root,
        r.variant && t[r.variant],
        r.align !== "inherit" && t[`align${T(r.align)}`],
        r.noWrap && t.noWrap,
        r.gutterBottom && t.gutterBottom,
        r.paragraph && t.paragraph
      ];
    }
  })(({ theme: e, ownerState: t }) => y({
    margin: 0
  }, t.variant === "inherit" && {
    font: "inherit"
  }, t.variant !== "inherit" && e.typography[t.variant], t.align !== "inherit" && {
    textAlign: t.align
  }, t.noWrap && {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  }, t.gutterBottom && {
    marginBottom: "0.35em"
  }, t.paragraph && {
    marginBottom: 16
  })), _r = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
    subtitle1: "h6",
    subtitle2: "h6",
    body1: "p",
    body2: "p",
    inherit: "p"
  }, zs = {
    primary: "primary.main",
    textPrimary: "text.primary",
    secondary: "secondary.main",
    textSecondary: "text.secondary",
    error: "error.main"
  }, Is = (e) => zs[e] || e, M = Ps.forwardRef(function(t, r) {
    const n = Re({
      props: t,
      name: "MuiTypography"
    }), o = Is(n.color), i = Gr(y({}, n, {
      color: o
    })), { align: a = "inherit", className: c, component: l, gutterBottom: s = false, noWrap: p = false, paragraph: f = false, variant: d = "body1", variantMapping: g = _r } = i, h = K(i, Es), u = y({}, i, {
      align: a,
      color: o,
      className: c,
      component: l,
      gutterBottom: s,
      noWrap: p,
      paragraph: f,
      variant: d,
      variantMapping: g
    }), b = l || (f ? "p" : g[d] || _r[d]) || "span", S = Os(u);
    return m.jsx(Ms, y({
      as: b,
      ref: r,
      ownerState: u,
      className: V(S.root, c)
    }, h));
  });
  function js(e) {
    return $e("MuiButton", e);
  }
  const Ve = Se("MuiButton", [
    "root",
    "text",
    "textInherit",
    "textPrimary",
    "textSecondary",
    "textSuccess",
    "textError",
    "textInfo",
    "textWarning",
    "outlined",
    "outlinedInherit",
    "outlinedPrimary",
    "outlinedSecondary",
    "outlinedSuccess",
    "outlinedError",
    "outlinedInfo",
    "outlinedWarning",
    "contained",
    "containedInherit",
    "containedPrimary",
    "containedSecondary",
    "containedSuccess",
    "containedError",
    "containedInfo",
    "containedWarning",
    "disableElevation",
    "focusVisible",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorSuccess",
    "colorError",
    "colorInfo",
    "colorWarning",
    "textSizeSmall",
    "textSizeMedium",
    "textSizeLarge",
    "outlinedSizeSmall",
    "outlinedSizeMedium",
    "outlinedSizeLarge",
    "containedSizeSmall",
    "containedSizeMedium",
    "containedSizeLarge",
    "sizeMedium",
    "sizeSmall",
    "sizeLarge",
    "fullWidth",
    "startIcon",
    "endIcon",
    "icon",
    "iconSizeSmall",
    "iconSizeMedium",
    "iconSizeLarge"
  ]), Bs = await R("react"), As = Bs.createContext({}), Ls = await R("react"), Fs = Ls.createContext(void 0), Ws = [
    "children",
    "color",
    "component",
    "className",
    "disabled",
    "disableElevation",
    "disableFocusRipple",
    "endIcon",
    "focusVisibleClassName",
    "fullWidth",
    "size",
    "startIcon",
    "type",
    "variant"
  ], Tt = await R("react"), Ns = (e) => {
    const { color: t, disableElevation: r, fullWidth: n, size: o, variant: i, classes: a } = e, c = {
      root: [
        "root",
        i,
        `${i}${T(t)}`,
        `size${T(o)}`,
        `${i}Size${T(o)}`,
        `color${T(t)}`,
        r && "disableElevation",
        n && "fullWidth"
      ],
      label: [
        "label"
      ],
      startIcon: [
        "icon",
        "startIcon",
        `iconSize${T(o)}`
      ],
      endIcon: [
        "icon",
        "endIcon",
        `iconSize${T(o)}`
      ]
    }, l = ze(c, js, a);
    return y({}, a, l);
  }, an = (e) => y({}, e.size === "small" && {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }, e.size === "medium" && {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }, e.size === "large" && {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }), Ds = se(on, {
    shouldForwardProp: (e) => nn(e) || e === "classes",
    name: "MuiButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.root,
        t[r.variant],
        t[`${r.variant}${T(r.color)}`],
        t[`size${T(r.size)}`],
        t[`${r.variant}Size${T(r.size)}`],
        r.color === "inherit" && t.colorInherit,
        r.disableElevation && t.disableElevation,
        r.fullWidth && t.fullWidth
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var r, n;
    const o = e.palette.mode === "light" ? e.palette.grey[300] : e.palette.grey[800], i = e.palette.mode === "light" ? e.palette.grey.A100 : e.palette.grey[700];
    return y({}, e.typography.button, {
      minWidth: 64,
      padding: "6px 16px",
      borderRadius: (e.vars || e).shape.borderRadius,
      transition: e.transitions.create([
        "background-color",
        "box-shadow",
        "border-color",
        "color"
      ], {
        duration: e.transitions.duration.short
      }),
      "&:hover": y({
        textDecoration: "none",
        backgroundColor: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / ${e.vars.palette.action.hoverOpacity})` : ve(e.palette.text.primary, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "text" && t.color !== "inherit" && {
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : ve(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "outlined" && t.color !== "inherit" && {
        border: `1px solid ${(e.vars || e).palette[t.color].main}`,
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : ve(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "contained" && {
        backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedHoverBg : i,
        boxShadow: (e.vars || e).shadows[4],
        "@media (hover: none)": {
          boxShadow: (e.vars || e).shadows[2],
          backgroundColor: (e.vars || e).palette.grey[300]
        }
      }, t.variant === "contained" && t.color !== "inherit" && {
        backgroundColor: (e.vars || e).palette[t.color].dark,
        "@media (hover: none)": {
          backgroundColor: (e.vars || e).palette[t.color].main
        }
      }),
      "&:active": y({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[8]
      }),
      [`&.${Ve.focusVisible}`]: y({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[6]
      }),
      [`&.${Ve.disabled}`]: y({
        color: (e.vars || e).palette.action.disabled
      }, t.variant === "outlined" && {
        border: `1px solid ${(e.vars || e).palette.action.disabledBackground}`
      }, t.variant === "contained" && {
        color: (e.vars || e).palette.action.disabled,
        boxShadow: (e.vars || e).shadows[0],
        backgroundColor: (e.vars || e).palette.action.disabledBackground
      })
    }, t.variant === "text" && {
      padding: "6px 8px"
    }, t.variant === "text" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main
    }, t.variant === "outlined" && {
      padding: "5px 15px",
      border: "1px solid currentColor"
    }, t.variant === "outlined" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main,
      border: e.vars ? `1px solid rgba(${e.vars.palette[t.color].mainChannel} / 0.5)` : `1px solid ${ve(e.palette[t.color].main, 0.5)}`
    }, t.variant === "contained" && {
      color: e.vars ? e.vars.palette.text.primary : (r = (n = e.palette).getContrastText) == null ? void 0 : r.call(n, e.palette.grey[300]),
      backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedBg : o,
      boxShadow: (e.vars || e).shadows[2]
    }, t.variant === "contained" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].contrastText,
      backgroundColor: (e.vars || e).palette[t.color].main
    }, t.color === "inherit" && {
      color: "inherit",
      borderColor: "currentColor"
    }, t.size === "small" && t.variant === "text" && {
      padding: "4px 5px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "text" && {
      padding: "8px 11px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "outlined" && {
      padding: "3px 9px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "outlined" && {
      padding: "7px 21px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "contained" && {
      padding: "4px 10px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "contained" && {
      padding: "8px 22px",
      fontSize: e.typography.pxToRem(15)
    }, t.fullWidth && {
      width: "100%"
    });
  }, ({ ownerState: e }) => e.disableElevation && {
    boxShadow: "none",
    "&:hover": {
      boxShadow: "none"
    },
    [`&.${Ve.focusVisible}`]: {
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none"
    },
    [`&.${Ve.disabled}`]: {
      boxShadow: "none"
    }
  }), Vs = se("span", {
    name: "MuiButton",
    slot: "StartIcon",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.startIcon,
        t[`iconSize${T(r.size)}`]
      ];
    }
  })(({ ownerState: e }) => y({
    display: "inherit",
    marginRight: 8,
    marginLeft: -4
  }, e.size === "small" && {
    marginLeft: -2
  }, an(e))), Ks = se("span", {
    name: "MuiButton",
    slot: "EndIcon",
    overridesResolver: (e, t) => {
      const { ownerState: r } = e;
      return [
        t.endIcon,
        t[`iconSize${T(r.size)}`]
      ];
    }
  })(({ ownerState: e }) => y({
    display: "inherit",
    marginRight: -4,
    marginLeft: 8
  }, e.size === "small" && {
    marginRight: -2
  }, an(e))), Tr = Tt.forwardRef(function(t, r) {
    const n = Tt.useContext(As), o = Tt.useContext(Fs), i = Ye(n, t), a = Re({
      props: i,
      name: "MuiButton"
    }), { children: c, color: l = "primary", component: s = "button", className: p, disabled: f = false, disableElevation: d = false, disableFocusRipple: g = false, endIcon: h, focusVisibleClassName: u, fullWidth: b = false, size: S = "medium", startIcon: w, type: O, variant: x = "text" } = a, j = K(a, Ws), $ = y({}, a, {
      color: l,
      component: s,
      disabled: f,
      disableElevation: d,
      disableFocusRipple: g,
      fullWidth: b,
      size: S,
      type: O,
      variant: x
    }), _ = Ns($), F = w && m.jsx(Vs, {
      className: _.startIcon,
      ownerState: $,
      children: w
    }), N = h && m.jsx(Ks, {
      className: _.endIcon,
      ownerState: $,
      children: h
    }), B = o || "";
    return m.jsxs(Ds, y({
      ownerState: $,
      className: V(n.className, _.root, p, B),
      component: s,
      disabled: f,
      focusRipple: !g,
      focusVisibleClassName: V(_.focusVisible, u),
      ref: r,
      type: O
    }, j, {
      classes: _,
      children: [
        F,
        c,
        N
      ]
    }));
  }), Us = () => !window.invokeNative;
  async function kt(e, t, r) {
    const n = {
      method: "post",
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(t)
    };
    return Us() && r ? r : (await fetch(`https://npwd_stats/${e}`, n)).json();
  }
  let Hs, be, qs, Ys, Gs, Xs, Js, Zs, Qs, wt, el, tl, rl, kr, wr;
  ({ useEffect: Hs, useState: be } = await R("react"));
  qs = await R("react-dom");
  ({ BrowserRouter: Ys, useHistory: Gs } = await R("react-router-dom"));
  Xs = ce.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 100vh;
  max-height: 100%;
  background: ${({ isDarkMode: e }) => e ? "#121212" : "#fafafa"};
  color: ${({ isDarkMode: e }) => e ? "#f5f5f5" : "#111"};
`;
  Js = ce.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 0.85rem 0.35rem;
`;
  Zs = ce.div`
  display: flex;
  gap: 0.5rem;
  padding: 0 0.85rem 0.35rem;
`;
  Qs = ce.div`
  flex: 1;
  overflow: auto;
  padding: 0.5rem 0.85rem 1rem;
`;
  wt = ce.div`
  border-radius: 12px;
  padding: 0.75rem;
  margin-bottom: 0.65rem;
  background: ${({ isDarkMode: e }) => e ? "#1e1e1e" : "#fff"};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
`;
  el = [
    {
      citizenid: "1001",
      kills: 12,
      deaths: 4,
      assists: 3,
      headshots: 5,
      accuracy: 41.2
    },
    {
      citizenid: "1002",
      kills: 9,
      deaths: 6,
      assists: 2,
      headshots: 2,
      accuracy: 33
    }
  ];
  tl = {
    citizenid: "1001",
    kills: 12,
    deaths: 4,
    assists: 3,
    headshots: 5,
    accuracy: 41.2
  };
  rl = {
    run: 25,
    drive: 29,
    shoot: 33,
    swim: 25,
    lung: 16,
    runMeters: 240,
    driveMeters: 1200,
    shootHits: 8,
    swimMeters: 12,
    diveSeconds: 20
  };
  kr = ({ row: e }) => m.jsxs(m.Fragment, {
    children: [
      m.jsx(M, {
        variant: "body2",
        children: `Kills: ${e.kills}`
      }),
      m.jsx(M, {
        variant: "body2",
        children: `Tode: ${e.deaths}`
      }),
      m.jsx(M, {
        variant: "body2",
        children: `Assists: ${e.assists}`
      }),
      m.jsx(M, {
        variant: "body2",
        children: `Kopfsch\xFCsse: ${e.headshots}`
      }),
      m.jsx(M, {
        variant: "body2",
        children: `Trefferquote: ${e.accuracy ?? 0}%`
      })
    ]
  });
  nl = (e) => {
    const t = Gs(), r = e.theme.palette.mode === "dark", [n, o] = be("fitness"), [i, a] = be([]), [c, l] = be(null), [s, p] = be(null), [f, d] = be(false), [g, h] = be(false);
    return Hs(() => {
      kt("npwd:stats:getFitness", {}, {
        status: "ok",
        data: rl
      }).then((u) => {
        if (u.status !== "ok" || !u.data) {
          d(true);
          return;
        }
        p(u.data);
      }), kt("npwd:pvpranks:getLeaderboard", {}, {
        status: "ok",
        data: el
      }).then((u) => {
        if (u.status !== "ok" || !u.data) {
          h(true);
          return;
        }
        a(u.data);
      }), kt("npwd:pvpranks:getPlayerStats", {}, {
        status: "ok",
        data: tl
      }).then((u) => {
        if (u.status !== "ok" || !u.data) {
          h(true);
          return;
        }
        l(u.data);
      });
    }, []), m.jsxs(Xs, {
      isDarkMode: r,
      children: [
        m.jsxs(Js, {
          children: [
            m.jsx(ks, {
              size: "small",
              onClick: () => t.push("/"),
              color: "inherit",
              children: m.jsx(Za, {})
            }),
            m.jsx(M, {
              variant: "h6",
              children: "Stats"
            })
          ]
        }),
        m.jsxs(Zs, {
          children: [
            m.jsx(Tr, {
              size: "small",
              variant: n === "fitness" ? "contained" : "text",
              onClick: () => o("fitness"),
              children: "Fitness"
            }),
            m.jsx(Tr, {
              size: "small",
              variant: n === "hotzones" ? "contained" : "text",
              onClick: () => o("hotzones"),
              children: "Hotzones Stats"
            })
          ]
        }),
        m.jsxs(Qs, {
          children: [
            n === "fitness" && (f ? m.jsx(M, {
              variant: "body2",
              children: "Werte konnten nicht geladen werden."
            }) : s ? m.jsxs(wt, {
              isDarkMode: r,
              children: [
                m.jsx(M, {
                  variant: "body2",
                  children: `Laufen: ${s.run}`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Fahren: ${s.drive}`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Schie\xDFen: ${s.shoot}`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Schwimmen: ${s.swim}`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Lungenvolumen: ${s.lung} Sekunden`
                }),
                m.jsx(M, {
                  variant: "subtitle2",
                  children: "T\xE4gliche Ziele"
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Laufen: ${s.runMeters} / 1000 m`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Fahren: ${s.driveMeters} / 5000 m`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Schie\xDFen: ${s.shootHits} / 40 Treffer`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Schwimmen: ${s.swimMeters} / 50 m`
                }),
                m.jsx(M, {
                  variant: "body2",
                  children: `Tauchen: ${s.diveSeconds} / 60 Sekunden`
                })
              ]
            }) : null),
            n === "hotzones" && (g ? m.jsx(M, {
              variant: "body2",
              children: "Werte konnten nicht geladen werden."
            }) : m.jsxs(m.Fragment, {
              children: [
                c && m.jsxs(wt, {
                  isDarkMode: r,
                  children: [
                    m.jsx(M, {
                      variant: "subtitle2",
                      children: "Deine Werte"
                    }),
                    m.jsx(kr, {
                      row: c
                    })
                  ]
                }),
                i.map((u, b) => m.jsxs(wt, {
                  isDarkMode: r,
                  children: [
                    m.jsx(M, {
                      variant: "subtitle2",
                      children: `#${b + 1} ${u.citizenid}`
                    }),
                    m.jsx(kr, {
                      row: u
                    })
                  ]
                }, `${u.citizenid}-${b}`))
              ]
            }))
          ]
        })
      ]
    });
  };
  wr = typeof document < "u" ? document.getElementById("root") : null;
  wr && !window.invokeNative && qs.render(m.jsx(Ys, {
    children: m.jsx(nl, {
      theme: {
        palette: {
          mode: "dark"
        }
      },
      i18n: {},
      settings: {}
    })
  }), wr);
});
export {
  nl as A,
  __tla,
  m as j
};
