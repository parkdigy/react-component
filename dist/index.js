'use strict';var React=require('react'),classNames=require('classnames'),compilerRuntime=require('react/compiler-runtime'),material=require('@mui/material'),compare=require('@pdg/compare'),reactMui=require('@pdg/react-mui'),formatting=require('@pdg/formatting'),dayjs=require('dayjs'),copy=require('copy-to-clipboard');function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
    return o;
  }
}
function _iterableToArrayLimit(r, t) {
  var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    var l,
      n,
      i,
      a,
      u = [],
      o = true,
      f = false;
    try {
      if (i = (e = e.call(r)).next, 0 === t) ; else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
    } catch (r) {
      f = true, n = r;
    } finally {
      try {
        if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return u;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _taggedTemplateLiteral(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, {
    raw: {
      value: Object.freeze(t)
    }
  }));
}
function _toConsumableArray(r) {
  var a = _iterableToArray(r);
  return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _toPrimitive(t, e) {
  if ("object" != typeof t || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}/********************************************************************************************************************
 * PCommonBaseCssPropertyKeys
 * ******************************************************************************************************************/
var PCommonBaseCssPropertyKeys = ['border', 'borderColor', 'borderStyle', 'borderWidth', 'borderTop', 'borderTopColor', 'borderTopStyle', 'borderTopWidth', 'borderRight', 'borderRightColor', 'borderRightStyle', 'borderRightWidth', 'borderBottom', 'borderBottomColor', 'borderBottomStyle', 'borderBottomWidth', 'borderLeft', 'borderLeftColor', 'borderLeftStyle', 'borderLeftWidth', 'borderRadius', 'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius', 'outline', 'outlineColor', 'outlineStyle', 'outlineWidth', 'outlineOffset', 'color', 'backgroundColor', 'bgcolor', 'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'p', 'pt', 'pr', 'pb', 'pl', 'px', 'py', 'paddingX', 'paddingY', 'paddingInline', 'paddingInlineStart', 'paddingInlineEnd', 'paddingBlock', 'paddingBlockStart', 'paddingBlockEnd', 'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'marginX', 'marginY', 'm', 'mt', 'mr', 'mb', 'ml', 'mx', 'my', 'marginInline', 'marginInlineStart', 'marginInlineEnd', 'marginBlock', 'marginBlockStart', 'marginBlockEnd', 'displayPrint', 'display', 'overflow', 'textOverflow', 'visibility', 'whiteSpace', 'flexBasis', 'flexDirection', 'flexWrap', 'justifyContent', 'alignItems', 'alignContent', 'order', 'flex', 'flexGrow', 'flexShrink', 'alignSelf', 'justifyItems', 'justifySelf', 'gap', 'rowGap', 'columnGap', 'gridColumn', 'gridRow', 'gridAutoFlow', 'gridAutoColumns', 'gridAutoRows', 'gridTemplateColumns', 'gridTemplateRows', 'gridTemplateAreas', 'gridArea', 'position', 'zIndex', 'top', 'right', 'bottom', 'left', 'boxShadow', 'width', 'maxWidth', 'minWidth', 'height', 'maxHeight', 'minHeight', 'boxSizing', 'font', 'fontFamily', 'fontSize', 'fontStyle', 'fontWeight', 'letterSpacing', 'textTransform', 'lineHeight', 'textAlign', 'opacity', 'fillOpacity', 'floodOpacity', 'stopOpacity', 'strokeOpacity'];

/********************************************************************************************************************
 * PCommonCssProperties
 * ******************************************************************************************************************/var _excluded$l = ["sx", "children", "color", "bgcolor", "backgroundColor", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor", "ph", "pv", "mh", "mv", "fullSize", "fullWidth", "fullHeight", "baseComponent", "customCssProperties"];
var PBaseComponent = function PBaseComponent(t0) {
  var $ = compilerRuntime.c(59);
  var Component;
  var children;
  var customCssProperties;
  var fullHeight;
  var fullSize;
  var fullWidth;
  var initBackgroundColor;
  var initBgColor;
  var initBorderBottomColor;
  var initBorderColor;
  var initBorderLeftColor;
  var initBorderRightColor;
  var initBorderTopColor;
  var initColor;
  var initOutlineColor;
  var initProps;
  var mh;
  var mv;
  var ph;
  var pv;
  var sx;
  if ($[0] !== t0) {
    var _t = t0;
    sx = _t.sx;
    children = _t.children;
    initColor = _t.color;
    initBgColor = _t.bgcolor;
    initBackgroundColor = _t.backgroundColor;
    initBorderColor = _t.borderColor;
    initBorderTopColor = _t.borderTopColor;
    initBorderRightColor = _t.borderRightColor;
    initBorderBottomColor = _t.borderBottomColor;
    initBorderLeftColor = _t.borderLeftColor;
    initOutlineColor = _t.outlineColor;
    ph = _t.ph;
    pv = _t.pv;
    mh = _t.mh;
    mv = _t.mv;
    fullSize = _t.fullSize;
    fullWidth = _t.fullWidth;
    fullHeight = _t.fullHeight;
    Component = _t.baseComponent;
    customCssProperties = _t.customCssProperties;
    initProps = _objectWithoutProperties(_t, _excluded$l);
    $[0] = t0;
    $[1] = Component;
    $[2] = children;
    $[3] = customCssProperties;
    $[4] = fullHeight;
    $[5] = fullSize;
    $[6] = fullWidth;
    $[7] = initBackgroundColor;
    $[8] = initBgColor;
    $[9] = initBorderBottomColor;
    $[10] = initBorderColor;
    $[11] = initBorderLeftColor;
    $[12] = initBorderRightColor;
    $[13] = initBorderTopColor;
    $[14] = initColor;
    $[15] = initOutlineColor;
    $[16] = initProps;
    $[17] = mh;
    $[18] = mv;
    $[19] = ph;
    $[20] = pv;
    $[21] = sx;
  } else {
    Component = $[1];
    children = $[2];
    customCssProperties = $[3];
    fullHeight = $[4];
    fullSize = $[5];
    fullWidth = $[6];
    initBackgroundColor = $[7];
    initBgColor = $[8];
    initBorderBottomColor = $[9];
    initBorderColor = $[10];
    initBorderLeftColor = $[11];
    initBorderRightColor = $[12];
    initBorderTopColor = $[13];
    initColor = $[14];
    initOutlineColor = $[15];
    initProps = $[16];
    mh = $[17];
    mv = $[18];
    ph = $[19];
    pv = $[20];
    sx = $[21];
  }
  var parseSxValue = reactMui.useParseSxValue();
  var color = reactMui.useBreakpointSxValue(initColor);
  var bgcolor = reactMui.useBreakpointSxValue(initBgColor);
  var backgroundColor = reactMui.useBreakpointSxValue(initBackgroundColor);
  var borderColor = reactMui.useBreakpointSxValue(initBorderColor);
  var borderTopColor = reactMui.useBreakpointSxValue(initBorderTopColor);
  var borderRightColor = reactMui.useBreakpointSxValue(initBorderRightColor);
  var borderBottomColor = reactMui.useBreakpointSxValue(initBorderBottomColor);
  var borderLeftColor = reactMui.useBreakpointSxValue(initBorderLeftColor);
  var outlineColor = reactMui.useBreakpointSxValue(initOutlineColor);
  var colors;
  if ($[22] !== backgroundColor || $[23] !== bgcolor || $[24] !== borderBottomColor || $[25] !== borderColor || $[26] !== borderLeftColor || $[27] !== borderRightColor || $[28] !== borderTopColor || $[29] !== color || $[30] !== customCssProperties || $[31] !== outlineColor || $[32] !== parseSxValue) {
    colors = {
      color: color,
      bgcolor: bgcolor,
      backgroundColor: backgroundColor,
      borderColor: borderColor,
      borderTopColor: borderTopColor,
      borderRightColor: borderRightColor,
      borderBottomColor: borderBottomColor,
      borderLeftColor: borderLeftColor,
      outlineColor: outlineColor
    };
    Object.entries(colors).forEach(function (t1) {
      var _t2 = _slicedToArray(t1, 2),
        key = _t2[0],
        value = _t2[1];
      if (value === undefined) {
        delete colors[key];
      } else {
        if (!(customCssProperties !== null && customCssProperties !== void 0 && customCssProperties.includes("color"))) {
          colors[key] = parseSxValue(key, value, _temp$3);
        }
      }
    });
    $[22] = backgroundColor;
    $[23] = bgcolor;
    $[24] = borderBottomColor;
    $[25] = borderColor;
    $[26] = borderLeftColor;
    $[27] = borderRightColor;
    $[28] = borderTopColor;
    $[29] = color;
    $[30] = customCssProperties;
    $[31] = outlineColor;
    $[32] = parseSxValue;
    $[33] = colors;
  } else {
    colors = $[33];
  }
  var colors_0 = colors;
  var componentProps;
  var extraSx;
  if ($[34] !== colors_0 || $[35] !== customCssProperties || $[36] !== fullHeight || $[37] !== fullSize || $[38] !== fullWidth || $[39] !== initProps || $[40] !== mh || $[41] !== mv || $[42] !== ph || $[43] !== pv) {
    extraSx = {};
    componentProps = {};
    var _t3;
    if ($[46] !== colors_0 || $[47] !== initProps) {
      _t3 = _objectSpread2(_objectSpread2({}, initProps), colors_0);
      $[46] = colors_0;
      $[47] = initProps;
      $[48] = _t3;
    } else {
      _t3 = $[48];
    }
    var allProps = _t3;
    for (var _i = 0, _Object$keys = Object.keys(allProps); _i < _Object$keys.length; _i++) {
      var key_0 = _Object$keys[_i];
      var value_0 = allProps[key_0];
      if (value_0 === undefined) {
        continue;
      }
      if (PCommonBaseCssPropertyKeys.includes(key_0)) {
        if (customCssProperties !== null && customCssProperties !== void 0 && customCssProperties.includes(key_0)) {
          componentProps[key_0] = value_0;
        } else {
          extraSx[key_0] = value_0;
        }
      } else {
        componentProps[key_0] = value_0;
      }
    }
    if (ph != null) {
      extraSx.paddingLeft = ph;
      extraSx.paddingRight = ph;
    }
    if (pv != null) {
      extraSx.paddingTop = pv;
      extraSx.paddingBottom = pv;
    }
    if (mh != null) {
      extraSx.marginLeft = mh;
      extraSx.marginRight = mh;
    }
    if (mv != null) {
      extraSx.marginTop = mv;
      extraSx.marginBottom = mv;
    }
    if (fullWidth || fullSize) {
      extraSx.width = "100%";
    }
    if (fullHeight || fullSize) {
      extraSx.height = "100%";
    }
    $[34] = colors_0;
    $[35] = customCssProperties;
    $[36] = fullHeight;
    $[37] = fullSize;
    $[38] = fullWidth;
    $[39] = initProps;
    $[40] = mh;
    $[41] = mv;
    $[42] = ph;
    $[43] = pv;
    $[44] = componentProps;
    $[45] = extraSx;
  } else {
    componentProps = $[44];
    extraSx = $[45];
  }
  var t1;
  if ($[49] !== extraSx || $[50] !== sx) {
    t1 = sx ? [].concat(_toConsumableArray(Array.isArray(sx) ? sx : sx ? [sx] : []), [extraSx]) : [extraSx];
    $[49] = extraSx;
    $[50] = sx;
    $[51] = t1;
  } else {
    t1 = $[51];
  }
  var t2;
  if ($[52] !== componentProps || $[53] !== t1) {
    t2 = _objectSpread2({
      sx: t1
    }, componentProps);
    $[52] = componentProps;
    $[53] = t1;
    $[54] = t2;
  } else {
    t2 = $[54];
  }
  var props = t2;
  var BaseComponent = Component;
  var t3;
  if ($[55] !== BaseComponent || $[56] !== children || $[57] !== props) {
    t3 = /*#__PURE__*/React.createElement(BaseComponent, props, children);
    $[55] = BaseComponent;
    $[56] = children;
    $[57] = props;
    $[58] = t3;
  } else {
    t3 = $[58];
  }
  return t3;
};
function _temp$3(v) {
  switch (v) {
    case "primary":
    case "secondary":
    case "error":
    case "info":
    case "success":
    case "warning":
      {
        return "".concat(v, ".main");
      }
    default:
      {
        return v;
      }
  }
}var _excluded$k = ["ref", "className", "children", "size", "color", "tooltip", "tooltipPlacement", "tooltipProps", "sx"];
var NamedFontSize = ['inherit', 'large', 'medium', 'small'];
var NamedColor$1 = ['inherit', 'action', 'disabled', 'primary', 'secondary', 'error', 'info', 'success', 'warning'];
var PIcon = function PIcon(t0) {
  var $ = compilerRuntime.c(45);
  var InitChildren;
  var className;
  var initColor;
  var initSize;
  var props;
  var ref;
  var sx;
  var t1;
  var tooltip;
  var tooltipProps;
  if ($[0] !== t0) {
    var _t = t0;
    ref = _t.ref;
    className = _t.className;
    InitChildren = _t.children;
    initSize = _t.size;
    initColor = _t.color;
    tooltip = _t.tooltip;
    t1 = _t.tooltipPlacement;
    tooltipProps = _t.tooltipProps;
    sx = _t.sx;
    props = _objectWithoutProperties(_t, _excluded$k);
    $[0] = t0;
    $[1] = InitChildren;
    $[2] = className;
    $[3] = initColor;
    $[4] = initSize;
    $[5] = props;
    $[6] = ref;
    $[7] = sx;
    $[8] = t1;
    $[9] = tooltip;
    $[10] = tooltipProps;
  } else {
    InitChildren = $[1];
    className = $[2];
    initColor = $[3];
    initSize = $[4];
    props = $[5];
    ref = $[6];
    sx = $[7];
    t1 = $[8];
    tooltip = $[9];
    tooltipProps = $[10];
  }
  var tooltipPlacement = t1 === undefined ? "top" : t1;
  var breakpointColor = reactMui.useBreakpointSxValue(initColor);
  var breakpointSize = reactMui.useBreakpointSxValue(initSize);
  var innerRef = React.useRef(null);
  var t2;
  if ($[11] !== ref) {
    t2 = function t2(r) {
      if (ref) {
        if (typeof ref === "function") {
          ref(r);
        } else {
          ref.current = r;
        }
      }
      innerRef.current = r;
    };
    $[11] = ref;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  var contentIconRef = t2;
  var t3;
  if (InitChildren === undefined) {
    t3 = null;
  } else {
    var T0;
    var _t2;
    var t5;
    var t6;
    var t7;
    var t8;
    var t9;
    if ($[13] !== breakpointColor || $[14] !== breakpointSize || $[15] !== className || $[16] !== contentIconRef || $[17] !== sx) {
      var extraSx = {};
      var fontSize = undefined;
      var color = undefined;
      if (typeof breakpointSize === "string" && compare.contains(NamedFontSize, breakpointSize)) {
        fontSize = breakpointSize;
      } else {
        extraSx.fontSize = breakpointSize;
      }
      if (typeof breakpointColor === "string" && compare.contains(NamedColor$1, breakpointColor)) {
        color = breakpointColor;
      } else {
        extraSx.color = breakpointColor;
      }
      T0 = PBaseComponent;
      _t2 = material.Icon;
      t5 = contentIconRef;
      t6 = fontSize;
      t7 = color;
      if ($[25] !== className) {
        t8 = classNames("PIcon", className);
        $[25] = className;
        $[26] = t8;
      } else {
        t8 = $[26];
      }
      t9 = reactMui.mergeSx(sx, extraSx);
      $[13] = breakpointColor;
      $[14] = breakpointSize;
      $[15] = className;
      $[16] = contentIconRef;
      $[17] = sx;
      $[18] = T0;
      $[19] = _t2;
      $[20] = t5;
      $[21] = t6;
      $[22] = t7;
      $[23] = t8;
      $[24] = t9;
    } else {
      T0 = $[18];
      _t2 = $[19];
      t5 = $[20];
      t6 = $[21];
      t7 = $[22];
      t8 = $[23];
      t9 = $[24];
    }
    var t10;
    if ($[27] === Symbol["for"]("react.memo_cache_sentinel")) {
      t10 = ["color", "fontSize"];
      $[27] = t10;
    } else {
      t10 = $[27];
    }
    var t11;
    if ($[28] !== InitChildren) {
      t11 = typeof InitChildren === "string" ? InitChildren.replace(/[A-Z]/g, _temp$2) : /*#__PURE__*/React.createElement(InitChildren, null);
      $[28] = InitChildren;
      $[29] = t11;
    } else {
      t11 = $[29];
    }
    var t12;
    if ($[30] !== T0 || $[31] !== props || $[32] !== t11 || $[33] !== _t2 || $[34] !== t5 || $[35] !== t6 || $[36] !== t7 || $[37] !== t8 || $[38] !== t9) {
      t12 = /*#__PURE__*/React.createElement(T0, _extends({
        baseComponent: _t2,
        ref: t5,
        fontSize: t6,
        color: t7,
        className: t8,
        sx: t9,
        customCssProperties: t10
      }, props), t11);
      $[30] = T0;
      $[31] = props;
      $[32] = t11;
      $[33] = _t2;
      $[34] = t5;
      $[35] = t6;
      $[36] = t7;
      $[37] = t8;
      $[38] = t9;
      $[39] = t12;
    } else {
      t12 = $[39];
    }
    t3 = t12;
  }
  var content = t3;
  var t4;
  if ($[40] !== content || $[41] !== tooltip || $[42] !== tooltipPlacement || $[43] !== tooltipProps) {
    t4 = !content ? null : tooltip ? /*#__PURE__*/React.createElement(material.Tooltip, _extends({
      title: tooltip,
      placement: tooltipPlacement,
      arrow: true
    }, tooltipProps), content) : content;
    $[40] = content;
    $[41] = tooltip;
    $[42] = tooltipPlacement;
    $[43] = tooltipProps;
    $[44] = t4;
  } else {
    t4 = $[44];
  }
  return t4;
};
function _temp$2(letter, idx) {
  return "".concat(idx > 0 ? "_" : "").concat(letter.toLowerCase());
}var PBox = function PBox(props) {
  var $ = compilerRuntime.c(2);
  var t0;
  if ($[0] !== props) {
    t0 = /*#__PURE__*/React.createElement(PBaseComponent, _extends({
      baseComponent: material.Box
    }, props));
    $[0] = props;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
};var _excluded$j = ["className", "span", "inline", "center", "centerHorizontal", "centerCenter", "gap", "spacing", "flexWrap", "nowrap", "alignItems", "justifyContent"];
var PFlexRowBox = function PFlexRowBox(t0) {
  var $ = compilerRuntime.c(25);
  var alignItems;
  var center;
  var centerCenter;
  var centerHorizontal;
  var className;
  var flexWrap;
  var gap;
  var inline;
  var justifyContent;
  var nowrap;
  var props;
  var spacing;
  var span;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    span = _t.span;
    inline = _t.inline;
    center = _t.center;
    centerHorizontal = _t.centerHorizontal;
    centerCenter = _t.centerCenter;
    gap = _t.gap;
    spacing = _t.spacing;
    flexWrap = _t.flexWrap;
    nowrap = _t.nowrap;
    alignItems = _t.alignItems;
    justifyContent = _t.justifyContent;
    props = _objectWithoutProperties(_t, _excluded$j);
    $[0] = t0;
    $[1] = alignItems;
    $[2] = center;
    $[3] = centerCenter;
    $[4] = centerHorizontal;
    $[5] = className;
    $[6] = flexWrap;
    $[7] = gap;
    $[8] = inline;
    $[9] = justifyContent;
    $[10] = nowrap;
    $[11] = props;
    $[12] = spacing;
    $[13] = span;
  } else {
    alignItems = $[1];
    center = $[2];
    centerCenter = $[3];
    centerHorizontal = $[4];
    className = $[5];
    flexWrap = $[6];
    gap = $[7];
    inline = $[8];
    justifyContent = $[9];
    nowrap = $[10];
    props = $[11];
    spacing = $[12];
    span = $[13];
  }
  var t1;
  if ($[14] !== className) {
    t1 = classNames("PFlexRowBox", className);
    $[14] = className;
    $[15] = t1;
  } else {
    t1 = $[15];
  }
  var t2 = span ? "span" : "div";
  var t3 = inline ? "inline-flex" : "flex";
  var t4 = alignItems !== null && alignItems !== void 0 ? alignItems : center || centerCenter ? "center" : undefined;
  var t5 = justifyContent !== null && justifyContent !== void 0 ? justifyContent : centerHorizontal || centerCenter ? "center" : undefined;
  var t6 = gap !== null && gap !== void 0 ? gap : spacing;
  var t7 = flexWrap !== null && flexWrap !== void 0 ? flexWrap : nowrap ? "nowrap" : "wrap";
  var t8;
  if ($[16] !== props || $[17] !== t1 || $[18] !== t2 || $[19] !== t3 || $[20] !== t4 || $[21] !== t5 || $[22] !== t6 || $[23] !== t7) {
    t8 = /*#__PURE__*/React.createElement(PBox, _extends({
      className: t1,
      component: t2,
      display: t3,
      alignItems: t4,
      justifyContent: t5,
      gap: t6,
      flexWrap: t7
    }, props));
    $[16] = props;
    $[17] = t1;
    $[18] = t2;
    $[19] = t3;
    $[20] = t4;
    $[21] = t5;
    $[22] = t6;
    $[23] = t7;
    $[24] = t8;
  } else {
    t8 = $[24];
  }
  return t8;
};var _excluded$i = ["className", "style", "sx", "text", "icon", "position", "children"];
var PHelper = function PHelper(t0) {
  var $ = compilerRuntime.c(28);
  var children;
  var className;
  var initStyle;
  var position;
  var props;
  var sx;
  var t1;
  var text;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    initStyle = _t.style;
    sx = _t.sx;
    text = _t.text;
    t1 = _t.icon;
    position = _t.position;
    children = _t.children;
    props = _objectWithoutProperties(_t, _excluded$i);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = initStyle;
    $[4] = position;
    $[5] = props;
    $[6] = sx;
    $[7] = t1;
    $[8] = text;
  } else {
    children = $[1];
    className = $[2];
    initStyle = $[3];
    position = $[4];
    props = $[5];
    sx = $[6];
    t1 = $[7];
    text = $[8];
  }
  var icon = t1 === undefined ? "HelpOutline" : t1;
  var existsChildren = children != null;
  var t2;
  bb0: {
    if (! /*#__PURE__*/React.isValidElement(text) && !["string", "number"].includes(_typeof(text))) {
      t2 = null;
      break bb0;
    }
    if (typeof text === "string" && text === "") {
      t2 = null;
      break bb0;
    }
    var style;
    if ($[9] !== existsChildren || $[10] !== position) {
      style = {};
      if (existsChildren) {
        if (position === "left") {
          style.marginRight = "0.1em";
        } else {
          style.marginLeft = "0.1em";
        }
      }
      $[9] = existsChildren;
      $[10] = position;
      $[11] = style;
    } else {
      style = $[11];
    }
    var _t2;
    if ($[12] !== className) {
      _t2 = classNames("PHelper-Icon", className);
      $[12] = className;
      $[13] = _t2;
    } else {
      _t2 = $[13];
    }
    var t4;
    if ($[14] !== initStyle || $[15] !== style) {
      t4 = _objectSpread2(_objectSpread2({}, style), initStyle);
      $[14] = initStyle;
      $[15] = style;
      $[16] = t4;
    } else {
      t4 = $[16];
    }
    var t5;
    if ($[17] !== icon || $[18] !== props || $[19] !== sx || $[20] !== _t2 || $[21] !== t4 || $[22] !== text) {
      t5 = /*#__PURE__*/React.createElement(PIcon, _extends({
        className: _t2,
        style: t4,
        sx: sx,
        tooltip: text
      }, props), icon);
      $[17] = icon;
      $[18] = props;
      $[19] = sx;
      $[20] = _t2;
      $[21] = t4;
      $[22] = text;
      $[23] = t5;
    } else {
      t5 = $[23];
    }
    t2 = t5;
  }
  var pdgIcon = t2;
  var t3;
  if ($[24] !== children || $[25] !== pdgIcon || $[26] !== position) {
    t3 = !children ? pdgIcon : pdgIcon ? /*#__PURE__*/React.createElement(PFlexRowBox, {
      inline: true,
      center: true,
      span: true,
      className: "PHelper"
    }, position === "left" && pdgIcon, children, position !== "left" && pdgIcon) : /*#__PURE__*/React.createElement(React.Fragment, null, children);
    $[24] = children;
    $[25] = pdgIcon;
    $[26] = position;
    $[27] = t3;
  } else {
    t3 = $[27];
  }
  return t3;
};var _excluded$h = ["size", "fontSize", "center", "line"];
var PTypography = function PTypography(t0) {
  var $ = compilerRuntime.c(13);
  var center;
  var initFontSize;
  var initProps;
  var initSize;
  var line;
  if ($[0] !== t0) {
    var _t = t0;
    initSize = _t.size;
    initFontSize = _t.fontSize;
    center = _t.center;
    line = _t.line;
    initProps = _objectWithoutProperties(_t, _excluded$h);
    $[0] = t0;
    $[1] = center;
    $[2] = initFontSize;
    $[3] = initProps;
    $[4] = initSize;
    $[5] = line;
  } else {
    center = $[1];
    initFontSize = $[2];
    initProps = $[3];
    initSize = $[4];
    line = $[5];
  }
  var size = reactMui.useBreakpointSxValue(initSize !== null && initSize !== void 0 ? initSize : initFontSize);
  var newProps;
  if ($[6] !== center || $[7] !== initProps || $[8] !== line || $[9] !== size) {
    newProps = _objectSpread2({}, initProps);
    if (size) {
      bb0: switch (size) {
        case "small":
          {
            newProps.fontSize = "0.7rem";
            break bb0;
          }
        case "medium":
          {
            break bb0;
          }
        case "large":
          {
            newProps.fontSize = "1.2rem";
            break bb0;
          }
        default:
          {
            newProps.fontSize = size;
          }
      }
    }
    if (center) {
      newProps.textAlign = "center";
    }
    if (newProps.display === undefined && line) {
      newProps.display = "block";
    }
    $[6] = center;
    $[7] = initProps;
    $[8] = line;
    $[9] = size;
    $[10] = newProps;
  } else {
    newProps = $[10];
  }
  var props = newProps;
  var t1;
  if ($[11] !== props) {
    t1 = /*#__PURE__*/React.createElement(PBaseComponent, _extends({
      baseComponent: material.Typography
    }, props));
    $[11] = props;
    $[12] = t1;
  } else {
    t1 = $[12];
  }
  return t1;
};var _excluded$g = ["className", "size", "fontSize", "color", "helper", "children"];
var PText = function PText(_ref) {
  var className = _ref.className,
    size = _ref.size,
    fontSize = _ref.fontSize,
    color = _ref.color,
    helper = _ref.helper,
    children = _ref.children,
    props = _objectWithoutProperties(_ref, _excluded$g);
  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return function () {
    var content = /*#__PURE__*/React.createElement(PTypography, _extends({
      size: size,
      fontSize: fontSize,
      color: color,
      className: classNames('PText', className)
    }, props), children);
    if (!helper) return content;
    if (_typeof(helper) === 'object' && Object.keys(helper).includes('text')) {
      return /*#__PURE__*/React.createElement(PHelper, _extends({
        size: size !== null && size !== void 0 ? size : fontSize,
        color: color
      }, helper), content);
    } else {
      return /*#__PURE__*/React.createElement(PHelper, {
        text: helper
      }, content);
    }
  }();
};var _excluded$f = ["children", "value", "className"];
var PBusinessNoText = function PBusinessNoText(t0) {
  var $ = compilerRuntime.c(11);
  var children;
  var className;
  var props;
  var value;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    value = _t.value;
    className = _t.className;
    props = _objectWithoutProperties(_t, _excluded$f);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = props;
    $[4] = value;
  } else {
    children = $[1];
    className = $[2];
    props = $[3];
    value = $[4];
  }
  var finalValue = children != null ? children : value != null ? value : "";
  var t1;
  if ($[5] !== finalValue) {
    t1 = formatting.formatBusinessNo(finalValue).substring(0, 12);
    $[5] = finalValue;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  var content = t1;
  var t2;
  if ($[7] !== className || $[8] !== content || $[9] !== props) {
    t2 = content ? /*#__PURE__*/React.createElement(PText, _extends({
      className: classNames("PBusinessNoText", className)
    }, props), content) : null;
    $[7] = className;
    $[8] = content;
    $[9] = props;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  return t2;
};var _excluded$e = ["children", "value", "type", "className", "dateClassName", "dateStyle", "dateOpacity", "dateSeparator", "timeClassName", "timeStyle", "timeOpacity", "twoLine"];
var PDateText = function PDateText(t0) {
  var _initTimeStyle$opacit;
  var $ = compilerRuntime.c(38);
  var children;
  var className;
  var dateClassName;
  var dateOpacity;
  var initDateStyle;
  var initTimeStyle;
  var initValue;
  var props;
  var t1;
  var timeClassName;
  var timeOpacity;
  var twoLine;
  var type;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    initValue = _t.value;
    type = _t.type;
    className = _t.className;
    dateClassName = _t.dateClassName;
    initDateStyle = _t.dateStyle;
    dateOpacity = _t.dateOpacity;
    t1 = _t.dateSeparator;
    timeClassName = _t.timeClassName;
    initTimeStyle = _t.timeStyle;
    timeOpacity = _t.timeOpacity;
    twoLine = _t.twoLine;
    props = _objectWithoutProperties(_t, _excluded$e);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = dateClassName;
    $[4] = dateOpacity;
    $[5] = initDateStyle;
    $[6] = initTimeStyle;
    $[7] = initValue;
    $[8] = props;
    $[9] = t1;
    $[10] = timeClassName;
    $[11] = timeOpacity;
    $[12] = twoLine;
    $[13] = type;
  } else {
    children = $[1];
    className = $[2];
    dateClassName = $[3];
    dateOpacity = $[4];
    initDateStyle = $[5];
    initTimeStyle = $[6];
    initValue = $[7];
    props = $[8];
    t1 = $[9];
    timeClassName = $[10];
    timeOpacity = $[11];
    twoLine = $[12];
    type = $[13];
  }
  var dateSeparator = t1 === undefined ? "-" : t1;
  var value = children !== null && children !== void 0 ? children : initValue;
  var dateFormat = "YYYY".concat(dateSeparator, "MM").concat(dateSeparator, "DD");
  var format = type === "date" ? dateFormat : type === "hour" ? "".concat(dateFormat, " HH\uC2DC") : type === "minute" ? "".concat(dateFormat, " HH\uC2DC mm\uBD84") : "".concat(dateFormat, " HH:mm:ss");
  var values = undefined;
  if (value) {
    if ($[14] !== dateFormat.length || $[15] !== format || $[16] !== value) {
      var dValue = dayjs(value).format(format);
      if (dValue.length > dateFormat.length) {
        values = [dValue.substring(0, dateFormat.length), dValue.substring(dateFormat.length + 1)];
      } else {
        values = [dValue.substring(0, dateFormat.length)];
      }
      $[14] = dateFormat.length;
      $[15] = format;
      $[16] = value;
      $[17] = values;
    } else {
      values = $[17];
    }
  }
  var dateStyle;
  if ($[18] !== dateOpacity || $[19] !== initDateStyle) {
    dateStyle = _objectSpread2({}, initDateStyle);
    if (dateOpacity != null) {
      dateStyle.opacity = dateOpacity;
    }
    $[18] = dateOpacity;
    $[19] = initDateStyle;
    $[20] = dateStyle;
  } else {
    dateStyle = $[20];
  }
  var t2 = (initTimeStyle === null || initTimeStyle === void 0 ? void 0 : initTimeStyle.opacity) === undefined && timeOpacity === undefined ? 0.6 : (_initTimeStyle$opacit = initTimeStyle === null || initTimeStyle === void 0 ? void 0 : initTimeStyle.opacity) !== null && _initTimeStyle$opacit !== void 0 ? _initTimeStyle$opacit : timeOpacity;
  var timeStyle;
  if ($[21] !== initTimeStyle || $[22] !== t2 || $[23] !== twoLine) {
    timeStyle = _objectSpread2(_objectSpread2({}, initTimeStyle), {}, {
      opacity: t2
    });
    if (!twoLine) {
      timeStyle.marginLeft = "0.3em";
    }
    $[21] = initTimeStyle;
    $[22] = t2;
    $[23] = twoLine;
    $[24] = timeStyle;
  } else {
    timeStyle = $[24];
  }
  var t3;
  if ($[25] !== dateStyle || $[26] !== timeStyle || $[27] !== values) {
    t3 = {
      values: values,
      dateStyle: dateStyle,
      timeStyle: timeStyle
    };
    $[25] = dateStyle;
    $[26] = timeStyle;
    $[27] = values;
    $[28] = t3;
  } else {
    t3 = $[28];
  }
  var _t2 = t3,
    values_0 = _t2.values,
    dateStyle_0 = _t2.dateStyle,
    timeStyle_0 = _t2.timeStyle;
  var t4;
  if ($[29] !== className || $[30] !== dateClassName || $[31] !== dateStyle_0 || $[32] !== props || $[33] !== timeClassName || $[34] !== timeStyle_0 || $[35] !== twoLine || $[36] !== values_0) {
    t4 = values_0 ? /*#__PURE__*/React.createElement(PText, _extends({
      className: classNames("PDateText", className)
    }, props), /*#__PURE__*/React.createElement("span", {
      className: classNames("PDateText-Date", dateClassName),
      style: dateStyle_0
    }, values_0[0]), twoLine && values_0.length > 1 && /*#__PURE__*/React.createElement("br", null), values_0.length > 1 ? /*#__PURE__*/React.createElement("span", {
      className: classNames("PDateText-Time", timeClassName),
      style: timeStyle_0
    }, values_0[1]) : null) : null;
    $[29] = className;
    $[30] = dateClassName;
    $[31] = dateStyle_0;
    $[32] = props;
    $[33] = timeClassName;
    $[34] = timeStyle_0;
    $[35] = twoLine;
    $[36] = values_0;
    $[37] = t4;
  } else {
    t4 = $[37];
  }
  return t4;
};var _excluded$d = ["ref", "children", "value", "className", "color"];
var PEmailText = function PEmailText(t0) {
  var $ = compilerRuntime.c(13);
  var children;
  var className;
  var initValue;
  var props;
  var ref;
  var t1;
  if ($[0] !== t0) {
    var _t = t0;
    ref = _t.ref;
    children = _t.children;
    initValue = _t.value;
    className = _t.className;
    t1 = _t.color;
    props = _objectWithoutProperties(_t, _excluded$d);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = initValue;
    $[4] = props;
    $[5] = ref;
    $[6] = t1;
  } else {
    children = $[1];
    className = $[2];
    initValue = $[3];
    props = $[4];
    ref = $[5];
    t1 = $[6];
  }
  var color = t1 === undefined ? "primary" : t1;
  var value = children !== null && children !== void 0 ? children : initValue;
  var t2;
  if ($[7] !== className || $[8] !== color || $[9] !== props || $[10] !== ref || $[11] !== value) {
    t2 = value ? /*#__PURE__*/React.createElement("a", {
      ref: ref,
      href: "mailto:".concat(value),
      className: classNames("PEmailText", className)
    }, /*#__PURE__*/React.createElement(PText, _extends({
      color: color
    }, props), value)) : null;
    $[7] = className;
    $[8] = color;
    $[9] = props;
    $[10] = ref;
    $[11] = value;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  return t2;
};var _excluded$c = ["children", "className", "color", "icon", "size", "iconMarginRight", "iconProps", "textProps", "helper"];
var PIconText = function PIconText(t0) {
  var _textProps$size, _textProps$color;
  var $ = compilerRuntime.c(34);
  var children;
  var className;
  var color;
  var helper;
  var icon;
  var iconMarginRight;
  var initIconProps;
  var props;
  var size;
  var textProps;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    className = _t.className;
    color = _t.color;
    icon = _t.icon;
    size = _t.size;
    iconMarginRight = _t.iconMarginRight;
    initIconProps = _t.iconProps;
    textProps = _t.textProps;
    helper = _t.helper;
    props = _objectWithoutProperties(_t, _excluded$c);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = color;
    $[4] = helper;
    $[5] = icon;
    $[6] = iconMarginRight;
    $[7] = initIconProps;
    $[8] = props;
    $[9] = size;
    $[10] = textProps;
  } else {
    children = $[1];
    className = $[2];
    color = $[3];
    helper = $[4];
    icon = $[5];
    iconMarginRight = $[6];
    initIconProps = $[7];
    props = $[8];
    size = $[9];
    textProps = $[10];
  }
  var t1;
  if ($[11] !== className) {
    t1 = classNames("PIconText", className);
    $[11] = className;
    $[12] = t1;
  } else {
    t1 = $[12];
  }
  var t2 = size === "inherit" ? "inherit" : size === "small" ? "0.75rem" : size === "large" ? "1.2rem" : size;
  var t3;
  if ($[13] !== color || $[14] !== icon || $[15] !== iconMarginRight || $[16] !== initIconProps || $[17] !== size) {
    t3 = icon && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PIcon, _extends({}, initIconProps, {
      color: color,
      size: size,
      style: _objectSpread2({
        marginRight: iconMarginRight
      }, initIconProps === null || initIconProps === void 0 ? void 0 : initIconProps.style),
      className: classNames("PIconText-Icon", initIconProps === null || initIconProps === void 0 ? void 0 : initIconProps.className)
    }), icon), iconMarginRight === undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "0.4rem"
      }
    }, "\xA0"));
    $[13] = color;
    $[14] = icon;
    $[15] = iconMarginRight;
    $[16] = initIconProps;
    $[17] = size;
    $[18] = t3;
  } else {
    t3 = $[18];
  }
  var t4 = textProps === null || textProps === void 0 ? void 0 : textProps.className;
  var t5;
  if ($[19] !== t4) {
    t5 = classNames("PIconText-Text", t4);
    $[19] = t4;
    $[20] = t5;
  } else {
    t5 = $[20];
  }
  var t6 = (_textProps$size = textProps === null || textProps === void 0 ? void 0 : textProps.size) !== null && _textProps$size !== void 0 ? _textProps$size : size;
  var t7 = (_textProps$color = textProps === null || textProps === void 0 ? void 0 : textProps.color) !== null && _textProps$color !== void 0 ? _textProps$color : color;
  var t8;
  if ($[21] !== children || $[22] !== helper || $[23] !== t5 || $[24] !== t6 || $[25] !== t7 || $[26] !== textProps) {
    t8 = /*#__PURE__*/React.createElement(PText, _extends({}, textProps, {
      className: t5,
      size: t6,
      color: t7,
      helper: helper
    }), children);
    $[21] = children;
    $[22] = helper;
    $[23] = t5;
    $[24] = t6;
    $[25] = t7;
    $[26] = textProps;
    $[27] = t8;
  } else {
    t8 = $[27];
  }
  var t9;
  if ($[28] !== props || $[29] !== t1 || $[30] !== t2 || $[31] !== t3 || $[32] !== t8) {
    t9 = /*#__PURE__*/React.createElement(PFlexRowBox, _extends({
      inline: true,
      center: true,
      span: true,
      className: t1,
      fontSize: t2
    }, props), t3, t8);
    $[28] = props;
    $[29] = t1;
    $[30] = t2;
    $[31] = t3;
    $[32] = t8;
    $[33] = t9;
  } else {
    t9 = $[33];
  }
  return t9;
};var _templateObject$1, _templateObject2;
var _excluded$b = ["className", "children", "value", "decimalOpacity", "prefix", "prefixOpacity", "suffix", "suffixOpacity"];
var PNumberText = function PNumberText(t0) {
  var $ = compilerRuntime.c(25);
  var children;
  var className;
  var decimalOpacity;
  var initValue;
  var prefix;
  var prefixOpacity;
  var props;
  var suffix;
  var suffixOpacity;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    children = _t.children;
    initValue = _t.value;
    decimalOpacity = _t.decimalOpacity;
    prefix = _t.prefix;
    prefixOpacity = _t.prefixOpacity;
    suffix = _t.suffix;
    suffixOpacity = _t.suffixOpacity;
    props = _objectWithoutProperties(_t, _excluded$b);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = decimalOpacity;
    $[4] = initValue;
    $[5] = prefix;
    $[6] = prefixOpacity;
    $[7] = props;
    $[8] = suffix;
    $[9] = suffixOpacity;
  } else {
    children = $[1];
    className = $[2];
    decimalOpacity = $[3];
    initValue = $[4];
    prefix = $[5];
    prefixOpacity = $[6];
    props = $[7];
    suffix = $[8];
    suffixOpacity = $[9];
  }
  var value = children !== null && children !== void 0 ? children : initValue;
  var t1;
  if ($[10] !== value) {
    t1 = value != null ? formatting.formatNumber(value).split(".") : null;
    $[10] = value;
    $[11] = t1;
  } else {
    t1 = $[11];
  }
  var formattedValue = t1;
  var integerValue = formattedValue ? formattedValue[0] : undefined;
  var decimalValue = formattedValue && formattedValue.length > 1 ? formattedValue[1] : undefined;
  var t2;
  if ($[12] !== decimalValue || $[13] !== integerValue) {
    t2 = {
      integerValue: integerValue,
      decimalValue: decimalValue
    };
    $[12] = decimalValue;
    $[13] = integerValue;
    $[14] = t2;
  } else {
    t2 = $[14];
  }
  var _t2 = t2,
    integerValue_0 = _t2.integerValue,
    decimalValue_0 = _t2.decimalValue;
  var t3;
  if ($[15] !== className || $[16] !== decimalOpacity || $[17] !== decimalValue_0 || $[18] !== integerValue_0 || $[19] !== prefix || $[20] !== prefixOpacity || $[21] !== props || $[22] !== suffix || $[23] !== suffixOpacity) {
    t3 = integerValue_0 != undefined ? /*#__PURE__*/React.createElement(PText, _extends({
      className: classNames("PNumberText", className)
    }, props), prefix != null && /*#__PURE__*/React.createElement(StyledPrefix, {
      className: "PNumberText-Prefix",
      style: {
        opacity: prefixOpacity === undefined ? 0.6 : prefixOpacity
      }
    }, prefix), /*#__PURE__*/React.createElement("span", {
      className: "PNumberText-Integer"
    }, integerValue_0 === "" ? "0" : integerValue_0), decimalValue_0 != null && /*#__PURE__*/React.createElement("span", {
      className: "PNumberText-Decimal",
      style: {
        opacity: decimalOpacity === undefined ? 1 : decimalOpacity
      }
    }, ".", decimalValue_0), suffix != null && /*#__PURE__*/React.createElement(StyledSuffix, {
      className: "PNumberText-Suffix",
      style: {
        opacity: suffixOpacity === undefined ? 0.6 : suffixOpacity
      }
    }, suffix)) : null;
    $[15] = className;
    $[16] = decimalOpacity;
    $[17] = decimalValue_0;
    $[18] = integerValue_0;
    $[19] = prefix;
    $[20] = prefixOpacity;
    $[21] = props;
    $[22] = suffix;
    $[23] = suffixOpacity;
    $[24] = t3;
  } else {
    t3 = $[24];
  }
  return t3;
};

