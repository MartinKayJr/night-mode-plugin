// ==UserScript==
// @name              夜间模式助手
// @namespace         https://github.com/syhyz1990/darkmode
// @version           2.2.4
// @description       实现任意网站的夜间模式，支持网站白名单
// @author            YouXiaoHou
// @license           MIT
// @homepage          https://www.youxiaohou.com/tool/install-darkmode.html
// @supportURL        https://github.com/syhyz1990/darkmode
// @updateURL         https://www.youxiaohou.com/darkmode.user.js
// @downloadURL       https://www.youxiaohou.com/darkmode.user.js
// @match             *://*/*
// @require           https://unpkg.com/darkrule@1.0.4/dist/rule.min.js
// @require           https://unpkg.com/sweetalert2@10.16.6/dist/sweetalert2.min.js
// @resource          swalStyle https://unpkg.com/sweetalert2@10.16.6/dist/sweetalert2.min.css
// @run-at            document-start
// @grant             GM_getValue
// @grant             GM_setValue
// @grant             GM_registerMenuCommand
// @grant             GM_getResourceText
// @icon              data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNOTMuNSA5NC42YzEwLjYgMCAyMC4zLTMuMyAyOC4yLTktOC4zIDIyLjUtMzAuMiAzOC42LTU2IDM4LjYtMzIuNyAwLTU5LjMtMjUuOC01OS4zLTU3LjdTMzIuOSA4LjcgNjUuNyA4LjdoMi4yQzU0LjYgMTcgNDUuNyAzMS41IDQ1LjcgNDhjMCAyNS43IDIxLjQgNDYuNiA0Ny44IDQ2LjZ6IiBmaWxsPSIjZmZiNTc4Ii8+PHBhdGggZD0iTTEyMS42IDgxLjhjLS44IDAtMS42LjItMi4zLjctNy41IDUuMy0xNi41IDguMS0yNS44IDguMS0yNC4yIDAtNDMuOS0xOS4xLTQzLjktNDIuNyAwLTE0LjcgNy42LTI4LjEgMjAuMy0zNiAxLjEtLjcgMS44LTEuOSAxLjgtMy4yYTMuOCAzLjggMCAwIDAtMy44LTMuOGgtMi4zQzMwLjggNC45IDIuNSAzMi41IDIuNSA2Ni41UzMwLjggMTI4IDY1LjcgMTI4YzI2LjcgMCA1MC43LTE2LjUgNTkuNi00MSAuMS0uNC4yLS45LjItMS4zIDAtMi4xLTEuNy0zLjktMy45LTMuOXptLTU1LjkgMzguNWMtMzAuNSAwLTU1LjQtMjQuMi01NS40LTUzLjkgMC0yNi4yIDE5LjQtNDguNiA0NS43LTUzLjEtOSA5LjQtMTQuMiAyMS44LTE0LjIgMzQuNyAwIDI3LjggMjMuMiA1MC40IDUxLjcgNTAuNCA2LjcgMCAxMy4yLTEuMiAxOS4zLTMuNi0xMCAxNS44LTI3LjggMjUuNS00Ny4xIDI1LjV6bTM1LjYtNDcuOUg3Ny45Yy0xLjYgMC0yLjktMS4zLTIuOS0yLjkgMC0xIC41LTEuOSAxLjMtMi40TDkxLjYgNTdINzcuOWMtMS42IDAtMi45LTEuMy0yLjktMi45czEuMy0yLjkgMi45LTIuOWgyMy40YzEuNiAwIDIuOSAxLjMgMi45IDIuOSAwIDEtLjUgMS45LTEuMyAyLjRMODcuNiA2Ni42aDEzLjdjMS42IDAgMi45IDEuMyAyLjkgMi45cy0xLjMgMi45LTIuOSAyLjl6bTEzLjItMzEuMWgtMTQuNGMtMS42IDAtMi45LTEuMy0yLjktMi45IDAtMSAuNS0xLjkgMS4zLTIuNGw2LjMtNC4xaC00LjdjLTEuNiAwLTIuOS0xLjMtMi45LTIuOXMxLjMtMi45IDIuOS0yLjloMTQuNGMxLjYgMCAyLjkgMS4zIDIuOSAyLjkgMCAxLS41IDEuOS0xLjMgMi40bC02LjMgNC4xaDQuN2MxLjYgMCAyLjkgMS4zIDIuOSAyLjlzLTEuMyAyLjktMi45IDIuOXptNS42LTI3LjVIMTA4Yy0xLjYgMC0yLjktMS4zLTIuOS0yLjkgMC0xIC41LTEuOSAxLjMtMi40bDQuMS0yLjdIMTA4Yy0xLjYgMC0yLjktMS4zLTIuOS0yLjlTMTA2LjQgMCAxMDggMGgxMi4xYzEuNiAwIDIuOSAxLjMgMi45IDIuOSAwIDEtLjUgMS45LTEuMyAyLjRMMTE3LjYgOGgyLjRjMS42IDAgMi45IDEuMyAyLjkgMi45cy0xLjIgMi45LTIuOCAyLjl6IiBmaWxsPSIjNDQ0Ii8+PC9zdmc+
// ==/UserScript==