/********************************************************************************************************************
 * Styled
 * ******************************************************************************************************************/

var StyledPrefix = material.styled('span')(_templateObject$1 || (_templateObject$1 = _taggedTemplateLiteral(["\n  margin-right: 2px;\n"])));
var StyledSuffix = material.styled('span')(_templateObject2 || (_templateObject2 = _taggedTemplateLiteral(["\n  margin-left: 2px;\n"])));var _excluded$a = ["children", "value", "className"];
var PPersonalNoText = function PPersonalNoText(t0) {
  var _ref;
  var $ = compilerRuntime.c(11);
  var children;
  var className;
  var props;
  var value;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    value = _t.value;
    className = _t.className;
    props = _objectWithoutProperties(_t, _excluded$a);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = props;
    $[4] = value;
  } else {
    children = $[1];
    className = $[2];
    props = $[3];
    value = $[4];
  }
  var finalValue = (_ref = children !== null && children !== void 0 ? children : value) !== null && _ref !== void 0 ? _ref : "";
  var t1;
  if ($[5] !== finalValue) {
    t1 = formatting.formatPersonalNo(finalValue).substring(0, 14);
    $[5] = finalValue;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  var content = t1;
  var t2;
  if ($[7] !== className || $[8] !== content || $[9] !== props) {
    t2 = content ? /*#__PURE__*/React.createElement(PText, _extends({
      className: classNames("PPersonalNoText", className)
    }, props), content) : null;
    $[7] = className;
    $[8] = content;
    $[9] = props;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  return t2;
};var _excluded$9 = ["children", "value", "className"];
var PTelText = function PTelText(t0) {
  var $ = compilerRuntime.c(11);
  var children;
  var className;
  var props;
  var value;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    value = _t.value;
    className = _t.className;
    props = _objectWithoutProperties(_t, _excluded$9);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = props;
    $[4] = value;
  } else {
    children = $[1];
    className = $[2];
    props = $[3];
    value = $[4];
  }
  var finalValue = children != null ? children : value;
  var t1;
  if ($[5] !== finalValue) {
    t1 = formatting.formatTelNo(finalValue);
    $[5] = finalValue;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  var content = t1;
  var t2;
  if ($[7] !== className || $[8] !== content || $[9] !== props) {
    t2 = content ? /*#__PURE__*/React.createElement(PText, _extends({
      className: classNames("PTelText", className)
    }, props), content) : null;
    $[7] = className;
    $[8] = content;
    $[9] = props;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  return t2;
};var _excluded$8 = ["className"];
var PWonText = function PWonText(t0) {
  var $ = compilerRuntime.c(8);
  var className;
  var props;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    props = _objectWithoutProperties(_t, _excluded$8);
    $[0] = t0;
    $[1] = className;
    $[2] = props;
  } else {
    className = $[1];
    props = $[2];
  }
  var t1;
  if ($[3] !== className) {
    t1 = classNames("PWonText", className);
    $[3] = className;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  var t2;
  if ($[5] !== props || $[6] !== t1) {
    t2 = /*#__PURE__*/React.createElement(PNumberText, _extends({
      className: t1,
      suffix: "\uC6D0"
    }, props));
    $[5] = props;
    $[6] = t1;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  return t2;
};const colors$1 = {
	aliceblue: [240, 248, 255],
	antiquewhite: [250, 235, 215],
	aqua: [0, 255, 255],
	aquamarine: [127, 255, 212],
	azure: [240, 255, 255],
	beige: [245, 245, 220],
	bisque: [255, 228, 196],
	black: [0, 0, 0],
	blanchedalmond: [255, 235, 205],
	blue: [0, 0, 255],
	blueviolet: [138, 43, 226],
	brown: [165, 42, 42],
	burlywood: [222, 184, 135],
	cadetblue: [95, 158, 160],
	chartreuse: [127, 255, 0],
	chocolate: [210, 105, 30],
	coral: [255, 127, 80],
	cornflowerblue: [100, 149, 237],
	cornsilk: [255, 248, 220],
	crimson: [220, 20, 60],
	cyan: [0, 255, 255],
	darkblue: [0, 0, 139],
	darkcyan: [0, 139, 139],
	darkgoldenrod: [184, 134, 11],
	darkgray: [169, 169, 169],
	darkgreen: [0, 100, 0],
	darkgrey: [169, 169, 169],
	darkkhaki: [189, 183, 107],
	darkmagenta: [139, 0, 139],
	darkolivegreen: [85, 107, 47],
	darkorange: [255, 140, 0],
	darkorchid: [153, 50, 204],
	darkred: [139, 0, 0],
	darksalmon: [233, 150, 122],
	darkseagreen: [143, 188, 143],
	darkslateblue: [72, 61, 139],
	darkslategray: [47, 79, 79],
	darkslategrey: [47, 79, 79],
	darkturquoise: [0, 206, 209],
	darkviolet: [148, 0, 211],
	deeppink: [255, 20, 147],
	deepskyblue: [0, 191, 255],
	dimgray: [105, 105, 105],
	dimgrey: [105, 105, 105],
	dodgerblue: [30, 144, 255],
	firebrick: [178, 34, 34],
	floralwhite: [255, 250, 240],
	forestgreen: [34, 139, 34],
	fuchsia: [255, 0, 255],
	gainsboro: [220, 220, 220],
	ghostwhite: [248, 248, 255],
	gold: [255, 215, 0],
	goldenrod: [218, 165, 32],
	gray: [128, 128, 128],
	green: [0, 128, 0],
	greenyellow: [173, 255, 47],
	grey: [128, 128, 128],
	honeydew: [240, 255, 240],
	hotpink: [255, 105, 180],
	indianred: [205, 92, 92],
	indigo: [75, 0, 130],
	ivory: [255, 255, 240],
	khaki: [240, 230, 140],
	lavender: [230, 230, 250],
	lavenderblush: [255, 240, 245],
	lawngreen: [124, 252, 0],
	lemonchiffon: [255, 250, 205],
	lightblue: [173, 216, 230],
	lightcoral: [240, 128, 128],
	lightcyan: [224, 255, 255],
	lightgoldenrodyellow: [250, 250, 210],
	lightgray: [211, 211, 211],
	lightgreen: [144, 238, 144],
	lightgrey: [211, 211, 211],
	lightpink: [255, 182, 193],
	lightsalmon: [255, 160, 122],
	lightseagreen: [32, 178, 170],
	lightskyblue: [135, 206, 250],
	lightslategray: [119, 136, 153],
	lightslategrey: [119, 136, 153],
	lightsteelblue: [176, 196, 222],
	lightyellow: [255, 255, 224],
	lime: [0, 255, 0],
	limegreen: [50, 205, 50],
	linen: [250, 240, 230],
	magenta: [255, 0, 255],
	maroon: [128, 0, 0],
	mediumaquamarine: [102, 205, 170],
	mediumblue: [0, 0, 205],
	mediumorchid: [186, 85, 211],
	mediumpurple: [147, 112, 219],
	mediumseagreen: [60, 179, 113],
	mediumslateblue: [123, 104, 238],
	mediumspringgreen: [0, 250, 154],
	mediumturquoise: [72, 209, 204],
	mediumvioletred: [199, 21, 133],
	midnightblue: [25, 25, 112],
	mintcream: [245, 255, 250],
	mistyrose: [255, 228, 225],
	moccasin: [255, 228, 181],
	navajowhite: [255, 222, 173],
	navy: [0, 0, 128],
	oldlace: [253, 245, 230],
	olive: [128, 128, 0],
	olivedrab: [107, 142, 35],
	orange: [255, 165, 0],
	orangered: [255, 69, 0],
	orchid: [218, 112, 214],
	palegoldenrod: [238, 232, 170],
	palegreen: [152, 251, 152],
	paleturquoise: [175, 238, 238],
	palevioletred: [219, 112, 147],
	papayawhip: [255, 239, 213],
	peachpuff: [255, 218, 185],
	peru: [205, 133, 63],
	pink: [255, 192, 203],
	plum: [221, 160, 221],
	powderblue: [176, 224, 230],
	purple: [128, 0, 128],
	rebeccapurple: [102, 51, 153],
	red: [255, 0, 0],
	rosybrown: [188, 143, 143],
	royalblue: [65, 105, 225],
	saddlebrown: [139, 69, 19],
	salmon: [250, 128, 114],
	sandybrown: [244, 164, 96],
	seagreen: [46, 139, 87],
	seashell: [255, 245, 238],
	sienna: [160, 82, 45],
	silver: [192, 192, 192],
	skyblue: [135, 206, 235],
	slateblue: [106, 90, 205],
	slategray: [112, 128, 144],
	slategrey: [112, 128, 144],
	snow: [255, 250, 250],
	springgreen: [0, 255, 127],
	steelblue: [70, 130, 180],
	tan: [210, 180, 140],
	teal: [0, 128, 128],
	thistle: [216, 191, 216],
	tomato: [255, 99, 71],
	turquoise: [64, 224, 208],
	violet: [238, 130, 238],
	wheat: [245, 222, 179],
	white: [255, 255, 255],
	whitesmoke: [245, 245, 245],
	yellow: [255, 255, 0],
	yellowgreen: [154, 205, 50],
};

for (const key in colors$1) Object.freeze(colors$1[key]);
var colorNames = Object.freeze(colors$1);const reverseNames = Object.create(null);

// Create a list of reverse color names
for (const name in colorNames) {
	if (Object.hasOwn(colorNames, name)) {
		reverseNames[colorNames[name]] = name;
	}
}

const cs = {
	to: {},
	get: {},
};

cs.get = function (string) {
	const prefix = string.slice(0, 3).toLowerCase();
	let value;
	let model;
	switch (prefix) {
		case 'hsl': {
			value = cs.get.hsl(string);
			model = 'hsl';
			break;
		}

		case 'hwb': {
			value = cs.get.hwb(string);
			model = 'hwb';
			break;
		}

		default: {
			value = cs.get.rgb(string);
			model = 'rgb';
			break;
		}
	}

	if (!value) {
		return null;
	}

	return {model, value};
};

cs.get.rgb = function (string) {
	if (!string) {
		return null;
	}

	const abbr = /^#([a-f\d]{3,4})$/i;
	const hex = /^#([a-f\d]{6})([a-f\d]{2})?$/i;
	const rgba = /^rgba?\(\s*([+-]?(?:\d*\.)?\d+(?:e\d+)?)(?=[\s,])\s*(?:,\s*)?([+-]?(?:\d*\.)?\d+(?:e\d+)?)(?=[\s,])\s*(?:,\s*)?([+-]?(?:\d*\.)?\d+(?:e\d+)?)\s*(?:[\s,|/]\s*([+-]?(?:\d*\.)?\d+(?:e\d+)?)(%?)\s*)?\)$/i;
	const per = /^rgba?\(\s*([+-]?[\d.]+)%\s*,?\s*([+-]?[\d.]+)%\s*,?\s*([+-]?[\d.]+)%\s*(?:[\s,|/]\s*([+-]?[\d.]+)(%?)\s*)?\)$/i;
	const keyword = /^(\w+)$/;

	let rgb = [0, 0, 0, 1];
	let match;
	let i;
	let hexAlpha;

	if (match = string.match(hex)) {
		hexAlpha = match[2];
		match = match[1];

		for (i = 0; i < 3; i++) {
			// https://jsperf.com/slice-vs-substr-vs-substring-methods-long-string/19
			const i2 = i * 2;
			rgb[i] = Number.parseInt(match.slice(i2, i2 + 2), 16);
		}

		if (hexAlpha) {
			rgb[3] = Number.parseInt(hexAlpha, 16) / 255;
		}
	} else if (match = string.match(abbr)) {
		match = match[1];
		hexAlpha = match[3];

		for (i = 0; i < 3; i++) {
			rgb[i] = Number.parseInt(match[i] + match[i], 16);
		}

		if (hexAlpha) {
			rgb[3] = Number.parseInt(hexAlpha + hexAlpha, 16) / 255;
		}
	} else if (match = string.match(rgba)) {
		for (i = 0; i < 3; i++) {
			rgb[i] = Number.parseFloat(match[i + 1]);
		}

		if (match[4]) {
			rgb[3] = match[5] ? Number.parseFloat(match[4]) * 0.01 : Number.parseFloat(match[4]);
		}
	} else if (match = string.match(per)) {
		for (i = 0; i < 3; i++) {
			rgb[i] = Math.round(Number.parseFloat(match[i + 1]) * 2.55);
		}

		if (match[4]) {
			rgb[3] = match[5] ? Number.parseFloat(match[4]) * 0.01 : Number.parseFloat(match[4]);
		}
	} else if (match = string.toLowerCase().match(keyword)) {
		if (match[1] === 'transparent') {
			return [0, 0, 0, 0];
		}

		if (!Object.hasOwn(colorNames, match[1])) {
			return null;
		}

		// eslint-disable-next-line unicorn/prefer-spread
		rgb = colorNames[match[1]].slice();
		rgb[3] = 1;

		return rgb;
	} else {
		return null;
	}

	for (i = 0; i < 3; i++) {
		rgb[i] = clamp(rgb[i], 0, 255);
	}

	rgb[3] = clamp(rgb[3], 0, 1);

	return rgb;
};

cs.get.hsl = function (string) {
	if (!string) {
		return null;
	}

	const hsl = /^hsla?\(\s*([+-]?(?:\d{0,3}\.)?\d+)(?:deg)?\s*,?\s*([+-]?[\d.]+)%\s*,?\s*([+-]?[\d.]+)%\s*(?:[,|/]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:e[+-]?\d+)?)\s*)?\)$/i;
	const match = string.match(hsl);

	if (match) {
		const alpha = Number.parseFloat(match[4]);
		const h = ((Number.parseFloat(match[1]) % 360) + 360) % 360;
		const s = clamp(Number.parseFloat(match[2]), 0, 100);
		const l = clamp(Number.parseFloat(match[3]), 0, 100);
		const a = clamp(Number.isNaN(alpha) ? 1 : alpha, 0, 1);

		return [h, s, l, a];
	}

	return null;
};

cs.get.hwb = function (string) {
	if (!string) {
		return null;
	}

	const hwb = /^hwb\(\s*([+-]?\d{0,3}(?:\.\d+)?)(?:deg)?\s*[\s,]\s*([+-]?[\d.]+)%\s*[\s,]\s*([+-]?[\d.]+)%\s*(?:[\s,]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:e[+-]?\d+)?)\s*)?\)$/i;
	const match = string.match(hwb);

	if (match) {
		const alpha = Number.parseFloat(match[4]);
		const h = ((Number.parseFloat(match[1]) % 360) + 360) % 360;
		const w = clamp(Number.parseFloat(match[2]), 0, 100);
		const b = clamp(Number.parseFloat(match[3]), 0, 100);
		const a = clamp(Number.isNaN(alpha) ? 1 : alpha, 0, 1);
		return [h, w, b, a];
	}

	return null;
};

cs.to.hex = function (...rgba) {
	return (
		'#' +
		hexDouble(rgba[0]) +
		hexDouble(rgba[1]) +
		hexDouble(rgba[2]) +
		(rgba[3] < 1
			? (hexDouble(Math.round(rgba[3] * 255)))
			: '')
	);
};

cs.to.rgb = function (...rgba) {
	return rgba.length < 4 || rgba[3] === 1
		? 'rgb(' + Math.round(rgba[0]) + ', ' + Math.round(rgba[1]) + ', ' + Math.round(rgba[2]) + ')'
		: 'rgba(' + Math.round(rgba[0]) + ', ' + Math.round(rgba[1]) + ', ' + Math.round(rgba[2]) + ', ' + rgba[3] + ')';
};

cs.to.rgb.percent = function (...rgba) {
	const r = Math.round(rgba[0] / 255 * 100);
	const g = Math.round(rgba[1] / 255 * 100);
	const b = Math.round(rgba[2] / 255 * 100);

	return rgba.length < 4 || rgba[3] === 1
		? 'rgb(' + r + '%, ' + g + '%, ' + b + '%)'
		: 'rgba(' + r + '%, ' + g + '%, ' + b + '%, ' + rgba[3] + ')';
};

cs.to.hsl = function (...hsla) {
	return hsla.length < 4 || hsla[3] === 1
		? 'hsl(' + hsla[0] + ', ' + hsla[1] + '%, ' + hsla[2] + '%)'
		: 'hsla(' + hsla[0] + ', ' + hsla[1] + '%, ' + hsla[2] + '%, ' + hsla[3] + ')';
};