;(function () {
    'use strict';

    let util = {
        managedElements: new Set(),
        managedStyleStore: new WeakMap(),

        getValue(name) {
            return GM_getValue(name);
        },

        setValue(name, value) {
            GM_setValue(name, value);
        },

        addStyle(id, tag, css) {
            tag = tag || 'style';
            let doc = document, styleDom = doc.getElementById(id);
            if (styleDom) return;
            let style = doc.createElement(tag);
            style.rel = 'stylesheet';
            style.id = id;
            tag === 'style' ? style.innerHTML = css : style.href = css;
            doc.head.appendChild(style);
        },

        hover(ele, fn1, fn2) {
            ele.onmouseenter = function () {  //移入事件
                fn1.call(ele);
            };
            ele.onmouseleave = function () { //移出事件
                fn2.call(ele);
            };
        },

        addThemeColor(color) {
            let doc = document, meta = doc.getElementsByName('theme-color')[0];
            if (meta) return meta.setAttribute('content', color);
            let metaEle = doc.createElement('meta');
            metaEle.name = 'theme-color';
            metaEle.content = color;
            doc.head.appendChild(metaEle);
        },

        getThemeColor() {
            let meta = document.getElementsByName('theme-color')[0];
            if (meta) {
                return meta.content;
            }
            return '#ffffff';
        },

        removeElementById(eleId) {
            let ele = document.getElementById(eleId);
            ele && ele.parentNode.removeChild(ele);
        },

        hasElementById(eleId) {
            return document.getElementById(eleId);
        },

        filter: '-webkit-filter: url(#dark-mode-filter) !important; filter: url(#dark-mode-filter) !important;',
        reverseFilter: '-webkit-filter: url(#dark-mode-reverse-filter) !important; filter: url(#dark-mode-reverse-filter) !important;',
        firefoxFilter: `filter: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"><filter id="dark-mode-filter" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.283 -0.567 -0.567 0 0.925 -0.567 0.283 -0.567 0 0.925 -0.567 -0.567 0.283 0 0.925 0 0 0 1 0"/></filter></svg>#dark-mode-filter') !important;`,
        firefoxReverseFilter: `filter: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"><filter id="dark-mode-reverse-filter" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.333 -0.667 -0.667 0 1 -0.667 0.333 -0.667 0 1 -0.667 -0.667 0.333 0 1 0 0 0 1 0"/></filter></svg>#dark-mode-reverse-filter') !important;`,
        noneFilter: '-webkit-filter: none !important; filter: none !important;',

        parseColor(color) {
            if (!color || color === 'transparent') return null;
            let value = color.trim();

            if (value.startsWith('#')) {
                let hex = value.slice(1);
                if (hex.length === 3 || hex.length === 4) {
                    hex = hex.split('').map((item) => item + item).join('');
                }
                if (hex.length === 6) hex += 'ff';
                if (hex.length !== 8) return null;
                return {
                    r: parseInt(hex.slice(0, 2), 16),
                    g: parseInt(hex.slice(2, 4), 16),
                    b: parseInt(hex.slice(4, 6), 16),
                    a: parseInt(hex.slice(6, 8), 16) / 255
                };
            }

            let match = value.match(/rgba?\(([^)]+)\)/i);
            if (!match) return null;
            let parts = match[1].split(',').map((item) => item.trim());
            if (parts.length < 3) return null;
            return {
                r: parseFloat(parts[0]),
                g: parseFloat(parts[1]),
                b: parseFloat(parts[2]),
                a: parts[3] === undefined ? 1 : parseFloat(parts[3])
            };
        },

        getLuminance(color) {
            if (!color) return 1;
            let channels = [color.r, color.g, color.b].map((item) => {
                let value = item / 255;
                return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
        },

        mixColor(color, background) {
            if (!color) return background;
            let alpha = Number.isFinite(color.a) ? color.a : 1;
            if (alpha >= 1) return color;
            return {
                r: Math.round(color.r * alpha + background.r * (1 - alpha)),
                g: Math.round(color.g * alpha + background.g * (1 - alpha)),
                b: Math.round(color.b * alpha + background.b * (1 - alpha)),
                a: 1
            };
        },

        toColorString(color) {
            return `rgb(${color.r}, ${color.g}, ${color.b})`;
        },

        setManagedStyle(ele, prop, value) {
            if (!ele || !prop) return;
            let styleState = this.managedStyleStore.get(ele);
            if (!styleState) {
                styleState = {};
                this.managedStyleStore.set(ele, styleState);
            }
            if (!Object.prototype.hasOwnProperty.call(styleState, prop)) {
                styleState[prop] = {
                    value: ele.style.getPropertyValue(prop),
                    priority: ele.style.getPropertyPriority(prop)
                };
            }
            ele.style.setProperty(prop, value, 'important');
            this.managedElements.add(ele);
        },

        restoreManagedStyles(ele) {
            if (!ele) return;
            let styleState = this.managedStyleStore.get(ele);
            if (!styleState) return;
            ['background-color', 'color', 'border-color', 'caret-color', 'fill', 'stroke'].forEach((prop) => {
                let snapshot = styleState[prop];
                if (!snapshot) return;
                let value = snapshot.value || '';
                let priority = snapshot.priority || '';
                if (value) {
                    ele.style.setProperty(prop, value, priority);
                } else {
                    ele.style.removeProperty(prop);
                }
            });
            this.managedStyleStore.delete(ele);
            if (ele.dataset) {
                [
                    'darkmodeBackgroundColorValue', 'darkmodeBackgroundColorPriority', 'darkmodeBackgroundColorManaged',
                    'darkmodeColorValue', 'darkmodeColorPriority', 'darkmodeColorManaged',
                    'darkmodeBorderColorValue', 'darkmodeBorderColorPriority', 'darkmodeBorderColorManaged',
                    'darkmodeCaretColorValue', 'darkmodeCaretColorPriority', 'darkmodeCaretColorManaged',
                    'darkmodeFillValue', 'darkmodeFillPriority', 'darkmodeFillManaged',
                    'darkmodeStrokeValue', 'darkmodeStrokePriority', 'darkmodeStrokeManaged'
                ].forEach((key) => {
                    delete ele.dataset[key];
                });
            }
        },

        resetManagedStyles() {
            this.managedElements.forEach((ele) => {
                this.restoreManagedStyles(ele);
            });
            this.managedElements.clear();
        },
    };

    let main = {
        observer: null,
        scanTimer: null,
        pendingNodes: new Set(),

        palette: {
            bg: {r: 24, g: 26, b: 27},
            surface: {r: 36, g: 40, b: 47},
            bgElevated: {r: 32, g: 35, b: 36},
            text: {r: 232, g: 230, b: 227},
            muted: {r: 173, g: 181, b: 189},
            border: {r: 72, g: 78, b: 81},
            link: {r: 138, g: 180, b: 248},
            codeBg: {r: 22, g: 27, b: 34},
            codeText: {r: 201, g: 209, b: 217},
            codeBorder: {r: 48, g: 54, b: 61}
        },

        /**
         * 配置默认值
         */
        initValue() {
            let value = [{
                name: 'dark_mode',
                value: 'light'
            }, {
                name: 'button_position',
                value: 'left'
            }, {
                name: 'button_size',
                value: 32
            }, {
                name: 'image_visibility_mode',
                value: 'visible'
            }, {
                name: 'video_visibility_mode',
                value: 'visible'
            }, {
                name: 'exclude_list',
                value: ['youku.com', 'v.youku.com', 'www.douyu.com', 'www.iqiyi.com', 'vip.iqiyi.com', 'mail.qq.com', 'live.kuaishou.com']
            }, {
                name: 'origin_theme_color',
                value: '#ffffff'
            }];

            value.forEach((v) => {
                util.getValue(v.name) === undefined && util.setValue(v.name, v.value);
            });
        },

        createDarkStyle() {
            util.addStyle('dark-mode-style', 'style', `
                @media screen {
                    html {
                        background: rgb(${this.palette.bg.r}, ${this.palette.bg.g}, ${this.palette.bg.b}) !important;
                        color: rgb(${this.palette.text.r}, ${this.palette.text.g}, ${this.palette.text.b}) !important;
                        color-scheme: dark !important;
                        scrollbar-color: #454a4d #202324;
                    }

                    html body {
                        background: transparent !important;
                    }

                    html.darkmode-active img,
                    html.darkmode-active video,
                    html.darkmode-active canvas,
                    html.darkmode-active iframe,
                    html.darkmode-active object,
                    html.darkmode-active embed,
                    html.darkmode-active svg image,
                    html.darkmode-active .no-dark-mode,
                    html.darkmode-active .sr-reader,
                    html.darkmode-active .sr-backdrop {
                        filter: none !important;
                    }

                    html.darkmode-active input::placeholder,
                    html.darkmode-active textarea::placeholder {
                        color: #8b949e !important;
                    }

                    html.darkmode-active ::selection {
                        background-color: #264f78 !important;
                        color: #ffffff !important;
                    }

                    html.darkmode-active,
                    html.darkmode-active *,
                    html.darkmode-active *::before,
                    html.darkmode-active *::after {
                        -webkit-tap-highlight-color: rgba(38, 79, 120, 0.35);
                    }

                    html.darkmode-active a:active,
                    html.darkmode-active button:active,
                    html.darkmode-active [role="button"]:active,
                    html.darkmode-active summary:active {
                        background-color: rgba(${this.palette.link.r}, ${this.palette.link.g}, ${this.palette.link.b}, 0.18) !important;
                    }

                    html.darkmode-active a:hover,
                    html.darkmode-active button:hover,
                    html.darkmode-active [role="button"]:hover,
                    html.darkmode-active summary:hover {
                        background-color: rgba(${this.palette.link.r}, ${this.palette.link.g}, ${this.palette.link.b}, 0.10) !important;
                    }

                    html.darkmode-active button:focus-visible,
                    html.darkmode-active [role="button"]:focus-visible,
                    html.darkmode-active input:focus-visible,
                    html.darkmode-active textarea:focus-visible,
                    html.darkmode-active select:focus-visible,
                    html.darkmode-active a:focus-visible {
                        outline: 1px solid rgba(${this.palette.link.r}, ${this.palette.link.g}, ${this.palette.link.b}, 0.55) !important;
                        outline-offset: 1px !important;
                    }

                    ::-webkit-scrollbar {
                        background-color: #202324;
                        color: #aba499;
                    }
                    ::-webkit-scrollbar-thumb {
                        background-color: #454a4d;
                    }
                    ::-webkit-scrollbar-thumb:hover {
                        background-color: #575e62;
                    }
                    ::-webkit-scrollbar-thumb:active {
                        background-color: #484e51;
                    }
                    ::-webkit-scrollbar-corner {
                        background-color: #181a1b;
                    }
                }
            
                @media print {
                    .no-print {
                        display: none !important;
                    }
                }`);
        },

        createDarkFilter() {
            if (util.hasElementById('dark-mode-svg')) return;
            let svgDom = '<svg id="dark-mode-svg" style="height: 0; width: 0;"><filter id="dark-mode-filter" x="0" y="0" width="99999" height="99999"><feColorMatrix type="matrix" values="0.283 -0.567 -0.567 0 0.925 -0.567 0.283 -0.567 0 0.925 -0.567 -0.567 0.283 0 0.925 0 0 0 1 0"></feColorMatrix></filter><filter id="dark-mode-reverse-filter" x="0" y="0" width="99999" height="99999"><feColorMatrix type="matrix" values="0.333 -0.667 -0.667 0 1 -0.667 0.333 -0.667 0 1 -0.667 -0.667 0.333 0 1 0 0 0 1 0"></feColorMatrix></filter></svg>';
            let div = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
            div.innerHTML = svgDom;
            let frag = document.createDocumentFragment();
            while (div.firstChild) {
                frag.appendChild(div.firstChild);
            }
            document.head.appendChild(frag);
        },

        createMatrixDarkStyle() {
            util.addStyle('dark-mode-style', 'style', `
                @media screen {
                    html {
                        ${this.isFirefox() ? util.firefoxFilter : util.filter}
                        scrollbar-color: #454a4d #202324;
                    }

                    img,
                    video,
                    iframe,
                    canvas,
                    :not(object):not(body) > embed,
                    object,
                    svg image,
                    [style*="background:url"],
                    [style*="background-image:url"],
                    [style*="background: url"],
                    [style*="background-image: url"],
                    [background],
                    twitterwidget,
                    .sr-reader,
                    .no-dark-mode,
                    .sr-backdrop {
                        ${this.isFirefox() ? util.firefoxReverseFilter : util.reverseFilter}
                    }

                    [style*="background:url"] *,
                    [style*="background-image:url"] *,
                    [style*="background: url"] *,
                    [style*="background-image: url"] *,
                    input,
                    [background] *,
                    img[src^="https://s0.wp.com/latex.php"],
                    twitterwidget .NaturalImage-image {
                        ${util.noneFilter}
                    }

                    .no-filter,
                    :-webkit-full-screen,
                    :-webkit-full-screen *,
                    :-moz-full-screen,
                    :-moz-full-screen *,
                    :fullscreen,
                    :fullscreen * {
                        ${util.noneFilter}
                    }

                    ::-webkit-scrollbar {
                        background-color: #202324;
                        color: #aba499;
                    }
                    ::-webkit-scrollbar-thumb {
                        background-color: #454a4d;
                    }
                    ::-webkit-scrollbar-thumb:hover {
                        background-color: #575e62;
                    }
                    ::-webkit-scrollbar-thumb:active {
                        background-color: #484e51;
                    }
                    ::-webkit-scrollbar-corner {
                        background-color: #181a1b;
                    }

                    html {
                        background: #fff !important;
                    }
                }
            `);
        },

        createImageModeStyle() {
            util.addStyle('darkmode-image-style', 'style', `
                @media screen {
                    html.darkmode-image-hidden img,
                    html.darkmode-image-hidden picture img,
                    html.darkmode-image-hidden a img,
                    html.darkmode-image-hidden [style*="background-image:url("],
                    html.darkmode-image-hidden [style*="background-image: url("],
                    html.darkmode-image-hidden [style*="background:url("],
                    html.darkmode-image-hidden [style*="background: url("],
                    html.darkmode-image-hidden svg image {
                        opacity: 0 !important;
                        -webkit-filter: none !important;
                        filter: none !important;
                        transition: opacity 0.2s ease, filter 0.2s ease, -webkit-filter 0.2s ease !important;
                        pointer-events: none !important;
                    }

                    html.darkmode-image-hover-black img,
                    html.darkmode-image-hover-black picture img,
                    html.darkmode-image-hover-black a img,
                    html.darkmode-image-hover-black [style*="background-image:url("],
                    html.darkmode-image-hover-black [style*="background-image: url("],
                    html.darkmode-image-hover-black [style*="background:url("],
                    html.darkmode-image-hover-black [style*="background: url("],
                    html.darkmode-image-hover-black svg image {
                        -webkit-filter: brightness(0) saturate(0) contrast(1.05) !important;
                        filter: brightness(0) saturate(0) contrast(1.05) !important;
                        background: #000 !important;
                        transition: filter 0.2s ease, opacity 0.2s ease, -webkit-filter 0.2s ease !important;
                    }

                    html.darkmode-image-hover-black img:hover,
                    html.darkmode-image-hover-black img:active,
                    html.darkmode-image-hover-black img:focus-visible,
                    html.darkmode-image-hover-black a:hover img,
                    html.darkmode-image-hover-black picture:hover img,
                    html.darkmode-image-hover-black figure:hover img,
                    html.darkmode-image-hover-black [style*="background-image:url("]:hover,
                    html.darkmode-image-hover-black [style*="background-image: url("]:hover,
                    html.darkmode-image-hover-black [style*="background:url("]:hover,
                    html.darkmode-image-hover-black [style*="background: url("]:hover,
                    html.darkmode-image-hover-black a:hover [style*="background-image:url("],
                    html.darkmode-image-hover-black a:hover [style*="background-image: url("],
                    html.darkmode-image-hover-black a:hover [style*="background:url("],
                    html.darkmode-image-hover-black a:hover [style*="background: url("],
                    html.darkmode-image-hover-black figure:hover [style*="background-image:url("],
                    html.darkmode-image-hover-black figure:hover [style*="background-image: url("],
                    html.darkmode-image-hover-black figure:hover [style*="background:url("],
                    html.darkmode-image-hover-black figure:hover [style*="background: url("],
                    html.darkmode-image-hover-black svg image:hover,
                    html.darkmode-image-hover-black svg image:active,
                    html.darkmode-image-hover-black svg image:focus-visible {
                        -webkit-filter: none !important;
                        filter: none !important;
                    }

                    html.darkmode-image-hover-muted img,
                    html.darkmode-image-hover-muted picture img,
                    html.darkmode-image-hover-muted a img,
                    html.darkmode-image-hover-muted [style*="background-image:url("],
                    html.darkmode-image-hover-muted [style*="background-image: url("],
                    html.darkmode-image-hover-muted [style*="background:url("],
                    html.darkmode-image-hover-muted [style*="background: url("],
                    html.darkmode-image-hover-muted svg image {
                        -webkit-filter: grayscale(1) saturate(0.15) brightness(0.62) contrast(0.95) !important;
                        filter: grayscale(1) saturate(0.15) brightness(0.62) contrast(0.95) !important;
                        transition: filter 0.2s ease, opacity 0.2s ease, -webkit-filter 0.2s ease !important;
                    }

                    html.darkmode-image-hover-muted img:hover,
                    html.darkmode-image-hover-muted img:active,
                    html.darkmode-image-hover-muted img:focus-visible,
                    html.darkmode-image-hover-muted a:hover img,
                    html.darkmode-image-hover-muted picture:hover img,
                    html.darkmode-image-hover-muted figure:hover img,
                    html.darkmode-image-hover-muted [style*="background-image:url("]:hover,
                    html.darkmode-image-hover-muted [style*="background-image: url("]:hover,
                    html.darkmode-image-hover-muted [style*="background:url("]:hover,
                    html.darkmode-image-hover-muted [style*="background: url("]:hover,
                    html.darkmode-image-hover-muted a:hover [style*="background-image:url("],
                    html.darkmode-image-hover-muted a:hover [style*="background-image: url("],
                    html.darkmode-image-hover-muted a:hover [style*="background:url("],
                    html.darkmode-image-hover-muted a:hover [style*="background: url("],
                    html.darkmode-image-hover-muted figure:hover [style*="background-image:url("],
                    html.darkmode-image-hover-muted figure:hover [style*="background-image: url("],
                    html.darkmode-image-hover-muted figure:hover [style*="background:url("],
                    html.darkmode-image-hover-muted figure:hover [style*="background: url("],
                    html.darkmode-image-hover-muted svg image:hover,
                    html.darkmode-image-hover-muted svg image:active,
                    html.darkmode-image-hover-muted svg image:focus-visible {
                        -webkit-filter: none !important;
                        filter: none !important;
                    }

                    html.darkmode-image-visible img,
                    html.darkmode-image-visible picture img,
                    html.darkmode-image-visible a img,
                    html.darkmode-image-visible [style*="background-image:url("],
                    html.darkmode-image-visible [style*="background-image: url("],
                    html.darkmode-image-visible [style*="background:url("],
                    html.darkmode-image-visible [style*="background: url("],
                    html.darkmode-image-visible svg image {
                        -webkit-filter: none !important;
                        filter: none !important;
                        opacity: 1 !important;
                    }
                }
            `);
        },

        createVideoModeStyle() {
            util.addStyle('darkmode-video-style', 'style', `
                @media screen {
                    html.darkmode-video-hidden video,
                    html.darkmode-video-hidden a video {
                        opacity: 0 !important;
                        -webkit-filter: none !important;
                        filter: none !important;
                        transition: opacity 0.2s ease, filter 0.2s ease, -webkit-filter 0.2s ease !important;
                        pointer-events: none !important;
                    }

                    html.darkmode-video-hover-black video,
                    html.darkmode-video-hover-black a video {
                        -webkit-filter: brightness(0) saturate(0) contrast(1.05) !important;
                        filter: brightness(0) saturate(0) contrast(1.05) !important;
                        background: #000 !important;
                        transition: filter 0.2s ease, opacity 0.2s ease, -webkit-filter 0.2s ease !important;
                    }

                    html.darkmode-video-hover-black video:hover,
                    html.darkmode-video-hover-black video:active,
                    html.darkmode-video-hover-black video:focus-visible,
                    html.darkmode-video-hover-black a:hover video,
                    html.darkmode-video-hover-black figure:hover video {
                        -webkit-filter: none !important;
                        filter: none !important;
                    }

                    html.darkmode-video-hover-muted video,
                    html.darkmode-video-hover-muted a video {
                        -webkit-filter: grayscale(1) saturate(0.15) brightness(0.62) contrast(0.95) !important;
                        filter: grayscale(1) saturate(0.15) brightness(0.62) contrast(0.95) !important;
                        transition: filter 0.2s ease, opacity 0.2s ease, -webkit-filter 0.2s ease !important;
                    }

                    html.darkmode-video-hover-muted video:hover,
                    html.darkmode-video-hover-muted video:active,
                    html.darkmode-video-hover-muted video:focus-visible,
                    html.darkmode-video-hover-muted a:hover video,
                    html.darkmode-video-hover-muted figure:hover video {
                        -webkit-filter: none !important;
                        filter: none !important;
                    }

                    html.darkmode-video-visible video,
                    html.darkmode-video-visible a video {
                        -webkit-filter: none !important;
                        filter: none !important;
                        opacity: 1 !important;
                    }
                }
            `);
        },

        getImageModeList() {
            return [{
                value: 'hidden',
                label: '图片/背景图隐藏',
                badge: 'X',
                useOffIcon: true
            }, {
                value: 'hover_black',
                label: '悬浮看图片/背景图（黑色占位）',
                badge: 'B',
                useOffIcon: true
            }, {
                value: 'hover_muted',
                label: '悬浮看图片/背景图（去鲜艳）',
                badge: 'M',
                useOffIcon: false
            }, {
                value: 'visible',
                label: '图片/背景图完全可见',
                badge: 'V',
                useOffIcon: false
            }];
        },

        getImageModeConfig(mode = util.getValue('image_visibility_mode')) {
            return this.getImageModeList().find((item) => item.value === mode) || this.getImageModeList()[3];
        },

        applyImageMode() {
            this.createImageModeStyle();
            let html = document.documentElement;
            html.classList.remove('darkmode-image-hidden', 'darkmode-image-hover-black', 'darkmode-image-hover-muted', 'darkmode-image-visible');
            let mode = this.getImageModeConfig();
            let classNameMap = {
                hidden: 'darkmode-image-hidden',
                hover_black: 'darkmode-image-hover-black',
                hover_muted: 'darkmode-image-hover-muted',
                visible: 'darkmode-image-visible'
            };
            html.classList.add(classNameMap[mode.value]);
            this.updateImageModeButton();
        },

        getVideoModeList() {
            return [{
                value: 'hidden',
                label: '视频隐藏',
                badge: 'X',
                useOffIcon: true
            }, {
                value: 'hover_black',
                label: '悬浮看视频（黑色占位）',
                badge: 'B',
                useOffIcon: true
            }, {
                value: 'hover_muted',
                label: '悬浮看视频（去鲜艳）',
                badge: 'M',
                useOffIcon: false
            }, {
                value: 'visible',
                label: '视频完全可见',
                badge: 'V',
                useOffIcon: false
            }];
        },

        getVideoModeConfig(mode = util.getValue('video_visibility_mode')) {
            return this.getVideoModeList().find((item) => item.value === mode) || this.getVideoModeList()[3];
        },

        applyVideoMode() {
            this.createVideoModeStyle();
            let html = document.documentElement;
            html.classList.remove('darkmode-video-hidden', 'darkmode-video-hover-black', 'darkmode-video-hover-muted', 'darkmode-video-visible');
            let mode = this.getVideoModeConfig();
            let classNameMap = {
                hidden: 'darkmode-video-hidden',
                hover_black: 'darkmode-video-hover-black',
                hover_muted: 'darkmode-video-hover-muted',
                visible: 'darkmode-video-visible'
            };
            html.classList.add(classNameMap[mode.value]);
            this.updateVideoModeButton();
        },

        cycleVideoMode() {
            let modes = this.getVideoModeList();
            let currentMode = this.getVideoModeConfig();
            let currentIndex = modes.findIndex((item) => item.value === currentMode.value);
            let nextMode = modes[(currentIndex + 1) % modes.length];
            util.setValue('video_visibility_mode', nextMode.value);
            this.applyVideoMode();
        },

        cycleImageMode() {
            let modes = this.getImageModeList();
            let currentMode = this.getImageModeConfig();
            let currentIndex = modes.findIndex((item) => item.value === currentMode.value);
            let nextMode = modes[(currentIndex + 1) % modes.length];
            util.setValue('image_visibility_mode', nextMode.value);
            this.applyImageMode();
        },

        updateImageModeButton() {
            let button = document.getElementById('imagemode-button');
            if (!button) return;
            let mode = this.getImageModeConfig();
            let iconOn = document.getElementById('svg-image-on');
            let iconOff = document.getElementById('svg-image-off');
            let badge = document.getElementById('imagemode-badge');
            if (iconOn) {
                iconOn.style.transform = mode.useOffIcon ? 'scale(0)' : 'scale(1)';
                iconOn.style.opacity = mode.useOffIcon ? '0' : '1';
            }
            if (iconOff) {
                iconOff.style.transform = mode.useOffIcon ? 'scale(1)' : 'scale(0)';
                iconOff.style.opacity = mode.useOffIcon ? '1' : '0';
            }
            if (badge) {
                badge.innerText = mode.badge;
            }
            button.title = mode.label;
            button.setAttribute('aria-label', mode.label);
        },

        updateVideoModeButton() {
            let button = document.getElementById('videomode-button');
            if (!button) return;
            let mode = this.getVideoModeConfig();
            let iconOn = document.getElementById('svg-video-on');
            let iconOff = document.getElementById('svg-video-off');
            let badge = document.getElementById('videomode-badge');
            if (iconOn) {
                iconOn.style.transform = mode.useOffIcon ? 'scale(0)' : 'scale(1)';
                iconOn.style.opacity = mode.useOffIcon ? '0' : '1';
            }
            if (iconOff) {
                iconOff.style.transform = mode.useOffIcon ? 'scale(1)' : 'scale(0)';
                iconOff.style.opacity = mode.useOffIcon ? '1' : '0';
            }
            if (badge) {
                badge.innerText = mode.badge;
            }
            button.title = mode.label;
            button.setAttribute('aria-label', mode.label);
        },

        setThemeColor() {
            util.setValue('origin_theme_color', util.getThemeColor());
        },

        isSkippableElement(ele) {
            if (!ele || ele.nodeType !== 1) return true;
            if (ele.closest('#darkmode-container, .no-dark-mode')) return true;
            return /^(SCRIPT|STYLE|LINK|META|TITLE|NOSCRIPT|HEAD|BR)$/i.test(ele.tagName);
        },

        hasBackgroundImage(style) {
            if (!style) return false;
            return style.backgroundImage && style.backgroundImage !== 'none';
        },

        hasVisibleBorder(style) {
            if (!style) return false;
            return ['Top', 'Right', 'Bottom', 'Left'].some((side) => {
                return parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== 'none';
            });
        },

        isInlineDisplay(style) {
            if (!style) return false;
            return style.display === 'inline' || style.display === 'contents';
        },

        isCodeElement(ele) {
            return /^(PRE|CODE|KBD|SAMP)$/i.test(ele.tagName);
        },

        isTextFormControl(ele) {
            if (!ele) return false;
            if (/^(TEXTAREA|SELECT)$/i.test(ele.tagName)) return true;
            if (!/^INPUT$/i.test(ele.tagName)) return false;
            let type = (ele.getAttribute('type') || 'text').toLowerCase();
            return !['button', 'checkbox', 'color', 'file', 'hidden', 'image', 'radio', 'range', 'reset', 'submit'].includes(type);
        },

        normalizeBgColor(color) {
            if (!color) return null;
            if ((Number.isFinite(color.a) ? color.a : 1) < 0.16) return null;
            return util.mixColor(color, {r: 255, g: 255, b: 255, a: 1});
        },

        getTargetBg(color) {
            let luminance = util.getLuminance(color);
            if (luminance > 0.94) return this.palette.surface;
            if (luminance > 0.82) return this.palette.bgElevated;
            return null;
        },

        hasContainerDecoration(style) {
            if (!style) return false;
            return this.hasVisibleBorder(style) ||
                (style.boxShadow && style.boxShadow !== 'none') ||
                parseFloat(style.borderRadius) > 0;
        },

        shouldSkipNestedLightBackground(ele, style, normalizedBg) {
            if (!ele || !ele.parentElement || !normalizedBg) return false;
            let parentStyle = window.getComputedStyle(ele.parentElement);
            let parentBg = this.normalizeBgColor(util.parseColor(parentStyle.backgroundColor));
            if (!parentBg || !this.getTargetBg(parentBg)) return false;
            return !this.hasContainerDecoration(style);
        },

        getEffectiveBackground(ele, fallbackBg = null) {
            let current = ele;
            while (current && current.nodeType === 1) {
                let currentStyle = window.getComputedStyle(current);
                let currentBg = this.normalizeBgColor(util.parseColor(currentStyle.backgroundColor));
                if (currentBg) {
                    return this.getTargetBg(currentBg) || currentBg;
                }
                current = current.parentElement;
            }
            return fallbackBg || this.palette.bg;
        },

        isGitHubNativeDarkHeader(ele, normalizedBg) {
            if (!/(\.|^)github\.com$/i.test(location.hostname)) return false;
            if (!ele.closest('.AppHeader, .Header, .js-header-wrapper, header[role="banner"]')) return false;
            return normalizedBg && util.getLuminance(normalizedBg) < 0.45;
        },

        isBaiduPage() {
            return /(^|\.)baidu\.com$/i.test(location.hostname);
        },

        processElement(ele) {
            if (this.isSkippableElement(ele)) return;

            let style = window.getComputedStyle(ele);
            let bgColor = util.parseColor(style.backgroundColor);
            let normalizedBg = this.normalizeBgColor(bgColor);
            let textColor = util.parseColor(style.color);
            let borderColor = util.parseColor(style.borderTopColor);
            let tagName = ele.tagName;
            let codeContainer = ele.closest('pre, code, kbd, samp');
            let appliedTargetBg = null;

            if (tagName === 'HTML' || tagName === 'BODY') {
                util.setManagedStyle(ele, 'background-color', util.toColorString(this.palette.bg));
                util.setManagedStyle(ele, 'color', util.toColorString(this.palette.text));
                return;
            }

            if (this.isGitHubNativeDarkHeader(ele, normalizedBg)) {
                return;
            }

            if (this.isCodeElement(ele)) {
                if (!this.hasBackgroundImage(style) && normalizedBg && util.getLuminance(normalizedBg) > 0.72) {
                    util.setManagedStyle(ele, 'background-color', util.toColorString(this.palette.codeBg));
                }
                if (textColor && util.getLuminance(textColor) < 0.55) {
                    util.setManagedStyle(ele, 'color', util.toColorString(this.palette.codeText));
                }
                if (this.hasVisibleBorder(style) && borderColor) {
                    let mixedBorder = this.normalizeBgColor(borderColor);
                    if (mixedBorder && util.getLuminance(mixedBorder) > 0.45) {
                        util.setManagedStyle(ele, 'border-color', util.toColorString(this.palette.codeBorder));
                    }
                }
                return;
            }

            if (this.isTextFormControl(ele)) {
                if (!normalizedBg || util.getLuminance(normalizedBg) > 0.36) {
                    util.setManagedStyle(ele, 'background-color', util.toColorString(this.palette.bgElevated));
                }
                util.setManagedStyle(ele, 'color', util.toColorString(this.palette.text));
                util.setManagedStyle(ele, 'caret-color', util.toColorString(this.palette.text));
                util.setManagedStyle(ele, 'border-color', util.toColorString(this.palette.border));
                return;
            }

            if (codeContainer) {
                if (textColor && util.getLuminance(textColor) < 0.4) {
                    util.setManagedStyle(ele, 'color', util.toColorString(this.palette.codeText));
                }
                return;
            }

            if (!this.isInlineDisplay(style) && !this.hasBackgroundImage(style) && normalizedBg && !this.shouldSkipNestedLightBackground(ele, style, normalizedBg)) {
                let targetBg = this.getTargetBg(normalizedBg);
                if (targetBg) {
                    appliedTargetBg = targetBg;
                    util.setManagedStyle(ele, 'background-color', util.toColorString(targetBg));
                }
            }

            let effectiveBg = this.getEffectiveBackground(ele, appliedTargetBg || this.palette.bg);
            if (textColor && util.getLuminance(textColor) < 0.42 && util.getLuminance(effectiveBg) < 0.58) {
                let nextColor = tagName === 'A' ? this.palette.link : this.palette.text;
                util.setManagedStyle(ele, 'color', util.toColorString(nextColor));
                if (/^(INPUT|TEXTAREA)$/i.test(tagName)) {
                    util.setManagedStyle(ele, 'caret-color', util.toColorString(this.palette.text));
                }
            }

            if (tagName === 'SVG' && textColor && util.getLuminance(textColor) < 0.42 && util.getLuminance(effectiveBg) < 0.58) {
                util.setManagedStyle(ele, 'fill', util.toColorString(this.palette.text));
                util.setManagedStyle(ele, 'stroke', util.toColorString(this.palette.text));
            }

            if (this.hasVisibleBorder(style) && borderColor) {
                let mixedBorder = this.normalizeBgColor(borderColor);
                if (mixedBorder && util.getLuminance(mixedBorder) > 0.6) {
                    util.setManagedStyle(ele, 'border-color', util.toColorString(this.palette.border));
                }
            }
        },

        processTree(root) {
            if (!root) return;
            if (root.nodeType === 1) this.processElement(root);
            if (!root.querySelectorAll) return;
            root.querySelectorAll('*').forEach((ele) => {
                this.processElement(ele);
            });
        },

        scheduleScan(root = document.documentElement) {
            this.pendingNodes.add(root);
            if (this.scanTimer) return;
            this.scanTimer = window.setTimeout(() => {
                let nodes = Array.from(this.pendingNodes);
                this.pendingNodes.clear();
                this.scanTimer = null;
                nodes.forEach((node) => this.processTree(node));
            }, 120);
        },

        watchDomChanges() {
            if (this.observer) return;
            this.observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList') {
                        mutation.addedNodes.forEach((node) => {
                            if (node.nodeType === 1) this.scheduleScan(node);
                        });
                    }
                    if (mutation.type === 'attributes' && mutation.target) {
                        this.scheduleScan(mutation.target);
                    }
                });
            });
            this.observer.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        },

        stopWatchingDomChanges() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
            if (this.scanTimer) {
                window.clearTimeout(this.scanTimer);
                this.scanTimer = null;
            }
            this.pendingNodes.clear();
        },

        ensureDarkModeApplied() {
            if (!this.isDarkMode() || this.isInExcludeList() || this.isFullScreen()) return;
            let hasStyle = util.hasElementById('dark-mode-style');
            let needsMatrixSvg = this.isBaiduPage() && !this.isFirefox() && !util.hasElementById('dark-mode-svg');
            if (!hasStyle || needsMatrixSvg) {
                this.enableDarkMode();
            }
        },

        enableDarkMode() {
            if (this.isFullScreen()) return;
            if (this.isBaiduPage()) {
                !this.isFirefox() && this.createDarkFilter();
                this.createMatrixDarkStyle();
                document.documentElement.classList.add('darkmode-active', 'darkmode-matrix');
                util.addThemeColor('#131313');
                return;
            }
            this.createDarkStyle();
            document.documentElement.classList.add('darkmode-active');
            this.watchDomChanges();
            this.scheduleScan(document.documentElement);
            util.addThemeColor('#131313');
        },

        disableDarkMode() {
            util.removeElementById('dark-mode-svg');
            util.removeElementById('dark-mode-style');
            document.documentElement.classList.remove('darkmode-active', 'darkmode-matrix');
            this.stopWatchingDomChanges();
            util.resetManagedStyles();
            util.addThemeColor(util.getValue('origin_theme_color'));
        },

        addButton() {
            if (this.isTopWindow()) {
                let buttonSize = util.getValue('button_size');
                let buttonPosition = util.getValue('button_position');
                let svgSize = parseInt(buttonSize * 0.6);
                let buttonWidth = +buttonSize + 2;
                let html = `<div class="no-print" id="darkmode-container" style="position: fixed; ${buttonPosition}: -${buttonWidth / 2}px; bottom: 25px; cursor: pointer; z-index: 2147483647; user-select: none; display: flex; flex-direction: column; gap: 8px;"><div id="imagemode-button" style="width: ${buttonSize}px;height: ${buttonSize}px;background: #fff;border:1px solid #f6f6f6;display: flex;align-items: center;justify-content: center;border-radius: 50%;position: relative;"><svg fill="#009fe8" id="svg-image-on" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M128 192a64 64 0 0 1 64-64h640a64 64 0 0 1 64 64v512a64 64 0 0 1-64 64H192a64 64 0 0 1-64-64V192zm128 64a64 64 0 1 0 0 128 64 64 0 0 0 0-128zm576 416L608 448 384 672h448zm-576 0 160-192 128 128 64-64 128 128H256z"></path></svg><svg fill="#009fe8" id="svg-image-off" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M170.667 149.333 874.667 853.333l-45.334 45.334-112-112H192a64 64 0 0 1-64-64V210.667l-42.667-42.667 45.334-45.334zM232.533 256H192v466.667h466.667v-40.533L504.533 528 326.4 706.133a32 32 0 0 1-45.227 0L232.533 657.493V256zm514.134 0H533.333l-64-64h277.334a64 64 0 0 1 64 64v277.333l-64-64V256zM320 320a64 64 0 1 1 90.496 90.496A64 64 0 0 1 320 320z"></path><path d="m640 533.333 64 64 106.667 106.667 42.666 42.667-45.333 45.333-42.667-42.667L658.667 642.667l-64-64-320-320-42.667-42.667 45.334-45.333L320 213.333l320 320z"></path></svg><span id="imagemode-badge" style="position: absolute; right: -1px; bottom: -1px; min-width: 14px; height: 14px; padding: 0 2px; border-radius: 999px; background: #009fe8; color: #fff; font-size: 9px; line-height: 14px; text-align: center; font-family: sans-serif;">V</span></div><div id="videomode-button" style="width: ${buttonSize}px;height: ${buttonSize}px;background: #fff;border:1px solid #f6f6f6;display: flex;align-items: center;justify-content: center;border-radius: 50%;position: relative;"><svg fill="#009fe8" id="svg-video-on" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M160 224a64 64 0 0 1 64-64h384a64 64 0 0 1 64 64v80l128-80a64 64 0 0 1 96 54.4v467.2a64 64 0 0 1-96 54.4l-128-80v80a64 64 0 0 1-64 64H224a64 64 0 0 1-64-64V224zm128 64v448h256V288H288zm384 101.6v244.8l96 60V329.6l-96 60z"></path></svg><svg fill="#009fe8" id="svg-video-off" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M170.667 149.333 874.667 853.333l-45.334 45.334L736 805.333H224a64 64 0 0 1-64-64V282.667l-74.667-74.667 45.334-45.333zM288 352v325.333h320L288 352zm512 168.533V329.6l-85.333 53.333 85.333 85.333zm-192-360.533a64 64 0 0 1 64 64v80l128-80a64 64 0 0 1 96 54.4v250.667l-128-128V329.6l-96 60V288H448l-128-128h288z"></path></svg><span id="videomode-badge" style="position: absolute; right: -1px; bottom: -1px; min-width: 14px; height: 14px; padding: 0 2px; border-radius: 999px; background: #009fe8; color: #fff; font-size: 9px; line-height: 14px; text-align: center; font-family: sans-serif;">V</span></div><div id="darkmode-button" style="width: ${buttonSize}px;height: ${buttonSize}px;background: #fff;border:1px solid #f6f6f6;display: flex;align-items: center;justify-content: center;border-radius: 50%;position: relative;"><svg fill="#009fe8" id="svg-light" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;${!this.isDarkMode() ? 'transform: scale(0);opacity: 0;' : ''}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M587.264 104.96c33.28 57.856 52.224 124.928 52.224 196.608 0 218.112-176.128 394.752-393.728 394.752-29.696 0-58.368-3.584-86.528-9.728C223.744 832.512 369.152 934.4 538.624 934.4c229.376 0 414.72-186.368 414.72-416.256 1.024-212.992-159.744-389.12-366.08-413.184z"></path><path d="M340.48 567.808l-23.552-70.144-70.144-23.552 70.144-23.552 23.552-70.144 23.552 70.144 70.144 23.552-70.144 23.552-23.552 70.144zM168.96 361.472l-30.208-91.136-91.648-30.208 91.136-30.208 30.72-91.648 30.208 91.136 91.136 30.208-91.136 30.208-30.208 91.648z"></path></svg><svg fill="#009fe8" id="svg-dark" style="width: ${svgSize}px;height: ${svgSize}px;margin: 0;padding: 0;transition: transform 0.3s, opacity 0.3s;position: absolute;${this.isDarkMode() ? 'transform: scale(0);opacity: 0;' : ''}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M234.24 512a277.76 277.76 0 1 0 555.52 0 277.76 277.76 0 1 0-555.52 0zM512 187.733a42.667 42.667 0 0 1-42.667-42.666v-102.4a42.667 42.667 0 0 1 85.334 0v102.826A42.667 42.667 0 0 1 512 187.733zm-258.987 107.52a42.667 42.667 0 0 1-29.866-12.373l-72.96-73.387a42.667 42.667 0 0 1 59.306-59.306l73.387 72.96a42.667 42.667 0 0 1 0 59.733 42.667 42.667 0 0 1-29.867 12.373zm-107.52 259.414H42.667a42.667 42.667 0 0 1 0-85.334h102.826a42.667 42.667 0 0 1 0 85.334zm34.134 331.946a42.667 42.667 0 0 1-29.44-72.106l72.96-73.387a42.667 42.667 0 0 1 59.733 59.733l-73.387 73.387a42.667 42.667 0 0 1-29.866 12.373zM512 1024a42.667 42.667 0 0 1-42.667-42.667V878.507a42.667 42.667 0 0 1 85.334 0v102.826A42.667 42.667 0 0 1 512 1024zm332.373-137.387a42.667 42.667 0 0 1-29.866-12.373l-73.387-73.387a42.667 42.667 0 0 1 0-59.733 42.667 42.667 0 0 1 59.733 0l72.96 73.387a42.667 42.667 0 0 1-29.44 72.106zm136.96-331.946H878.507a42.667 42.667 0 1 1 0-85.334h102.826a42.667 42.667 0 0 1 0 85.334zM770.987 295.253a42.667 42.667 0 0 1-29.867-12.373 42.667 42.667 0 0 1 0-59.733l73.387-72.96a42.667 42.667 0 1 1 59.306 59.306l-72.96 73.387a42.667 42.667 0 0 1-29.866 12.373z"></path></svg></div></div>`;

                document.body.insertAdjacentHTML('beforeend', html);

                let containerDOM = document.getElementById('darkmode-container');
                let imageButtonDOM = document.getElementById('imagemode-button');
                let videoButtonDOM = document.getElementById('videomode-button');
                let buttonDOM = document.getElementById('darkmode-button');
                let lightDOM = document.getElementById('svg-light');
                let darkDOM = document.getElementById('svg-dark');
                this.updateImageModeButton();
                this.updateVideoModeButton();

                util.hover(containerDOM, () => {
                    containerDOM.style[buttonPosition] = '0px';
                    containerDOM.style.transition = `${buttonPosition} 0.3s`
                }, () => {
                    containerDOM.style[buttonPosition] = `-${buttonWidth / 2}px`;
                    containerDOM.style.transition = `${buttonPosition} 0.3s`
                });

                imageButtonDOM.addEventListener("click", () => {
                    this.cycleImageMode();
                });

                videoButtonDOM.addEventListener("click", () => {
                    this.cycleVideoMode();
                });

                buttonDOM.addEventListener("click", () => {
                    if (this.isDarkMode()) { //黑暗模式变为正常模式
                        lightDOM.style.transform = 'scale(0)';
                        lightDOM.style.opacity = '0';
                        darkDOM.style.transform = 'scale(1)';
                        darkDOM.style.opacity = '1';
                        util.setValue('dark_mode', 'light');
                        this.disableDarkMode();
                    } else {
                        lightDOM.style.transform = 'scale(1)';
                        lightDOM.style.opacity = '1';
                        darkDOM.style.transform = 'scale(0)';
                        darkDOM.style.opacity = '0';
                        util.setValue('dark_mode', 'dark');
                        this.enableDarkMode();
                    }
                });
            }
        },

        registerMenuCommand() {
            if (this.isTopWindow()) {
                let whiteList = util.getValue('exclude_list');
                let host = location.host;
                if (whiteList.includes(host)) {
                    GM_registerMenuCommand('💡 当前网站：❌', () => {
                        let index = whiteList.indexOf(host);
                        whiteList.splice(index, 1);
                        util.setValue('exclude_list', whiteList);
                        history.go(0);
                    });
                } else {
                    GM_registerMenuCommand('💡 当前网站：✔️', () => {
                        whiteList.push(host);
                        util.setValue('exclude_list', Array.from(new Set(whiteList)));
                        history.go(0);
                    });
                }

                GM_registerMenuCommand('⚙️ 设置', () => {
                    let style = `
                                .darkmode-popup { font-size: 14px !important; }
                                .darkmode-center { display: flex;align-items: center; }
                                .darkmode-setting-label { display: flex;align-items: center;justify-content: space-between;padding-top: 15px; }
                                .darkmode-setting-label-col { display: flex;align-items: flex-start;;padding-top: 15px;flex-direction:column }
                                .darkmode-setting-radio { width: 16px;height: 16px; }
                                .darkmode-setting-textarea { width: 100%; margin: 14px 0 0; height: 100px; resize: none; border: 1px solid #bbb; box-sizing: border-box; padding: 5px 10px; border-radius: 5px; color: #666; line-height: 1.2; }
                                .darkmode-setting-input { border: 1px solid #bbb; box-sizing: border-box; padding: 5px 10px; border-radius: 5px; width: 100px}
                            `;
                    util.addStyle('darkmode-style', 'style', style);
                    util.addStyle('swal-pub-style', 'style', GM_getResourceText('swalStyle'));
                    let excludeListStr = util.getValue('exclude_list').join('\n');

                    let dom = `<div style="font-size: 1em;">
                              <label class="darkmode-setting-label">按钮位置 <div id="S-Dark-Position" class="darkmode-center"><input type="radio" name="buttonPosition" ${util.getValue('button_position') === 'left' ? 'checked' : ''} class="darkmode-setting-radio" value="left">左 <input type="radio" name="buttonPosition" style="margin-left: 30px;" ${util.getValue('button_position') === 'right' ? 'checked' : ''} class="darkmode-setting-radio" value="right">右</div></label>
                              <label class="darkmode-setting-label"><span style="text-align: left;">按钮大小（默认：30）<small id="currentSize">当前：${util.getValue('button_size')}</small></span>
                              <input id="S-Dark-Size" type="range" class="darkmode-setting-range" min="20" max="50" step="2" value="${util.getValue('button_size')}">
                              </label>
                              <label class="darkmode-setting-label-col">排除下列网址 <textarea placeholder="列表中的域名将不开启夜间模式，一行一个，例如：v.youku.com" id="S-Dark-Exclude" class="darkmode-setting-textarea">${excludeListStr}</textarea></label>
                            </div>`;
                    Swal.fire({
                        title: '夜间模式配置',
                        html: dom,
                        icon: 'info',
                        showCloseButton: true,
                        confirmButtonText: '保存',
                        footer: '<div style="text-align: center;font-size: 1em;">点击查看 <a href="https://www.youxiaohou.com/tool/install-darkmode.html" target="_blank">使用说明</a>，助手免费开源，Powered by <a href="https://www.youxiaohou.com">油小猴</a></div>',
                        customClass: {
                            popup: 'darkmode-popup',
                        },
                    }).then((res) => {
                        res.isConfirmed && history.go(0);
                    });

                    document.getElementById('S-Dark-Position').addEventListener('click', (e) => {
                        e.target.tagName === "INPUT" && util.setValue('button_position', e.target.value);
                    });
                    document.getElementById('S-Dark-Size').addEventListener('change', (e) => {
                        util.setValue('button_size', e.currentTarget.value);
                        document.getElementById('currentSize').innerText = '当前：' + e.currentTarget.value;
                    });
                    document.getElementById('S-Dark-Exclude').addEventListener('change', (e) => {
                        util.setValue('exclude_list', Array.from(new Set(e.currentTarget.value.split('\n').filter(Boolean))));
                    });
                });
            }
        },

        isTopWindow() {
            return window.self === window.top;
        },

        addListener() {
            document.addEventListener("fullscreenchange", (e) => {
                if (this.isFullScreen()) {
                    //进入全屏
                    this.disableDarkMode();
                } else {
                    //退出全屏
                    this.isDarkMode() && this.enableDarkMode();
                }
            });
            window.addEventListener('pageshow', () => {
                this.ensureDarkModeApplied();
            });
            window.addEventListener('load', () => {
                this.ensureDarkModeApplied();
            });
            document.addEventListener('readystatechange', () => {
                if (document.readyState === 'interactive' || document.readyState === 'complete') {
                    this.ensureDarkModeApplied();
                }
            });
        },

        isDarkMode() {
            return util.getValue('dark_mode') === 'dark';
        },

        isInExcludeList() {
            return util.getValue('exclude_list').includes(location.host);
        },

        isFullScreen() {
            return document.fullscreenElement;
        },

        isFirefox() {
            return /Firefox/i.test(navigator.userAgent);
        },

        firstEnableDarkMode() {
            if (document.head) {
                this.applyImageMode();
                this.applyVideoMode();
                this.isDarkMode() && this.enableDarkMode();
            } else {
                const headObserver = new MutationObserver(() => {
                    if (document.head) {
                        headObserver.disconnect();
                        this.applyImageMode();
                        this.applyVideoMode();
                        this.isDarkMode() && this.enableDarkMode();
                    }
                });
                headObserver.observe(document.documentElement || document, {childList: true, subtree: true});
            }

            if (document.body) {
                this.addButton();
            } else {
                const bodyObserver = new MutationObserver(() => {
                    if (document.body) {
                        bodyObserver.disconnect();
                        this.addButton();
                    }
                });
                bodyObserver.observe(document, {childList: true, subtree: true});
            }

            [120, 400, 1000, 2200].forEach((delay) => {
                window.setTimeout(() => {
                    this.ensureDarkModeApplied();
                }, delay);
            });
        },

        init() {
            this.initValue();
            this.setThemeColor();
            this.registerMenuCommand();
            if (this.isInExcludeList()) return;
            this.addListener();
            this.firstEnableDarkMode();
        }
    };
    main.init();
})();