// Hwb is a bit different than rgb(a) & hsl(a) since there is no alpha specific syntax
// (hwb have alpha optional & 1 is default value)
cs.to.hwb = function (...hwba) {
	let a = '';
	if (hwba.length >= 4 && hwba[3] !== 1) {
		a = ', ' + hwba[3];
	}

	return 'hwb(' + hwba[0] + ', ' + hwba[1] + '%, ' + hwba[2] + '%' + a + ')';
};

cs.to.keyword = function (...rgb) {
	return reverseNames[rgb.slice(0, 3)];
};

// Helpers
function clamp(number_, min, max) {
	return Math.min(Math.max(min, number_), max);
}

function hexDouble(number_) {
	const string_ = Math.round(number_).toString(16).toUpperCase();
	return (string_.length < 2) ? '0' + string_ : string_;
}const colors = {
	aliceblue: [240, 248, 255],
	antiquewhite: [250, 235, 215],
	aqua: [0, 255, 255],
	aquamarine: [127, 255, 212],
	azure: [240, 255, 255],
	beige: [245, 245, 220],
	bisque: [255, 228, 196],
	black: [0, 0, 0],
	blanchedalmond: [255, 235, 205],
	blue: [0, 0, 255],
	blueviolet: [138, 43, 226],
	brown: [165, 42, 42],
	burlywood: [222, 184, 135],
	cadetblue: [95, 158, 160],
	chartreuse: [127, 255, 0],
	chocolate: [210, 105, 30],
	coral: [255, 127, 80],
	cornflowerblue: [100, 149, 237],
	cornsilk: [255, 248, 220],
	crimson: [220, 20, 60],
	cyan: [0, 255, 255],
	darkblue: [0, 0, 139],
	darkcyan: [0, 139, 139],
	darkgoldenrod: [184, 134, 11],
	darkgray: [169, 169, 169],
	darkgreen: [0, 100, 0],
	darkgrey: [169, 169, 169],
	darkkhaki: [189, 183, 107],
	darkmagenta: [139, 0, 139],
	darkolivegreen: [85, 107, 47],
	darkorange: [255, 140, 0],
	darkorchid: [153, 50, 204],
	darkred: [139, 0, 0],
	darksalmon: [233, 150, 122],
	darkseagreen: [143, 188, 143],
	darkslateblue: [72, 61, 139],
	darkslategray: [47, 79, 79],
	darkslategrey: [47, 79, 79],
	darkturquoise: [0, 206, 209],
	darkviolet: [148, 0, 211],
	deeppink: [255, 20, 147],
	deepskyblue: [0, 191, 255],
	dimgray: [105, 105, 105],
	dimgrey: [105, 105, 105],
	dodgerblue: [30, 144, 255],
	firebrick: [178, 34, 34],
	floralwhite: [255, 250, 240],
	forestgreen: [34, 139, 34],
	fuchsia: [255, 0, 255],
	gainsboro: [220, 220, 220],
	ghostwhite: [248, 248, 255],
	gold: [255, 215, 0],
	goldenrod: [218, 165, 32],
	gray: [128, 128, 128],
	green: [0, 128, 0],
	greenyellow: [173, 255, 47],
	grey: [128, 128, 128],
	honeydew: [240, 255, 240],
	hotpink: [255, 105, 180],
	indianred: [205, 92, 92],
	indigo: [75, 0, 130],
	ivory: [255, 255, 240],
	khaki: [240, 230, 140],
	lavender: [230, 230, 250],
	lavenderblush: [255, 240, 245],
	lawngreen: [124, 252, 0],
	lemonchiffon: [255, 250, 205],
	lightblue: [173, 216, 230],
	lightcoral: [240, 128, 128],
	lightcyan: [224, 255, 255],
	lightgoldenrodyellow: [250, 250, 210],
	lightgray: [211, 211, 211],
	lightgreen: [144, 238, 144],
	lightgrey: [211, 211, 211],
	lightpink: [255, 182, 193],
	lightsalmon: [255, 160, 122],
	lightseagreen: [32, 178, 170],
	lightskyblue: [135, 206, 250],
	lightslategray: [119, 136, 153],
	lightslategrey: [119, 136, 153],
	lightsteelblue: [176, 196, 222],
	lightyellow: [255, 255, 224],
	lime: [0, 255, 0],
	limegreen: [50, 205, 50],
	linen: [250, 240, 230],
	magenta: [255, 0, 255],
	maroon: [128, 0, 0],
	mediumaquamarine: [102, 205, 170],
	mediumblue: [0, 0, 205],
	mediumorchid: [186, 85, 211],
	mediumpurple: [147, 112, 219],
	mediumseagreen: [60, 179, 113],
	mediumslateblue: [123, 104, 238],
	mediumspringgreen: [0, 250, 154],
	mediumturquoise: [72, 209, 204],
	mediumvioletred: [199, 21, 133],
	midnightblue: [25, 25, 112],
	mintcream: [245, 255, 250],
	mistyrose: [255, 228, 225],
	moccasin: [255, 228, 181],
	navajowhite: [255, 222, 173],
	navy: [0, 0, 128],
	oldlace: [253, 245, 230],
	olive: [128, 128, 0],
	olivedrab: [107, 142, 35],
	orange: [255, 165, 0],
	orangered: [255, 69, 0],
	orchid: [218, 112, 214],
	palegoldenrod: [238, 232, 170],
	palegreen: [152, 251, 152],
	paleturquoise: [175, 238, 238],
	palevioletred: [219, 112, 147],
	papayawhip: [255, 239, 213],
	peachpuff: [255, 218, 185],
	peru: [205, 133, 63],
	pink: [255, 192, 203],
	plum: [221, 160, 221],
	powderblue: [176, 224, 230],
	purple: [128, 0, 128],
	rebeccapurple: [102, 51, 153],
	red: [255, 0, 0],
	rosybrown: [188, 143, 143],
	royalblue: [65, 105, 225],
	saddlebrown: [139, 69, 19],
	salmon: [250, 128, 114],
	sandybrown: [244, 164, 96],
	seagreen: [46, 139, 87],
	seashell: [255, 245, 238],
	sienna: [160, 82, 45],
	silver: [192, 192, 192],
	skyblue: [135, 206, 235],
	slateblue: [106, 90, 205],
	slategray: [112, 128, 144],
	slategrey: [112, 128, 144],
	snow: [255, 250, 250],
	springgreen: [0, 255, 127],
	steelblue: [70, 130, 180],
	tan: [210, 180, 140],
	teal: [0, 128, 128],
	thistle: [216, 191, 216],
	tomato: [255, 99, 71],
	turquoise: [64, 224, 208],
	violet: [238, 130, 238],
	wheat: [245, 222, 179],
	white: [255, 255, 255],
	whitesmoke: [245, 245, 245],
	yellow: [255, 255, 0],
	yellowgreen: [154, 205, 50],
};

for (const key in colors) Object.freeze(colors[key]);
var cssKeywords = Object.freeze(colors);/* MIT license */
/* eslint-disable no-mixed-operators */

// NOTE: conversions should only return primitive values (i.e. arrays, or
//       values that give correct `typeof` results).
//       do not use box values types (i.e. Number(), String(), etc.)

const reverseKeywords = {};
for (const key of Object.keys(cssKeywords)) {
	reverseKeywords[cssKeywords[key]] = key;
}

const convert$1 = {
	rgb: {channels: 3, labels: 'rgb'},
	hsl: {channels: 3, labels: 'hsl'},
	hsv: {channels: 3, labels: 'hsv'},
	hwb: {channels: 3, labels: 'hwb'},
	cmyk: {channels: 4, labels: 'cmyk'},
	xyz: {channels: 3, labels: 'xyz'},
	lab: {channels: 3, labels: 'lab'},
	oklab: {channels: 3, labels: ['okl', 'oka', 'okb']},
	lch: {channels: 3, labels: 'lch'},
	oklch: {channels: 3, labels: ['okl', 'okc', 'okh']},
	hex: {channels: 1, labels: ['hex']},
	keyword: {channels: 1, labels: ['keyword']},
	ansi16: {channels: 1, labels: ['ansi16']},
	ansi256: {channels: 1, labels: ['ansi256']},
	hcg: {channels: 3, labels: ['h', 'c', 'g']},
	apple: {channels: 3, labels: ['r16', 'g16', 'b16']},
	gray: {channels: 1, labels: ['gray']},
};

// LAB f(t) constant
const LAB_FT = (6 / 29) ** 3;

// SRGB non-linear transform functions
function srgbNonlinearTransform(c) {
	const cc = c > 0.003_130_8
		? ((1.055 * (c ** (1 / 2.4))) - 0.055)
		: c * 12.92;
	return Math.min(Math.max(0, cc), 1);
}

function srgbNonlinearTransformInv(c) {
	return c > 0.040_45 ? (((c + 0.055) / 1.055) ** 2.4) : (c / 12.92);
}

// Hide .channels and .labels properties
for (const model of Object.keys(convert$1)) {
	if (!('channels' in convert$1[model])) {
		throw new Error('missing channels property: ' + model);
	}

	if (!('labels' in convert$1[model])) {
		throw new Error('missing channel labels property: ' + model);
	}

	if (convert$1[model].labels.length !== convert$1[model].channels) {
		throw new Error('channel and label counts mismatch: ' + model);
	}

	const {channels, labels} = convert$1[model];
	delete convert$1[model].channels;
	delete convert$1[model].labels;
	Object.defineProperty(convert$1[model], 'channels', {value: channels});
	Object.defineProperty(convert$1[model], 'labels', {value: labels});
}

convert$1.rgb.hsl = function (rgb) {
	const r = rgb[0] / 255;
	const g = rgb[1] / 255;
	const b = rgb[2] / 255;
	const min = Math.min(r, g, b);
	const max = Math.max(r, g, b);
	const delta = max - min;
	let h;
	let s;

	switch (max) {
		case min: {
			h = 0;

			break;
		}

		case r: {
			h = (g - b) / delta;

			break;
		}

		case g: {
			h = 2 + (b - r) / delta;

			break;
		}

		case b: {
			h = 4 + (r - g) / delta;

			break;
		}
	// No default
	}

	h = Math.min(h * 60, 360);

	if (h < 0) {
		h += 360;
	}

	const l = (min + max) / 2;

	if (max === min) {
		s = 0;
	} else if (l <= 0.5) {
		s = delta / (max + min);
	} else {
		s = delta / (2 - max - min);
	}

	return [h, s * 100, l * 100];
};

convert$1.rgb.hsv = function (rgb) {
	let rdif;
	let gdif;
	let bdif;
	let h;
	let s;

	const r = rgb[0] / 255;
	const g = rgb[1] / 255;
	const b = rgb[2] / 255;
	const v = Math.max(r, g, b);
	const diff = v - Math.min(r, g, b);
	const diffc = function (c) {
		return (v - c) / 6 / diff + 1 / 2;
	};

	if (diff === 0) {
		h = 0;
		s = 0;
	} else {
		s = diff / v;
		rdif = diffc(r);
		gdif = diffc(g);
		bdif = diffc(b);

		switch (v) {
			case r: {
				h = bdif - gdif;

				break;
			}

			case g: {
				h = (1 / 3) + rdif - bdif;

				break;
			}

			case b: {
				h = (2 / 3) + gdif - rdif;

				break;
			}
		// No default
		}

		if (h < 0) {
			h += 1;
		} else if (h > 1) {
			h -= 1;
		}
	}

	return [
		h * 360,
		s * 100,
		v * 100,
	];
};

convert$1.rgb.hwb = function (rgb) {
	const r = rgb[0];
	const g = rgb[1];
	let b = rgb[2];
	const h = convert$1.rgb.hsl(rgb)[0];
	const w = 1 / 255 * Math.min(r, Math.min(g, b));

	b = 1 - 1 / 255 * Math.max(r, Math.max(g, b));

	return [h, w * 100, b * 100];
};

convert$1.rgb.oklab = function (rgb) {
	// Assume sRGB
	const r = srgbNonlinearTransformInv(rgb[0] / 255);
	const g = srgbNonlinearTransformInv(rgb[1] / 255);
	const b = srgbNonlinearTransformInv(rgb[2] / 255);

	const lp = Math.cbrt(0.412_221_470_8 * r + 0.536_332_536_3 * g + 0.051_445_992_9 * b);
	const mp = Math.cbrt(0.211_903_498_2 * r + 0.680_699_545_1 * g + 0.107_396_956_6 * b);
	const sp = Math.cbrt(0.088_302_461_9 * r + 0.281_718_837_6 * g + 0.629_978_700_5 * b);

	const l = 0.210_454_255_3 * lp + 0.793_617_785 * mp - 0.004_072_046_8 * sp;
	const aa = 1.977_998_495_1 * lp - 2.428_592_205 * mp + 0.450_593_709_9 * sp;
	const bb = 0.025_904_037_1 * lp + 0.782_771_766_2 * mp - 0.808_675_766 * sp;

	return [l * 100, aa * 100, bb * 100];
};

convert$1.rgb.cmyk = function (rgb) {
	const r = rgb[0] / 255;
	const g = rgb[1] / 255;
	const b = rgb[2] / 255;

	const k = Math.min(1 - r, 1 - g, 1 - b);
	const c = (1 - r - k) / (1 - k) || 0;
	const m = (1 - g - k) / (1 - k) || 0;
	const y = (1 - b - k) / (1 - k) || 0;

	return [c * 100, m * 100, y * 100, k * 100];
};

function comparativeDistance(x, y) {
	/*
		See https://en.m.wikipedia.org/wiki/Euclidean_distance#Squared_Euclidean_distance
	*/
	return (
		((x[0] - y[0]) ** 2) +
		((x[1] - y[1]) ** 2) +
		((x[2] - y[2]) ** 2)
	);
}

convert$1.rgb.keyword = function (rgb) {
	const reversed = reverseKeywords[rgb];
	if (reversed) {
		return reversed;
	}

	let currentClosestDistance = Number.POSITIVE_INFINITY;
	let currentClosestKeyword;

	for (const keyword of Object.keys(cssKeywords)) {
		const value = cssKeywords[keyword];

		// Compute comparative distance
		const distance = comparativeDistance(rgb, value);

		// Check if its less, if so set as closest
		if (distance < currentClosestDistance) {
			currentClosestDistance = distance;
			currentClosestKeyword = keyword;
		}
	}

	return currentClosestKeyword;
};

convert$1.keyword.rgb = function (keyword) {
	return [...cssKeywords[keyword]];
};

convert$1.rgb.xyz = function (rgb) {
	// Assume sRGB
	const r = srgbNonlinearTransformInv(rgb[0] / 255);
	const g = srgbNonlinearTransformInv(rgb[1] / 255);
	const b = srgbNonlinearTransformInv(rgb[2] / 255);

	const x = (r * 0.412_456_4) + (g * 0.357_576_1) + (b * 0.180_437_5);
	const y = (r * 0.212_672_9) + (g * 0.715_152_2) + (b * 0.072_175);
	const z = (r * 0.019_333_9) + (g * 0.119_192) + (b * 0.950_304_1);

	return [x * 100, y * 100, z * 100];
};

convert$1.rgb.lab = function (rgb) {
	const xyz = convert$1.rgb.xyz(rgb);
	let x = xyz[0];
	let y = xyz[1];
	let z = xyz[2];

	x /= 95.047;
	y /= 100;
	z /= 108.883;

	x = x > LAB_FT ? (x ** (1 / 3)) : (7.787 * x) + (16 / 116);
	y = y > LAB_FT ? (y ** (1 / 3)) : (7.787 * y) + (16 / 116);
	z = z > LAB_FT ? (z ** (1 / 3)) : (7.787 * z) + (16 / 116);

	const l = (116 * y) - 16;
	const a = 500 * (x - y);
	const b = 200 * (y - z);

	return [l, a, b];
};

convert$1.hsl.rgb = function (hsl) {
	const h = hsl[0] / 360;
	const s = hsl[1] / 100;
	const l = hsl[2] / 100;
	let t3;
	let value;

	if (s === 0) {
		value = l * 255;
		return [value, value, value];
	}

	const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;

	const t1 = 2 * l - t2;

	const rgb = [0, 0, 0];
	for (let i = 0; i < 3; i++) {
		t3 = h + 1 / 3 * -(i - 1);
		if (t3 < 0) {
			t3++;
		}

		if (t3 > 1) {
			t3--;
		}

		if (6 * t3 < 1) {
			value = t1 + (t2 - t1) * 6 * t3;
		} else if (2 * t3 < 1) {
			value = t2;
		} else if (3 * t3 < 2) {
			value = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
		} else {
			value = t1;
		}

		rgb[i] = value * 255;
	}

	return rgb;
};

convert$1.hsl.hsv = function (hsl) {
	const h = hsl[0];
	let s = hsl[1] / 100;
	let l = hsl[2] / 100;
	let smin = s;
	const lmin = Math.max(l, 0.01);

	l *= 2;
	s *= (l <= 1) ? l : 2 - l;
	smin *= lmin <= 1 ? lmin : 2 - lmin;
	const v = (l + s) / 2;
	const sv = l === 0 ? (2 * smin) / (lmin + smin) : (2 * s) / (l + s);

	return [h, sv * 100, v * 100];
};

convert$1.hsv.rgb = function (hsv) {
	const h = hsv[0] / 60;
	const s = hsv[1] / 100;
	let v = hsv[2] / 100;
	const hi = Math.floor(h) % 6;

	const f = h - Math.floor(h);
	const p = 255 * v * (1 - s);
	const q = 255 * v * (1 - (s * f));
	const t = 255 * v * (1 - (s * (1 - f)));
	v *= 255;

	switch (hi) {
		case 0: {
			return [v, t, p];
		}

		case 1: {
			return [q, v, p];
		}

		case 2: {
			return [p, v, t];
		}

		case 3: {
			return [p, q, v];
		}

		case 4: {
			return [t, p, v];
		}

		case 5: {
			return [v, p, q];
		}
	}
};

convert$1.hsv.hsl = function (hsv) {
	const h = hsv[0];
	const s = hsv[1] / 100;
	const v = hsv[2] / 100;
	const vmin = Math.max(v, 0.01);
	let sl;
	let l;

	l = (2 - s) * v;
	const lmin = (2 - s) * vmin;
	sl = s * vmin;
	sl /= (lmin <= 1) ? lmin : 2 - lmin;
	sl = sl || 0;
	l /= 2;

	return [h, sl * 100, l * 100];
};

// http://dev.w3.org/csswg/css-color/#hwb-to-rgb
convert$1.hwb.rgb = function (hwb) {
	const h = hwb[0] / 360;
	let wh = hwb[1] / 100;
	let bl = hwb[2] / 100;
	const ratio = wh + bl;
	let f;

	// Wh + bl cant be > 1
	if (ratio > 1) {
		wh /= ratio;
		bl /= ratio;
	}

	const i = Math.floor(6 * h);
	const v = 1 - bl;
	f = 6 * h - i;

	// eslint-disable-next-line no-bitwise
	if ((i & 0x01) !== 0) {
		f = 1 - f;
	}

	const n = wh + f * (v - wh); // Linear interpolation

	let r;
	let g;
	let b;
	/* eslint-disable max-statements-per-line,no-multi-spaces, default-case-last */
	switch (i) {
		default:
		case 6:
		case 0: { r = v;  g = n;  b = wh; break;
		}

		case 1: { r = n;  g = v;  b = wh; break;
		}

		case 2: { r = wh; g = v;  b = n; break;
		}

		case 3: { r = wh; g = n;  b = v; break;
		}

		case 4: { r = n;  g = wh; b = v; break;
		}

		case 5: { r = v;  g = wh; b = n; break;
		}
	}
	/* eslint-enable max-statements-per-line,no-multi-spaces, default-case-last */

	return [r * 255, g * 255, b * 255];
};

convert$1.cmyk.rgb = function (cmyk) {
	const c = cmyk[0] / 100;
	const m = cmyk[1] / 100;
	const y = cmyk[2] / 100;
	const k = cmyk[3] / 100;

	const r = 1 - Math.min(1, c * (1 - k) + k);
	const g = 1 - Math.min(1, m * (1 - k) + k);
	const b = 1 - Math.min(1, y * (1 - k) + k);

	return [r * 255, g * 255, b * 255];
};

convert$1.xyz.rgb = function (xyz) {
	const x = xyz[0] / 100;
	const y = xyz[1] / 100;
	const z = xyz[2] / 100;
	let r;
	let g;
	let b;

	r = (x * 3.240_454_2) + (y * -1.5371385) + (z * -0.4985314);
	g = (x * -0.969266) + (y * 1.876_010_8) + (z * 0.041_556);
	b = (x * 0.055_643_4) + (y * -0.2040259) + (z * 1.057_225_2);

	// Assume sRGB
	r = srgbNonlinearTransform(r);
	g = srgbNonlinearTransform(g);
	b = srgbNonlinearTransform(b);

	return [r * 255, g * 255, b * 255];
};

convert$1.xyz.lab = function (xyz) {
	let x = xyz[0];
	let y = xyz[1];
	let z = xyz[2];

	x /= 95.047;
	y /= 100;
	z /= 108.883;

	x = x > LAB_FT ? (x ** (1 / 3)) : (7.787 * x) + (16 / 116);
	y = y > LAB_FT ? (y ** (1 / 3)) : (7.787 * y) + (16 / 116);
	z = z > LAB_FT ? (z ** (1 / 3)) : (7.787 * z) + (16 / 116);

	const l = (116 * y) - 16;
	const a = 500 * (x - y);
	const b = 200 * (y - z);

	return [l, a, b];
};

convert$1.xyz.oklab = function (xyz) {
	const x = xyz[0] / 100;
	const y = xyz[1] / 100;
	const z = xyz[2] / 100;

	const lp = Math.cbrt(0.818_933_010_1 * x + 0.361_866_742_4 * y - 0.128_859_713_7 * z);
	const mp = Math.cbrt(0.032_984_543_6 * x + 0.929_311_871_5 * y + 0.036_145_638_7 * z);
	const sp = Math.cbrt(0.048_200_301_8 * x + 0.264_366_269_1 * y + 0.633_851_707 * z);

	const l = 0.210_454_255_3 * lp + 0.793_617_785 * mp - 0.004_072_046_8 * sp;
	const a = 1.977_998_495_1 * lp - 2.428_592_205 * mp + 0.450_593_709_9 * sp;
	const b = 0.025_904_037_1 * lp + 0.782_771_766_2 * mp - 0.808_675_766 * sp;

	return [l * 100, a * 100, b * 100];
};

convert$1.oklab.oklch = function (oklab) {
	return convert$1.lab.lch(oklab);
};

convert$1.oklab.xyz = function (oklab) {
	const ll = oklab[0] / 100;
	const a = oklab[1] / 100;
	const b = oklab[2] / 100;

	const l = (0.999_999_998 * ll + 0.396_337_792 * a + 0.215_803_758 * b) ** 3;
	const m = (1.000_000_008 * ll - 0.105_561_342 * a - 0.063_854_175 * b) ** 3;
	const s = (1.000_000_055 * ll - 0.089_484_182 * a - 1.291_485_538 * b) ** 3;

	const x = 1.227_013_851 * l - 0.557_799_98 * m + 0.281_256_149 * s;
	const y = -0.040580178 * l + 1.112_256_87 * m - 0.071_676_679 * s;
	const z = -0.076381285 * l - 0.421_481_978 * m + 1.586_163_22 * s;

	return [x * 100, y * 100, z * 100];
};

convert$1.oklab.rgb = function (oklab) {
	const ll = oklab[0] / 100;
	const aa = oklab[1] / 100;
	const bb = oklab[2] / 100;

	const l = (ll + 0.396_337_777_4 * aa + 0.215_803_757_3 * bb) ** 3;
	const m = (ll - 0.105_561_345_8 * aa - 0.063_854_172_8 * bb) ** 3;
	const s = (ll - 0.089_484_177_5 * aa - 1.291_485_548 * bb) ** 3;

	// Assume sRGB
	const r = srgbNonlinearTransform(4.076_741_662_1 * l - 3.307_711_591_3 * m + 0.230_969_929_2 * s);
	const g = srgbNonlinearTransform(-1.2684380046 * l + 2.609_757_401_1 * m - 0.341_319_396_5 * s);
	const b = srgbNonlinearTransform(-0.0041960863 * l - 0.703_418_614_7 * m + 1.707_614_701 * s);

	return [r * 255, g * 255, b * 255];
};

convert$1.oklch.oklab = function (oklch) {
	return convert$1.lch.lab(oklch);
};

convert$1.lab.xyz = function (lab) {
	const l = lab[0];
	const a = lab[1];
	const b = lab[2];
	let x;
	let y;
	let z;

	y = (l + 16) / 116;
	x = a / 500 + y;
	z = y - b / 200;

	const y2 = y ** 3;
	const x2 = x ** 3;
	const z2 = z ** 3;
	y = y2 > LAB_FT ? y2 : (y - 16 / 116) / 7.787;
	x = x2 > LAB_FT ? x2 : (x - 16 / 116) / 7.787;
	z = z2 > LAB_FT ? z2 : (z - 16 / 116) / 7.787;

	// Illuminant D65 XYZ Tristrimulus Values
	// https://en.wikipedia.org/wiki/CIE_1931_color_space
	x *= 95.047;
	y *= 100;
	z *= 108.883;

	return [x, y, z];
};

convert$1.lab.lch = function (lab) {
	const l = lab[0];
	const a = lab[1];
	const b = lab[2];
	let h;

	const hr = Math.atan2(b, a);
	h = hr * 360 / 2 / Math.PI;

	if (h < 0) {
		h += 360;
	}

	const c = Math.sqrt(a * a + b * b);

	return [l, c, h];
};

convert$1.lch.lab = function (lch) {
	const l = lch[0];
	const c = lch[1];
	const h = lch[2];

	const hr = h / 360 * 2 * Math.PI;
	const a = c * Math.cos(hr);
	const b = c * Math.sin(hr);

	return [l, a, b];
};

convert$1.rgb.ansi16 = function (args, saturation = null) {
	const [r, g, b] = args;
	let value = saturation === null ? convert$1.rgb.hsv(args)[2] : saturation; // Hsv -> ansi16 optimization

	value = Math.round(value / 50);

	if (value === 0) {
		return 30;
	}

	let ansi = 30
		/* eslint-disable no-bitwise */
		+ ((Math.round(b / 255) << 2)
		| (Math.round(g / 255) << 1)
		| Math.round(r / 255));
		/* eslint-enable no-bitwise */

	if (value === 2) {
		ansi += 60;
	}

	return ansi;
};

convert$1.hsv.ansi16 = function (args) {
	// Optimization here; we already know the value and don't need to get
	// it converted for us.
	return convert$1.rgb.ansi16(convert$1.hsv.rgb(args), args[2]);
};

convert$1.rgb.ansi256 = function (args) {
	const r = args[0];
	const g = args[1];
	const b = args[2];

	// We use the extended greyscale palette here, with the exception of
	// black and white. normal palette only has 4 greyscale shades.
	// eslint-disable-next-line no-bitwise
	if (r >> 4 === g >> 4 && g >> 4 === b >> 4) {
		if (r < 8) {
			return 16;
		}

		if (r > 248) {
			return 231;
		}

		return Math.round(((r - 8) / 247) * 24) + 232;
	}

	const ansi = 16
		+ (36 * Math.round(r / 255 * 5))
		+ (6 * Math.round(g / 255 * 5))
		+ Math.round(b / 255 * 5);

	return ansi;
};

convert$1.ansi16.rgb = function (args) {
	args = args[0];

	let color = args % 10;

	// Handle greyscale
	if (color === 0 || color === 7) {
		if (args > 50) {
			color += 3.5;
		}

		color = color / 10.5 * 255;

		return [color, color, color];
	}

	const mult = (Math.trunc(args > 50) + 1) * 0.5;
	/* eslint-disable no-bitwise */
	const r = ((color & 1) * mult) * 255;
	const g = (((color >> 1) & 1) * mult) * 255;
	const b = (((color >> 2) & 1) * mult) * 255;
	/* eslint-enable no-bitwise */

	return [r, g, b];
};

convert$1.ansi256.rgb = function (args) {
	args = args[0];

	// Handle greyscale
	if (args >= 232) {
		const c = (args - 232) * 10 + 8;
		return [c, c, c];
	}

	args -= 16;

	let rem;
	const r = Math.floor(args / 36) / 5 * 255;
	const g = Math.floor((rem = args % 36) / 6) / 5 * 255;
	const b = (rem % 6) / 5 * 255;

	return [r, g, b];
};

convert$1.rgb.hex = function (args) {
	/* eslint-disable no-bitwise */
	const integer = ((Math.round(args[0]) & 0xFF) << 16)
		+ ((Math.round(args[1]) & 0xFF) << 8)
		+ (Math.round(args[2]) & 0xFF);
	/* eslint-enable no-bitwise */

	const string = integer.toString(16).toUpperCase();
	return '000000'.slice(string.length) + string;
};

convert$1.hex.rgb = function (args) {
	const match = args.toString(16).match(/[a-f\d]{6}|[a-f\d]{3}/i);
	if (!match) {
		return [0, 0, 0];
	}

	let colorString = match[0];

	if (match[0].length === 3) {
		colorString = [...colorString].map(char => char + char).join('');
	}

	const integer = Number.parseInt(colorString, 16);
	/* eslint-disable no-bitwise */
	const r = (integer >> 16) & 0xFF;
	const g = (integer >> 8) & 0xFF;
	const b = integer & 0xFF;
	/* eslint-enable no-bitwise */

	return [r, g, b];
};

convert$1.rgb.hcg = function (rgb) {
	const r = rgb[0] / 255;
	const g = rgb[1] / 255;
	const b = rgb[2] / 255;
	const max = Math.max(Math.max(r, g), b);
	const min = Math.min(Math.min(r, g), b);
	const chroma = (max - min);
	let hue;

	const grayscale = chroma < 1 ? min / (1 - chroma) : 0;

	if (chroma <= 0) {
		hue = 0;
	} else if (max === r) {
		hue = ((g - b) / chroma) % 6;
	} else if (max === g) {
		hue = 2 + (b - r) / chroma;
	} else {
		hue = 4 + (r - g) / chroma;
	}

	hue /= 6;
	hue %= 1;

	return [hue * 360, chroma * 100, grayscale * 100];
};

convert$1.hsl.hcg = function (hsl) {
	const s = hsl[1] / 100;
	const l = hsl[2] / 100;

	const c = l < 0.5 ? (2 * s * l) : (2 * s * (1 - l));

	let f = 0;
	if (c < 1) {
		f = (l - 0.5 * c) / (1 - c);
	}

	return [hsl[0], c * 100, f * 100];
};

convert$1.hsv.hcg = function (hsv) {
	const s = hsv[1] / 100;
	const v = hsv[2] / 100;

	const c = s * v;
	let f = 0;

	if (c < 1) {
		f = (v - c) / (1 - c);
	}

	return [hsv[0], c * 100, f * 100];
};

convert$1.hcg.rgb = function (hcg) {
	const h = hcg[0] / 360;
	const c = hcg[1] / 100;
	const g = hcg[2] / 100;

	if (c === 0) {
		return [g * 255, g * 255, g * 255];
	}

	const pure = [0, 0, 0];
	const hi = (h % 1) * 6;
	const v = hi % 1;
	const w = 1 - v;
	let mg = 0;

	/* eslint-disable max-statements-per-line */
	switch (Math.floor(hi)) {
		case 0: {
			pure[0] = 1; pure[1] = v; pure[2] = 0; break;
		}

		case 1: {
			pure[0] = w; pure[1] = 1; pure[2] = 0; break;
		}

		case 2: {
			pure[0] = 0; pure[1] = 1; pure[2] = v; break;
		}

		case 3: {
			pure[0] = 0; pure[1] = w; pure[2] = 1; break;
		}

		case 4: {
			pure[0] = v; pure[1] = 0; pure[2] = 1; break;
		}

		default: {
			pure[0] = 1; pure[1] = 0; pure[2] = w;
		}
	}
	/* eslint-enable max-statements-per-line */

	mg = (1 - c) * g;

	return [
		(c * pure[0] + mg) * 255,
		(c * pure[1] + mg) * 255,
		(c * pure[2] + mg) * 255,
	];
};

convert$1.hcg.hsv = function (hcg) {
	const c = hcg[1] / 100;
	const g = hcg[2] / 100;

	const v = c + g * (1 - c);
	let f = 0;

	if (v > 0) {
		f = c / v;
	}

	return [hcg[0], f * 100, v * 100];
};

convert$1.hcg.hsl = function (hcg) {
	const c = hcg[1] / 100;
	const g = hcg[2] / 100;

	const l = g * (1 - c) + 0.5 * c;
	let s = 0;

	if (l > 0 && l < 0.5) {
		s = c / (2 * l);
	} else if (l >= 0.5 && l < 1) {
		s = c / (2 * (1 - l));
	}

	return [hcg[0], s * 100, l * 100];
};

convert$1.hcg.hwb = function (hcg) {
	const c = hcg[1] / 100;
	const g = hcg[2] / 100;
	const v = c + g * (1 - c);
	return [hcg[0], (v - c) * 100, (1 - v) * 100];
};

convert$1.hwb.hcg = function (hwb) {
	const w = hwb[1] / 100;
	const b = hwb[2] / 100;
	const v = 1 - b;
	const c = v - w;
	let g = 0;

	if (c < 1) {
		g = (v - c) / (1 - c);
	}

	return [hwb[0], c * 100, g * 100];
};

convert$1.apple.rgb = function (apple) {
	return [(apple[0] / 65_535) * 255, (apple[1] / 65_535) * 255, (apple[2] / 65_535) * 255];
};

convert$1.rgb.apple = function (rgb) {
	return [(rgb[0] / 255) * 65_535, (rgb[1] / 255) * 65_535, (rgb[2] / 255) * 65_535];
};

convert$1.gray.rgb = function (args) {
	return [args[0] / 100 * 255, args[0] / 100 * 255, args[0] / 100 * 255];
};

convert$1.gray.hsl = function (args) {
	return [0, 0, args[0]];
};

convert$1.gray.hsv = convert$1.gray.hsl;

convert$1.gray.hwb = function (gray) {
	return [0, 100, gray[0]];
};

convert$1.gray.cmyk = function (gray) {
	return [0, 0, 0, gray[0]];
};

convert$1.gray.lab = function (gray) {
	return [gray[0], 0, 0];
};

convert$1.gray.hex = function (gray) {
	/* eslint-disable no-bitwise */
	const value = Math.round(gray[0] / 100 * 255) & 0xFF;
	const integer = (value << 16) + (value << 8) + value;
	/* eslint-enable no-bitwise */

	const string = integer.toString(16).toUpperCase();
	return '000000'.slice(string.length) + string;
};

convert$1.rgb.gray = function (rgb) {
	const value = (rgb[0] + rgb[1] + rgb[2]) / 3;
	return [value / 255 * 100];
};/*
	This function routes a model to all other models.

	all functions that are routed have a property `.conversion` attached
	to the returned synthetic function. This property is an array
	of strings, each with the steps in between the 'from' and 'to'
	color models (inclusive).

	conversions that are not possible simply are not included.
*/

function buildGraph() {
	const graph = {};
	// https://jsperf.com/object-keys-vs-for-in-with-closure/3
	const models = Object.keys(convert$1);

	for (let {length} = models, i = 0; i < length; i++) {
		graph[models[i]] = {
			// http://jsperf.com/1-vs-infinity
			// micro-opt, but this is simple.
			distance: -1,
			parent: null,
		};
	}

	return graph;
}

// https://en.wikipedia.org/wiki/Breadth-first_search
function deriveBFS(fromModel) {
	const graph = buildGraph();
	const queue = [fromModel]; // Unshift -> queue -> pop

	graph[fromModel].distance = 0;

	while (queue.length > 0) {
		const current = queue.pop();
		const adjacents = Object.keys(convert$1[current]);

		for (let {length} = adjacents, i = 0; i < length; i++) {
			const adjacent = adjacents[i];
			const node = graph[adjacent];

			if (node.distance === -1) {
				node.distance = graph[current].distance + 1;
				node.parent = current;
				queue.unshift(adjacent);
			}
		}
	}

	return graph;
}

function link(from, to) {
	return function (args) {
		return to(from(args));
	};
}

function wrapConversion(toModel, graph) {
	const path = [graph[toModel].parent, toModel];
	let fn = convert$1[graph[toModel].parent][toModel];

	let cur = graph[toModel].parent;
	while (graph[cur].parent) {
		path.unshift(graph[cur].parent);
		fn = link(convert$1[graph[cur].parent][cur], fn);
		cur = graph[cur].parent;
	}

	fn.conversion = path;
	return fn;
}

function route(fromModel) {
	const graph = deriveBFS(fromModel);
	const conversion = {};

	const models = Object.keys(graph);
	for (let {length} = models, i = 0; i < length; i++) {
		const toModel = models[i];
		const node = graph[toModel];

		if (node.parent === null) {
			// No possible conversion, or this node is the source model.
			continue;
		}

		conversion[toModel] = wrapConversion(toModel, graph);
	}

	return conversion;
}const convert = {};

const models = Object.keys(convert$1);

function wrapRaw(fn) {
	const wrappedFn = function (...args) {
		const arg0 = args[0];
		if (arg0 === undefined || arg0 === null) {
			return arg0;
		}

		if (arg0.length > 1) {
			args = arg0;
		}

		return fn(args);
	};

	// Preserve .conversion property if there is one
	if ('conversion' in fn) {
		wrappedFn.conversion = fn.conversion;
	}

	return wrappedFn;
}

function wrapRounded(fn) {
	const wrappedFn = function (...args) {
		const arg0 = args[0];

		if (arg0 === undefined || arg0 === null) {
			return arg0;
		}

		if (arg0.length > 1) {
			args = arg0;
		}

		const result = fn(args);

		// We're assuming the result is an array here.
		// see notice in conversions.js; don't use box types
		// in conversion functions.
		if (typeof result === 'object') {
			for (let {length} = result, i = 0; i < length; i++) {
				result[i] = Math.round(result[i]);
			}
		}

		return result;
	};

	// Preserve .conversion property if there is one
	if ('conversion' in fn) {
		wrappedFn.conversion = fn.conversion;
	}

	return wrappedFn;
}

for (const fromModel of models) {
	convert[fromModel] = {};

	Object.defineProperty(convert[fromModel], 'channels', {value: convert$1[fromModel].channels});
	Object.defineProperty(convert[fromModel], 'labels', {value: convert$1[fromModel].labels});

	const routes = route(fromModel);
	const routeModels = Object.keys(routes);

	for (const toModel of routeModels) {
		const fn = routes[toModel];

		convert[fromModel][toModel] = wrapRounded(fn);
		convert[fromModel][toModel].raw = wrapRaw(fn);
	}
}const skippedModels = [
	// To be honest, I don't really feel like keyword belongs in color convert, but eh.
	'keyword',

	// Gray conflicts with some method names, and has its own method defined.
	'gray',

	// Shouldn't really be in color-convert either...
	'hex',
];

const hashedModelKeys = {};
for (const model of Object.keys(convert)) {
	hashedModelKeys[[...convert[model].labels].sort().join('')] = model;
}

const limiters = {};

function Color(object, model) {
	if (!(this instanceof Color)) {
		return new Color(object, model);
	}

	if (model && model in skippedModels) {
		model = null;
	}

	if (model && !(model in convert)) {
		throw new Error('Unknown model: ' + model);
	}

	let i;
	let channels;

	if (object == null) { // eslint-disable-line no-eq-null,eqeqeq
		this.model = 'rgb';
		this.color = [0, 0, 0];
		this.valpha = 1;
	} else if (object instanceof Color) {
		this.model = object.model;
		this.color = [...object.color];
		this.valpha = object.valpha;
	} else if (typeof object === 'string') {
		const result = cs.get(object);
		if (result === null) {
			throw new Error('Unable to parse color from string: ' + object);
		}

		this.model = result.model;
		channels = convert[this.model].channels;
		this.color = result.value.slice(0, channels);
		this.valpha = typeof result.value[channels] === 'number' ? result.value[channels] : 1;
	} else if (object.length > 0) {
		this.model = model || 'rgb';
		channels = convert[this.model].channels;
		const newArray = Array.prototype.slice.call(object, 0, channels);
		this.color = zeroArray(newArray, channels);
		this.valpha = typeof object[channels] === 'number' ? object[channels] : 1;
	} else if (typeof object === 'number') {
		// This is always RGB - can be converted later on.
		this.model = 'rgb';
		this.color = [
			(object >> 16) & 0xFF,
			(object >> 8) & 0xFF,
			object & 0xFF,
		];
		this.valpha = 1;
	} else {
		this.valpha = 1;

		const keys = Object.keys(object);
		if ('alpha' in object) {
			keys.splice(keys.indexOf('alpha'), 1);
			this.valpha = typeof object.alpha === 'number' ? object.alpha : 0;
		}

		const hashedKeys = keys.sort().join('');
		if (!(hashedKeys in hashedModelKeys)) {
			throw new Error('Unable to parse color from object: ' + JSON.stringify(object));
		}

		this.model = hashedModelKeys[hashedKeys];

		const {labels} = convert[this.model];
		const color = [];
		for (i = 0; i < labels.length; i++) {
			color.push(object[labels[i]]);
		}

		this.color = zeroArray(color);
	}

	// Perform limitations (clamping, etc.)
	if (limiters[this.model]) {
		channels = convert[this.model].channels;
		for (i = 0; i < channels; i++) {
			const limit = limiters[this.model][i];
			if (limit) {
				this.color[i] = limit(this.color[i]);
			}
		}
	}

	this.valpha = Math.max(0, Math.min(1, this.valpha));

	if (Object.freeze) {
		Object.freeze(this);
	}
}

Color.prototype = {
	toString() {
		return this.string();
	},

	toJSON() {
		return this[this.model]();
	},

	string(places) {
		let self = this.model in cs.to ? this : this.rgb();
		self = self.round(typeof places === 'number' ? places : 1);
		const arguments_ = self.valpha === 1 ? self.color : [...self.color, this.valpha];
		return cs.to[self.model](...arguments_);
	},

	percentString(places) {
		const self = this.rgb().round(typeof places === 'number' ? places : 1);
		const arguments_ = self.valpha === 1 ? self.color : [...self.color, this.valpha];
		return cs.to.rgb.percent(...arguments_);
	},

	array() {
		return this.valpha === 1 ? [...this.color] : [...this.color, this.valpha];
	},

	object() {
		const result = {};
		const {channels} = convert[this.model];
		const {labels} = convert[this.model];

		for (let i = 0; i < channels; i++) {
			result[labels[i]] = this.color[i];
		}

		if (this.valpha !== 1) {
			result.alpha = this.valpha;
		}

		return result;
	},

	unitArray() {
		const rgb = this.rgb().color;
		rgb[0] /= 255;
		rgb[1] /= 255;
		rgb[2] /= 255;

		if (this.valpha !== 1) {
			rgb.push(this.valpha);
		}

		return rgb;
	},

	unitObject() {
		const rgb = this.rgb().object();
		rgb.r /= 255;
		rgb.g /= 255;
		rgb.b /= 255;

		if (this.valpha !== 1) {
			rgb.alpha = this.valpha;
		}

		return rgb;
	},

	round(places) {
		places = Math.max(places || 0, 0);
		return new Color([...this.color.map(roundToPlace(places)), this.valpha], this.model);
	},

	alpha(value) {
		if (value !== undefined) {
			return new Color([...this.color, Math.max(0, Math.min(1, value))], this.model);
		}

		return this.valpha;
	},

	// Rgb
	red: getset('rgb', 0, maxfn(255)),
	green: getset('rgb', 1, maxfn(255)),
	blue: getset('rgb', 2, maxfn(255)),

	hue: getset(['hsl', 'hsv', 'hsl', 'hwb', 'hcg'], 0, value => ((value % 360) + 360) % 360),

	saturationl: getset('hsl', 1, maxfn(100)),
	lightness: getset('hsl', 2, maxfn(100)),

	saturationv: getset('hsv', 1, maxfn(100)),
	value: getset('hsv', 2, maxfn(100)),

	chroma: getset('hcg', 1, maxfn(100)),
	gray: getset('hcg', 2, maxfn(100)),

	white: getset('hwb', 1, maxfn(100)),
	wblack: getset('hwb', 2, maxfn(100)),

	cyan: getset('cmyk', 0, maxfn(100)),
	magenta: getset('cmyk', 1, maxfn(100)),
	yellow: getset('cmyk', 2, maxfn(100)),
	black: getset('cmyk', 3, maxfn(100)),

	x: getset('xyz', 0, maxfn(95.047)),
	y: getset('xyz', 1, maxfn(100)),
	z: getset('xyz', 2, maxfn(108.833)),

	l: getset('lab', 0, maxfn(100)),
	a: getset('lab', 1),
	b: getset('lab', 2),

	keyword(value) {
		if (value !== undefined) {
			return new Color(value);
		}

		return convert[this.model].keyword(this.color);
	},

	hex(value) {
		if (value !== undefined) {
			return new Color(value);
		}

		return cs.to.hex(...this.rgb().round().color);
	},

	hexa(value) {
		if (value !== undefined) {
			return new Color(value);
		}

		const rgbArray = this.rgb().round().color;

		let alphaHex = Math.round(this.valpha * 255).toString(16).toUpperCase();
		if (alphaHex.length === 1) {
			alphaHex = '0' + alphaHex;
		}

		return cs.to.hex(...rgbArray) + alphaHex;
	},

	rgbNumber() {
		const rgb = this.rgb().color;
		return ((rgb[0] & 0xFF) << 16) | ((rgb[1] & 0xFF) << 8) | (rgb[2] & 0xFF);
	},

	luminosity() {
		// http://www.w3.org/TR/WCAG20/#relativeluminancedef
		const rgb = this.rgb().color;

		const lum = [];
		for (const [i, element] of rgb.entries()) {
			const chan = element / 255;
			lum[i] = (chan <= 0.04045) ? chan / 12.92 : ((chan + 0.055) / 1.055) ** 2.4;
		}

		return 0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2];
	},

	contrast(color2) {
		// http://www.w3.org/TR/WCAG20/#contrast-ratiodef
		const lum1 = this.luminosity();
		const lum2 = color2.luminosity();

		if (lum1 > lum2) {
			return (lum1 + 0.05) / (lum2 + 0.05);
		}

		return (lum2 + 0.05) / (lum1 + 0.05);
	},

	level(color2) {
		// https://www.w3.org/TR/WCAG/#contrast-enhanced
		const contrastRatio = this.contrast(color2);
		if (contrastRatio >= 7) {
			return 'AAA';
		}

		return (contrastRatio >= 4.5) ? 'AA' : '';
	},

	isDark() {
		// YIQ equation from http://24ways.org/2010/calculating-color-contrast
		const rgb = this.rgb().color;
		const yiq = (rgb[0] * 2126 + rgb[1] * 7152 + rgb[2] * 722) / 10000;
		return yiq < 128;
	},

	isLight() {
		return !this.isDark();
	},

	negate() {
		const rgb = this.rgb();
		for (let i = 0; i < 3; i++) {
			rgb.color[i] = 255 - rgb.color[i];
		}

		return rgb;
	},

	lighten(ratio) {
		const hsl = this.hsl();
		hsl.color[2] += hsl.color[2] * ratio;
		return hsl;
	},

	darken(ratio) {
		const hsl = this.hsl();
		hsl.color[2] -= hsl.color[2] * ratio;
		return hsl;
	},

	saturate(ratio) {
		const hsl = this.hsl();
		hsl.color[1] += hsl.color[1] * ratio;
		return hsl;
	},

	desaturate(ratio) {
		const hsl = this.hsl();
		hsl.color[1] -= hsl.color[1] * ratio;
		return hsl;
	},

	whiten(ratio) {
		const hwb = this.hwb();
		hwb.color[1] += hwb.color[1] * ratio;
		return hwb;
	},

	blacken(ratio) {
		const hwb = this.hwb();
		hwb.color[2] += hwb.color[2] * ratio;
		return hwb;
	},

	grayscale() {
		// http://en.wikipedia.org/wiki/Grayscale#Converting_colour_to_grayscale
		const rgb = this.rgb().color;
		const value = rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11;
		return Color.rgb(value, value, value);
	},

	fade(ratio) {
		return this.alpha(this.valpha - (this.valpha * ratio));
	},

	opaquer(ratio) {
		return this.alpha(this.valpha + (this.valpha * ratio));
	},

	rotate(degrees) {
		const hsl = this.hsl();
		let hue = hsl.color[0];
		hue = (hue + degrees) % 360;
		hue = hue < 0 ? 360 + hue : hue;
		hsl.color[0] = hue;
		return hsl;
	},

	mix(mixinColor, weight) {
		// Ported from sass implementation in C
		// https://github.com/sass/libsass/blob/0e6b4a2850092356aa3ece07c6b249f0221caced/functions.cpp#L209
		if (!mixinColor || !mixinColor.rgb) {
			throw new Error('Argument to "mix" was not a Color instance, but rather an instance of ' + typeof mixinColor);
		}

		const color1 = mixinColor.rgb();
		const color2 = this.rgb();
		const p = weight === undefined ? 0.5 : weight;

		const w = 2 * p - 1;
		const a = color1.alpha() - color2.alpha();

		const w1 = (((w * a === -1) ? w : (w + a) / (1 + w * a)) + 1) / 2;
		const w2 = 1 - w1;

		return Color.rgb(
			w1 * color1.red() + w2 * color2.red(),
			w1 * color1.green() + w2 * color2.green(),
			w1 * color1.blue() + w2 * color2.blue(),
			color1.alpha() * p + color2.alpha() * (1 - p));
	},
};

// Model conversion methods and static constructors
for (const model of Object.keys(convert)) {
	if (skippedModels.includes(model)) {
		continue;
	}

	const {channels} = convert[model];

	// Conversion methods
	Color.prototype[model] = function (...arguments_) {
		if (this.model === model) {
			return new Color(this);
		}

		if (arguments_.length > 0) {
			return new Color(arguments_, model);
		}

		return new Color([...assertArray(convert[this.model][model].raw(this.color)), this.valpha], model);
	};

	// 'static' construction methods
	Color[model] = function (...arguments_) {
		let color = arguments_[0];
		if (typeof color === 'number') {
			color = zeroArray(arguments_, channels);
		}

		return new Color(color, model);
	};
}

function roundTo(number, places) {
	return Number(number.toFixed(places));
}

function roundToPlace(places) {
	return function (number) {
		return roundTo(number, places);
	};
}

function getset(model, channel, modifier) {
	model = Array.isArray(model) ? model : [model];

	for (const m of model) {
		(limiters[m] ||= [])[channel] = modifier;
	}

	model = model[0];

	return function (value) {
		let result;

		if (value !== undefined) {
			if (modifier) {
				value = modifier(value);
			}

			result = this[model]();
			result.color[channel] = value;
			return result;
		}

		result = this[model]().color[channel];
		if (modifier) {
			result = modifier(result);
		}

		return result;
	};
}

function maxfn(max) {
	return function (v) {
		return Math.max(0, Math.min(max, v));
	};
}

function assertArray(value) {
	return Array.isArray(value) ? value : [value];
}

function zeroArray(array, length) {
	for (let i = 0; i < length; i++) {
		if (typeof array[i] !== 'number') {
			array[i] = 0;
		}
	}

	return array;
}var _excluded$7 = ["variant", "size", "children", "className", "sx", "color", "borderColor", "bgcolor", "backgroundColor", "disabled", "startIcon", "startIconMarginLeft", "startIconMarginRight", "startIconProps", "endIcon", "endIconMarginLeft", "endIconMarginRight", "endIconProps", "tooltip", "tooltipPlacement", "tooltipProps"];
var NamedColor = ['inherit', 'primary', 'secondary', 'error', 'info', 'success', 'warning'];
var PButton = function PButton(t0) {
  var $ = compilerRuntime.c(93);
  var backgroundColor;
  var borderColor;
  var children;
  var className;
  var disabled;
  var endIcon;
  var endIconMarginLeft;
  var endIconMarginRight;
  var endIconProps;
  var initBgcolor;
  var initColor;
  var props;
  var size;
  var startIcon;
  var startIconMarginLeft;
  var startIconMarginRight;
  var startIconProps;
  var sx;
  var t1;
  var tooltip;
  var tooltipProps;
  var variant;
  if ($[0] !== t0) {
    var _t = t0;
    variant = _t.variant;
    size = _t.size;
    children = _t.children;
    className = _t.className;
    sx = _t.sx;
    initColor = _t.color;
    borderColor = _t.borderColor;
    initBgcolor = _t.bgcolor;
    backgroundColor = _t.backgroundColor;
    disabled = _t.disabled;
    startIcon = _t.startIcon;
    startIconMarginLeft = _t.startIconMarginLeft;
    startIconMarginRight = _t.startIconMarginRight;
    startIconProps = _t.startIconProps;
    endIcon = _t.endIcon;
    endIconMarginLeft = _t.endIconMarginLeft;
    endIconMarginRight = _t.endIconMarginRight;
    endIconProps = _t.endIconProps;
    tooltip = _t.tooltip;
    t1 = _t.tooltipPlacement;
    tooltipProps = _t.tooltipProps;
    props = _objectWithoutProperties(_t, _excluded$7);
    $[0] = t0;
    $[1] = backgroundColor;
    $[2] = borderColor;
    $[3] = children;
    $[4] = className;
    $[5] = disabled;
    $[6] = endIcon;
    $[7] = endIconMarginLeft;
    $[8] = endIconMarginRight;
    $[9] = endIconProps;
    $[10] = initBgcolor;
    $[11] = initColor;
    $[12] = props;
    $[13] = size;
    $[14] = startIcon;
    $[15] = startIconMarginLeft;
    $[16] = startIconMarginRight;
    $[17] = startIconProps;
    $[18] = sx;
    $[19] = t1;
    $[20] = tooltip;
    $[21] = tooltipProps;
    $[22] = variant;
  } else {
    backgroundColor = $[1];
    borderColor = $[2];
    children = $[3];
    className = $[4];
    disabled = $[5];
    endIcon = $[6];
    endIconMarginLeft = $[7];
    endIconMarginRight = $[8];
    endIconProps = $[9];
    initBgcolor = $[10];
    initColor = $[11];
    props = $[12];
    size = $[13];
    startIcon = $[14];
    startIconMarginLeft = $[15];
    startIconMarginRight = $[16];
    startIconProps = $[17];
    sx = $[18];
    t1 = $[19];
    tooltip = $[20];
    tooltipProps = $[21];
    variant = $[22];
  }
  var tooltipPlacement = t1 === undefined ? "top" : t1;
  var parseSxValue = reactMui.useParseSxValue();
  var color = reactMui.useBreakpointSxValue(initColor);
  var bgcolor = reactMui.useBreakpointSxValue(initBgcolor !== null && initBgcolor !== void 0 ? initBgcolor : backgroundColor);
  var extraProps;
  if ($[23] !== bgcolor || $[24] !== borderColor || $[25] !== color || $[26] !== parseSxValue || $[27] !== sx || $[28] !== variant) {
    extraProps = {
      sx: sx
    };
    if (typeof color === "string" && compare.contains(NamedColor, color)) {
      extraProps.color = color;
    } else {
      bb0: switch (variant) {
        case "contained":
          {
            if (color != null && bgcolor != null) {
              var _t2;
              if ($[30] !== bgcolor || $[31] !== color || $[32] !== parseSxValue || $[33] !== sx) {
                _t2 = reactMui.mergeSx({
                  color: color,
                  bgcolor: bgcolor,
                  "&:hover": {
                    backgroundColor: parseSxValue("bgcolor", bgcolor, _temp$1)
                  }
                }, sx);
                $[30] = bgcolor;
                $[31] = color;
                $[32] = parseSxValue;
                $[33] = sx;
                $[34] = _t2;
              } else {
                _t2 = $[34];
              }
              extraProps.sx = _t2;
            } else {
              if (color != null) {
                var _t3;
                if ($[35] !== color || $[36] !== parseSxValue || $[37] !== sx) {
                  _t3 = reactMui.mergeSx({
                    color: "#fff",
                    bgcolor: color,
                    "&:hover": {
                      backgroundColor: parseSxValue("color", color, _temp2)
                    }
                  }, sx);
                  $[35] = color;
                  $[36] = parseSxValue;
                  $[37] = sx;
                  $[38] = _t3;
                } else {
                  _t3 = $[38];
                }
                extraProps.sx = _t3;
              } else {
                if (bgcolor != null) {
                  var _t4;
                  if ($[39] !== bgcolor || $[40] !== parseSxValue || $[41] !== sx) {
                    _t4 = reactMui.mergeSx({
                      color: "#fff",
                      bgcolor: bgcolor,
                      "&:hover": {
                        backgroundColor: parseSxValue("bgcolor", bgcolor, _temp3)
                      }
                    }, sx);
                    $[39] = bgcolor;
                    $[40] = parseSxValue;
                    $[41] = sx;
                    $[42] = _t4;
                  } else {
                    _t4 = $[42];
                  }
                  extraProps.sx = _t4;
                }
              }
            }
            break bb0;
          }
        case "outlined":
        case undefined:
          {
            if (color != null) {
              var _t5 = borderColor !== null && borderColor !== void 0 ? borderColor : color;
              var _t6;
              if ($[43] !== color || $[44] !== parseSxValue || $[45] !== sx || $[46] !== _t5) {
                _t6 = reactMui.mergeSx({
                  color: color,
                  borderColor: _t5,
                  "&:hover": {
                    backgroundColor: parseSxValue("color", color, _temp4)
                  }
                }, sx);
                $[43] = color;
                $[44] = parseSxValue;
                $[45] = sx;
                $[46] = _t5;
                $[47] = _t6;
              } else {
                _t6 = $[47];
              }
              extraProps.sx = _t6;
            }
            break bb0;
          }
        case "text":
          {
            if (color != null) {
              var _t7;
              if ($[48] !== color || $[49] !== parseSxValue || $[50] !== sx) {
                _t7 = reactMui.mergeSx({
                  color: color,
                  "&:hover": {
                    backgroundColor: parseSxValue("color", color, _temp5)
                  }
                }, sx);
                $[48] = color;
                $[49] = parseSxValue;
                $[50] = sx;
                $[51] = _t7;
              } else {
                _t7 = $[51];
              }
              extraProps.sx = _t7;
            }
          }
      }
    }
    $[23] = bgcolor;
    $[24] = borderColor;
    $[25] = color;
    $[26] = parseSxValue;
    $[27] = sx;
    $[28] = variant;
    $[29] = extraProps;
  } else {
    extraProps = $[29];
  }
  var extraProps_0 = extraProps;
  var t2;
  if ($[52] !== className) {
    t2 = classNames(className, "PButton");
    $[52] = className;
    $[53] = t2;
  } else {
    t2 = $[53];
  }
  var t3;
  if ($[54] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = ["color"];
    $[54] = t3;
  } else {
    t3 = $[54];
  }
  var t4;
  if ($[55] !== children || $[56] !== size || $[57] !== startIcon || $[58] !== startIconMarginLeft || $[59] !== startIconMarginRight || $[60] !== startIconProps || $[61] !== variant) {
    t4 = startIcon && /*#__PURE__*/React.createElement(PIcon, _extends({
      className: "PButton-StartIcon",
      size: size,
      style: _objectSpread2({
        marginLeft: startIconMarginLeft !== null && startIconMarginLeft !== void 0 ? startIconMarginLeft : variant !== "text" && children ? "-0.15em" : undefined,
        marginRight: startIconMarginRight !== null && startIconMarginRight !== void 0 ? startIconMarginRight : children ? "0.2em" : undefined
      }, startIconProps === null || startIconProps === void 0 ? void 0 : startIconProps.style)
    }, startIconProps), startIcon);
    $[55] = children;
    $[56] = size;
    $[57] = startIcon;
    $[58] = startIconMarginLeft;
    $[59] = startIconMarginRight;
    $[60] = startIconProps;
    $[61] = variant;
    $[62] = t4;
  } else {
    t4 = $[62];
  }
  var t5 = size === "small" ? "0.7rem" : size === "medium" ? undefined : size === "large" ? "1.0rem" : undefined;
  var t6;
  if ($[63] !== t5) {
    t6 = {
      fontSize: t5
    };
    $[63] = t5;
    $[64] = t6;
  } else {
    t6 = $[64];
  }
  var t7;
  if ($[65] !== children || $[66] !== t6) {
    t7 = /*#__PURE__*/React.createElement("div", {
      style: t6
    }, children);
    $[65] = children;
    $[66] = t6;
    $[67] = t7;
  } else {
    t7 = $[67];
  }
  var t8;
  if ($[68] !== children || $[69] !== endIcon || $[70] !== endIconMarginLeft || $[71] !== endIconMarginRight || $[72] !== endIconProps || $[73] !== size || $[74] !== variant) {
    t8 = endIcon && /*#__PURE__*/React.createElement(PIcon, _extends({
      className: "PButton-EndIcon",
      size: size,
      style: _objectSpread2({
        marginLeft: endIconMarginLeft !== null && endIconMarginLeft !== void 0 ? endIconMarginLeft : children ? "0.2em" : undefined,
        marginRight: endIconMarginRight !== null && endIconMarginRight !== void 0 ? endIconMarginRight : variant !== "text" && children ? "-0.15em" : undefined
      }, endIconProps === null || endIconProps === void 0 ? void 0 : endIconProps.style)
    }, endIconProps), endIcon);
    $[68] = children;
    $[69] = endIcon;
    $[70] = endIconMarginLeft;
    $[71] = endIconMarginRight;
    $[72] = endIconProps;
    $[73] = size;
    $[74] = variant;
    $[75] = t8;
  } else {
    t8 = $[75];
  }
  var t9;
  if ($[76] !== t4 || $[77] !== t7 || $[78] !== t8) {
    t9 = /*#__PURE__*/React.createElement(PFlexRowBox, {
      center: true,
      inline: true,
      nowrap: true
    }, t4, t7, t8);
    $[76] = t4;
    $[77] = t7;
    $[78] = t8;
    $[79] = t9;
  } else {
    t9 = $[79];
  }
  var t10;
  if ($[80] !== disabled || $[81] !== extraProps_0 || $[82] !== props || $[83] !== size || $[84] !== t2 || $[85] !== t9 || $[86] !== variant) {
    t10 = /*#__PURE__*/React.createElement(PBaseComponent, _extends({
      baseComponent: material.Button,
      variant: variant,
      size: size,
      disabled: disabled,
      className: t2,
      customCssProperties: t3
    }, props, extraProps_0), t9);
    $[80] = disabled;
    $[81] = extraProps_0;
    $[82] = props;
    $[83] = size;
    $[84] = t2;
    $[85] = t9;
    $[86] = variant;
    $[87] = t10;
  } else {
    t10 = $[87];
  }
  var content = t10;
  var t11;
  if ($[88] !== content || $[89] !== tooltip || $[90] !== tooltipPlacement || $[91] !== tooltipProps) {
    t11 = tooltip ? /*#__PURE__*/React.createElement(material.Tooltip, _extends({
      title: tooltip,
      placement: tooltipPlacement,
      arrow: true
    }, tooltipProps), content) : content;
    $[88] = content;
    $[89] = tooltip;
    $[90] = tooltipPlacement;
    $[91] = tooltipProps;
    $[92] = t11;
  } else {
    t11 = $[92];
  }
  return t11;
};
function _temp$1(v_1) {
  return Color(v_1).darken(0.1).hexa();
}
function _temp2(v_2) {
  return Color(v_2).darken(0.1).hexa();
}
function _temp3(v_3) {
  return Color(v_3).darken(0.1).hexa();
}
function _temp4(v_0) {
  return Color(v_0).alpha(0.03).hexa();
}
function _temp5(v) {
  return Color(v).alpha(0.03).hexa();
}var _excluded$6 = ["children", "className", "size", "iconSize", "iconProps", "tooltip", "tooltipPlacement", "tooltipProps"];
var PIconButton = function PIconButton(t0) {
  var $ = compilerRuntime.c(29);
  var children;
  var className;
  var iconProps;
  var iconSize;
  var props;
  var size;
  var t1;
  var tooltip;
  var tooltipProps;
  if ($[0] !== t0) {
    var _t = t0;
    children = _t.children;
    className = _t.className;
    size = _t.size;
    iconSize = _t.iconSize;
    iconProps = _t.iconProps;
    tooltip = _t.tooltip;
    t1 = _t.tooltipPlacement;
    tooltipProps = _t.tooltipProps;
    props = _objectWithoutProperties(_t, _excluded$6);
    $[0] = t0;
    $[1] = children;
    $[2] = className;
    $[3] = iconProps;
    $[4] = iconSize;
    $[5] = props;
    $[6] = size;
    $[7] = t1;
    $[8] = tooltip;
    $[9] = tooltipProps;
  } else {
    children = $[1];
    className = $[2];
    iconProps = $[3];
    iconSize = $[4];
    props = $[5];
    size = $[6];
    t1 = $[7];
    tooltip = $[8];
    tooltipProps = $[9];
  }
  var tooltipPlacement = t1 === undefined ? "top" : t1;
  var t2;
  if ($[10] !== className) {
    t2 = classNames("PIconButton", className);
    $[10] = className;
    $[11] = t2;
  } else {
    t2 = $[11];
  }
  var t3 = iconSize !== null && iconSize !== void 0 ? iconSize : size;
  var t4 = iconProps === null || iconProps === void 0 ? void 0 : iconProps.className;
  var t5;
  if ($[12] !== t4) {
    t5 = classNames("PIconButton-Icon", t4);
    $[12] = t4;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  var t6;
  if ($[14] !== children || $[15] !== iconProps || $[16] !== t3 || $[17] !== t5) {
    t6 = /*#__PURE__*/React.createElement(PIcon, _extends({}, iconProps, {
      size: t3,
      className: t5
    }), children);
    $[14] = children;
    $[15] = iconProps;
    $[16] = t3;
    $[17] = t5;
    $[18] = t6;
  } else {
    t6 = $[18];
  }
  var t7;
  if ($[19] !== props || $[20] !== size || $[21] !== t2 || $[22] !== t6) {
    t7 = /*#__PURE__*/React.createElement(PBaseComponent, _extends({
      baseComponent: material.IconButton,
      className: t2,
      size: size
    }, props), t6);
    $[19] = props;
    $[20] = size;
    $[21] = t2;
    $[22] = t6;
    $[23] = t7;
  } else {
    t7 = $[23];
  }
  var content = t7;
  var t8;
  if ($[24] !== content || $[25] !== tooltip || $[26] !== tooltipPlacement || $[27] !== tooltipProps) {
    t8 = tooltip ? /*#__PURE__*/React.createElement(material.Tooltip, _extends({
      title: tooltip,
      placement: tooltipPlacement,
      arrow: true
    }, tooltipProps), content) : content;
    $[24] = content;
    $[25] = tooltip;
    $[26] = tooltipPlacement;
    $[27] = tooltipProps;
    $[28] = t8;
  } else {
    t8 = $[28];
  }
  return t8;
};var _makeObjectValue = function makeObjectValue(value) {
  return Object.keys(value).map(function (key) {
    var v = value[key];
    if (v != null) {
      if (v instanceof Text) {
        return "".concat(key, ": {").concat(v.data, "}");
      } else if (typeof v === 'string') {
        return "".concat(key, ": \"").concat(v, "\"");
      } else if (_typeof(v) === 'object') {
        return "".concat(key, ": {").concat(_makeObjectValue(v), "}");
      } else {
        return "".concat(key, ": {").concat(v, "}");
      }
    }
  }).filter(function (v) {
    return v != null;
  }).join(', ');
};var _templateObject;
var _excluded$5 = ["className", "name", "content", "props"];
var PReactCode = function PReactCode(t0) {
  var $ = compilerRuntime.c(21);
  var boxProps;
  var className;
  var content;
  var name;
  var props;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    name = _t.name;
    content = _t.content;
    props = _t.props;
    boxProps = _objectWithoutProperties(_t, _excluded$5);
    $[0] = t0;
    $[1] = boxProps;
    $[2] = className;
    $[3] = content;
    $[4] = name;
    $[5] = props;
  } else {
    boxProps = $[1];
    className = $[2];
    content = $[3];
    name = $[4];
    props = $[5];
  }
  var t1;
  bb0: {
    if (props) {
      var result;
      if ($[6] !== props) {
        result = [];
        Object.keys(props).forEach(function (key) {
          var value = props[key];
          if (value != null) {
            if (value instanceof Text) {
              result.push({
                key: key,
                value: "{".concat(value.data, "}")
              });
            } else {
              if (typeof value === "string") {
                result.push({
                  key: key,
                  value: "\"".concat(value, "\"")
                });
              } else {
                if (_typeof(value) === "object") {
                  result.push({
                    key: key,
                    value: "{".concat(_makeObjectValue(value), "}")
                  });
                } else {
                  result.push({
                    key: key,
                    value: "{".concat(value, "}")
                  });
                }
              }
            }
          }
        });
        $[6] = props;
        $[7] = result;
      } else {
        result = $[7];
      }
      t1 = result;
      break bb0;
    }
    t1 = undefined;
  }
  var finalProps = t1;
  var t2;
  if ($[8] !== className) {
    t2 = classNames("PReactCode", className);
    $[8] = className;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  var t3 = "<".concat(name);
  var t4;
  if ($[10] !== finalProps) {
    t4 = finalProps && finalProps.map(_temp);
    $[10] = finalProps;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  var t5;
  if ($[12] !== content || $[13] !== name) {
    t5 = content ? /*#__PURE__*/React.createElement(React.Fragment, null, ">", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "yellow"
      }
    }, "".concat(content)), "</".concat(name, ">")) : " />";
    $[12] = content;
    $[13] = name;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  var t6;
  if ($[15] !== boxProps || $[16] !== t2 || $[17] !== t3 || $[18] !== t4 || $[19] !== t5) {
    t6 = /*#__PURE__*/React.createElement(StyledBox, _extends({
      className: t2
    }, boxProps), t3, t4, t5);
    $[15] = boxProps;
    $[16] = t2;
    $[17] = t3;
    $[18] = t4;
    $[19] = t5;
    $[20] = t6;
  } else {
    t6 = $[20];
  }
  return t6;
};

/********************************************************************************************************************
 * Styled Component
 * ******************************************************************************************************************/

var StyledBox = material.styled(PBox)(_templateObject || (_templateObject = _taggedTemplateLiteral(["\n  margin-top: 20px;\n  font-size: 13px;\n  border: 1px solid black;\n  background-color: black;\n  color: #fff;\n  padding: 10px 13px;\n  opacity: 0.7;\n"])));
function _temp(info, idx) {
  return /*#__PURE__*/React.createElement("span", {
    key: idx
  }, "\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "bold"
    }
  }, info.key), "=", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "yellow"
    }
  }, info.value));
}var _excluded$4 = ["className", "row", "spacing", "center", "centerJustifyContent", "centerCenter", "alignItems", "justifyContent", "gap"];
var PFlex = function PFlex(t0) {
  var $ = compilerRuntime.c(20);
  var alignItems;
  var center;
  var centerCenter;
  var centerJustifyContent;
  var className;
  var gap;
  var justifyContent;
  var props;
  var spacing;
  var t1;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    t1 = _t.row;
    spacing = _t.spacing;
    center = _t.center;
    centerJustifyContent = _t.centerJustifyContent;
    centerCenter = _t.centerCenter;
    alignItems = _t.alignItems;
    justifyContent = _t.justifyContent;
    gap = _t.gap;
    props = _objectWithoutProperties(_t, _excluded$4);
    $[0] = t0;
    $[1] = alignItems;
    $[2] = center;
    $[3] = centerCenter;
    $[4] = centerJustifyContent;
    $[5] = className;
    $[6] = gap;
    $[7] = justifyContent;
    $[8] = props;
    $[9] = spacing;
    $[10] = t1;
  } else {
    alignItems = $[1];
    center = $[2];
    centerCenter = $[3];
    centerJustifyContent = $[4];
    className = $[5];
    gap = $[6];
    justifyContent = $[7];
    props = $[8];
    spacing = $[9];
    t1 = $[10];
  }
  var row = t1 === undefined ? false : t1;
  var t2;
  if ($[11] !== className) {
    t2 = classNames("PFlex", className);
    $[11] = className;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  var t3 = row ? "row" : "column";
  var t4 = alignItems !== null && alignItems !== void 0 ? alignItems : center || centerCenter ? "center" : undefined;
  var t5 = justifyContent !== null && justifyContent !== void 0 ? justifyContent : centerJustifyContent || centerCenter ? "center" : undefined;
  var t6 = gap !== null && gap !== void 0 ? gap : spacing;
  var t7;
  if ($[13] !== props || $[14] !== t2 || $[15] !== t3 || $[16] !== t4 || $[17] !== t5 || $[18] !== t6) {
    t7 = /*#__PURE__*/React.createElement(PBox, _extends({
      className: t2,
      component: "div",
      display: "flex",
      flexDirection: t3,
      alignItems: t4,
      justifyContent: t5,
      gap: t6
    }, props));
    $[13] = props;
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
    $[18] = t6;
    $[19] = t7;
  } else {
    t7 = $[19];
  }
  return t7;
};var _excluded$3 = ["className", "spacing", "center", "centerVertical", "centerCenter", "alignItems", "justifyContent", "gap"];
var PFlexColumnBox = function PFlexColumnBox(t0) {
  var $ = compilerRuntime.c(18);
  var alignItems;
  var center;
  var centerCenter;
  var centerVertical;
  var className;
  var gap;
  var justifyContent;
  var props;
  var spacing;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    spacing = _t.spacing;
    center = _t.center;
    centerVertical = _t.centerVertical;
    centerCenter = _t.centerCenter;
    alignItems = _t.alignItems;
    justifyContent = _t.justifyContent;
    gap = _t.gap;
    props = _objectWithoutProperties(_t, _excluded$3);
    $[0] = t0;
    $[1] = alignItems;
    $[2] = center;
    $[3] = centerCenter;
    $[4] = centerVertical;
    $[5] = className;
    $[6] = gap;
    $[7] = justifyContent;
    $[8] = props;
    $[9] = spacing;
  } else {
    alignItems = $[1];
    center = $[2];
    centerCenter = $[3];
    centerVertical = $[4];
    className = $[5];
    gap = $[6];
    justifyContent = $[7];
    props = $[8];
    spacing = $[9];
  }
  var t1;
  if ($[10] !== className) {
    t1 = classNames("PFlexColumnBox", className);
    $[10] = className;
    $[11] = t1;
  } else {
    t1 = $[11];
  }
  var t2 = alignItems !== null && alignItems !== void 0 ? alignItems : center || centerCenter ? "center" : undefined;
  var t3 = justifyContent !== null && justifyContent !== void 0 ? justifyContent : centerVertical || centerCenter ? "center" : undefined;
  var t4 = gap !== null && gap !== void 0 ? gap : spacing;
  var t5;
  if ($[12] !== props || $[13] !== t1 || $[14] !== t2 || $[15] !== t3 || $[16] !== t4) {
    t5 = /*#__PURE__*/React.createElement(PBox, _extends({
      className: t1,
      component: "div",
      display: "flex",
      flexDirection: "column",
      alignItems: t2,
      justifyContent: t3,
      gap: t4
    }, props));
    $[12] = props;
    $[13] = t1;
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
  } else {
    t5 = $[17];
  }
  return t5;
};var _excluded$2 = ["className", "row", "span", "inline", "center", "centerJustifyContent", "centerCenter", "gap", "spacing", "flexWrap", "wrap", "alignItems", "justifyContent"];
var PStack = function PStack(t0) {
  var $ = compilerRuntime.c(27);
  var alignItems;
  var center;
  var centerCenter;
  var centerJustifyContent;
  var className;
  var flexWrap;
  var gap;
  var inline;
  var justifyContent;
  var props;
  var row;
  var spacing;
  var span;
  var wrap;
  if ($[0] !== t0) {
    var _t = t0;
    className = _t.className;
    row = _t.row;
    span = _t.span;
    inline = _t.inline;
    center = _t.center;
    centerJustifyContent = _t.centerJustifyContent;
    centerCenter = _t.centerCenter;
    gap = _t.gap;
    spacing = _t.spacing;
    flexWrap = _t.flexWrap;
    wrap = _t.wrap;
    alignItems = _t.alignItems;
    justifyContent = _t.justifyContent;
    props = _objectWithoutProperties(_t, _excluded$2);
    $[0] = t0;
    $[1] = alignItems;
    $[2] = center;
    $[3] = centerCenter;
    $[4] = centerJustifyContent;
    $[5] = className;
    $[6] = flexWrap;
    $[7] = gap;
    $[8] = inline;
    $[9] = justifyContent;
    $[10] = props;
    $[11] = row;
    $[12] = spacing;
    $[13] = span;
    $[14] = wrap;
  } else {
    alignItems = $[1];
    center = $[2];
    centerCenter = $[3];
    centerJustifyContent = $[4];
    className = $[5];
    flexWrap = $[6];
    gap = $[7];
    inline = $[8];
    justifyContent = $[9];
    props = $[10];
    row = $[11];
    spacing = $[12];
    span = $[13];
    wrap = $[14];
  }
  var t1;
  if ($[15] !== className) {
    t1 = classNames("PStack", className);
    $[15] = className;
    $[16] = t1;
  } else {
    t1 = $[16];
  }
  var t2 = span ? "span" : "div";
  var t3 = inline ? "inline-flex" : "flex";
  var t4 = row ? "row" : "column";
  var t5 = alignItems !== null && alignItems !== void 0 ? alignItems : center || centerCenter ? "center" : undefined;
  var t6 = justifyContent !== null && justifyContent !== void 0 ? justifyContent : centerJustifyContent || centerCenter ? "center" : undefined;
  var t7 = gap !== null && gap !== void 0 ? gap : spacing;
  var t8 = flexWrap !== null && flexWrap !== void 0 ? flexWrap : wrap ? "wrap" : "nowrap";
  var t9;
  if ($[17] !== props || $[18] !== t1 || $[19] !== t2 || $[20] !== t3 || $[21] !== t4 || $[22] !== t5 || $[23] !== t6 || $[24] !== t7 || $[25] !== t8) {
    t9 = /*#__PURE__*/React.createElement(PBox, _extends({
      className: t1,
      component: t2,
      display: t3,
      flexDirection: t4,
      alignItems: t5,
      justifyContent: t6,
      gap: t7,
      flexWrap: t8
    }, props));
    $[17] = props;
    $[18] = t1;
    $[19] = t2;
    $[20] = t3;
    $[21] = t4;
    $[22] = t5;
    $[23] = t6;
    $[24] = t7;
    $[25] = t8;
    $[26] = t9;
  } else {
    t9 = $[26];
  }
  return t9;
};var _excluded$1 = ["text", "options", "children", "onCopy"];
var PCopyToClipboard = function PCopyToClipboard(t0) {
  var $ = compilerRuntime.c(20);
  var children;
  var onCopy;
  var options;
  var props;
  var text;
  if ($[0] !== t0) {
    var _t = t0;
    text = _t.text;
    options = _t.options;
    children = _t.children;
    onCopy = _t.onCopy;
    props = _objectWithoutProperties(_t, _excluded$1);
    $[0] = t0;
    $[1] = children;
    $[2] = onCopy;
    $[3] = options;
    $[4] = props;
    $[5] = text;
  } else {
    children = $[1];
    onCopy = $[2];
    options = $[3];
    props = $[4];
    text = $[5];
  }
  var t1;
  if ($[6] !== children || $[7] !== onCopy || $[8] !== options || $[9] !== text) {
    t1 = function t1(event) {
      var elem = React.Children.only(children);
      var result = copy(text, options);
      if (onCopy) {
        onCopy(text, result);
      }
      if (elem && elem.props && typeof elem.props.onClick === "function") {
        elem.props.onClick(event);
      }
    };
    $[6] = children;
    $[7] = onCopy;
    $[8] = options;
    $[9] = text;
    $[10] = t1;
  } else {
    t1 = $[10];
  }
  var handleClick = t1;
  var t2;
  if ($[11] !== children) {
    t2 = React.Children.only(children);
    $[11] = children;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  var elem_0 = t2;
  var t3;
  if ($[13] !== elem_0 || $[14] !== handleClick || $[15] !== props) {
    var t4;
    if ($[17] !== handleClick || $[18] !== props) {
      t4 = _objectSpread2(_objectSpread2({}, props), {}, {
        onClick: handleClick
      });
      $[17] = handleClick;
      $[18] = props;
      $[19] = t4;
    } else {
      t4 = $[19];
    }
    t3 = /*#__PURE__*/React.cloneElement(elem_0, t4);
    $[13] = elem_0;
    $[14] = handleClick;
    $[15] = props;
    $[16] = t3;
  } else {
    t3 = $[16];
  }
  return t3;
};var _excluded = ["alignItems", "justifyContent", "center", "centerJustifyContent", "centerCenter"];
var PGrid = function PGrid(t0) {
  var $ = compilerRuntime.c(11);
  var alignItems;
  var center;
  var centerCenter;
  var centerJustifyContent;
  var justifyContent;
  var props;
  if ($[0] !== t0) {
    var _t = t0;
    alignItems = _t.alignItems;
    justifyContent = _t.justifyContent;
    center = _t.center;
    centerJustifyContent = _t.centerJustifyContent;
    centerCenter = _t.centerCenter;
    props = _objectWithoutProperties(_t, _excluded);
    $[0] = t0;
    $[1] = alignItems;
    $[2] = center;
    $[3] = centerCenter;
    $[4] = centerJustifyContent;
    $[5] = justifyContent;
    $[6] = props;
  } else {
    alignItems = $[1];
    center = $[2];
    centerCenter = $[3];
    centerJustifyContent = $[4];
    justifyContent = $[5];
    props = $[6];
  }
  var t1 = alignItems !== null && alignItems !== void 0 ? alignItems : center || centerCenter ? "center" : undefined;
  var t2 = justifyContent !== null && justifyContent !== void 0 ? justifyContent : centerJustifyContent || centerCenter ? "center" : undefined;
  var t3;
  if ($[7] !== props || $[8] !== t1 || $[9] !== t2) {
    t3 = /*#__PURE__*/React.createElement(PBaseComponent, _extends({
      baseComponent: material.Grid,
      alignItems: t1,
      justifyContent: t2
    }, props));
    $[7] = props;
    $[8] = t1;
    $[9] = t2;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  return t3;
};exports.PBox=PBox;exports.PBusinessNoText=PBusinessNoText;exports.PButton=PButton;exports.PCopyToClipboard=PCopyToClipboard;exports.PDateText=PDateText;exports.PEmailText=PEmailText;exports.PFlex=PFlex;exports.PFlexColumnBox=PFlexColumnBox;exports.PFlexRowBox=PFlexRowBox;exports.PGrid=PGrid;exports.PHelper=PHelper;exports.PIcon=PIcon;exports.PIconButton=PIconButton;exports.PIconText=PIconText;exports.PNumberText=PNumberText;exports.PPersonalNoText=PPersonalNoText;exports.PReactCode=PReactCode;exports.PStack=PStack;exports.PTelText=PTelText;exports.PText=PText;exports.PWonText=PWonText;