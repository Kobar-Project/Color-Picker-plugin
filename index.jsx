const React = window.React;
const { useState, useRef, useEffect } = React;

function hexToHSL(hex) {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;

    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function getContrastColor(hex) {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    let yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#000000' : '#FFFFFF';
}

function hsvToHex(h, s, v) {
    s /= 100;
    v /= 100;
    let i = Math.floor(h / 60);
    let f = h / 60 - i;
    let p = v * (1 - s);
    let q = v * (1 - f * s);
    let t = v * (1 - (1 - f) * s);
    let r = 0, g = 0, b = 0;
    switch (i % 6) {
        case 0: r = v, g = t, b = p; break;
        case 1: r = q, g = v, b = p; break;
        case 2: r = p, g = v, b = t; break;
        case 3: r = p, g = q, b = v; break;
        case 4: r = t, g = p, b = v; break;
        case 5: r = v, g = p, b = q; break;
    }
    const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsv(hex) {
    let hexStr = hex;
    if (hexStr.length === 4) {
        hexStr = '#' + hexStr[1] + hexStr[1] + hexStr[2] + hexStr[2] + hexStr[3] + hexStr[3];
    } else if (hexStr.length !== 7) {
        return [0, 0, 100];
    }
    let r = parseInt(hexStr.slice(1, 3), 16) / 255;
    let g = parseInt(hexStr.slice(3, 5), 16) / 255;
    let b = parseInt(hexStr.slice(5, 7), 16) / 255;
    
    if (isNaN(r)) r = 0;
    if (isNaN(g)) g = 0;
    if (isNaN(b)) b = 0;

    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, v = max;
    let d = max - min;
    s = max === 0 ? 0 : d / max;

    if (max !== min) {
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    } else {
        h = 0;
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(v * 100)];
}

const pluginTranslations = {
    en: {
        colorPicker: "Color picker",
        pickColor: "Pick color from screen",
        copyAll: "Copy all",
        analogous: "Analogous",
        complementary: "Complementary",
        splitComplementary: "Split Complementary",
        triadic: "Triadic",
        tetradic: "Tetradic",
        createNewPalette: "New palette",
        noPalettes: "No palettes created yet.",
        clickToEdit: "Click to edit with custom wheel",
        clickToCopy: "Click to copy",
        noEyeDropper: "Your browser does not support the EyeDropper API",
        newPalette: "New palette",
        tabPick: "Pick",
        tabHarmonies: "Harmonies",
        tabPalettes: "Palettes",
        copy: "Copy",
        copied: "Copied",
        editing: "Editing {name}",
        done: "Done",
        duplicatePalette: "Duplicate palette",
        deletePalette: "Delete palette",
        paletteName: "Palette name"
    },
    tr: {
        colorPicker: "Renk seçici",
        pickColor: "Ekrandan renk seç",
        copyAll: "Tümünü kopyala",
        analogous: "Benzer",
        complementary: "Tamamlayıcı",
        splitComplementary: "Bölünmüş Tamamlayıcı",
        triadic: "Üçlü",
        tetradic: "Dörtlü",
        createNewPalette: "Yeni palet",
        noPalettes: "Henüz palet oluşturulmadı.",
        clickToEdit: "Özel tekerlek ile düzenlemek için tıklayın",
        clickToCopy: "Kopyalamak için tıklayın",
        noEyeDropper: "Tarayıcınız EyeDropper API'yi desteklemiyor",
        newPalette: "Yeni palet",
        tabPick: "Seç",
        tabHarmonies: "Uyumlar",
        tabPalettes: "Paletler",
        copy: "Kopyala",
        copied: "Kopyalandı",
        editing: "Düzenleniyor: {name}",
        done: "Bitti",
        duplicatePalette: "Paleti çoğalt",
        deletePalette: "Paleti sil",
        paletteName: "Palet adı"
    },
    de: {
        colorPicker: "Farbauswahl",
        pickColor: "Farbe vom Bildschirm wählen",
        copyAll: "Alles kopieren",
        analogous: "Analog",
        complementary: "Komplementär",
        splitComplementary: "Teilkomplementär",
        triadic: "Triadisch",
        tetradic: "Tetradisch",
        createNewPalette: "Neue Palette erstellen",
        noPalettes: "Noch keine Paletten erstellt.",
        clickToEdit: "Klicken, um mit benutzerdefiniertem Rad zu bearbeiten",
        clickToCopy: "Klicken zum Kopieren",
        noEyeDropper: "Ihr Browser unterstützt die EyeDropper-API nicht",
        newPalette: "Neue Palette",
        tabPick: "Wählen",
        tabHarmonies: "Harmonien",
        tabPalettes: "Paletten",
        copy: "Kopieren",
        copied: "Kopiert",
        editing: "Bearbeiten: {name}",
        done: "Fertig",
        duplicatePalette: "Palette duplizieren",
        deletePalette: "Palette löschen",
        paletteName: "Palettenname"
    },
    ar: {
        colorPicker: "منتقي الألوان",
        pickColor: "اختر لوناً من الشاشة",
        copyAll: "نسخ الكل",
        analogous: "مماثل",
        complementary: "مكمل",
        splitComplementary: "مكمل منقسم",
        triadic: "ثلاثي",
        tetradic: "رباعي",
        createNewPalette: "إنشاء لوحة ألوان جديدة",
        noPalettes: "لم يتم إنشاء لوحات ألوان بعد.",
        clickToEdit: "انقر للتحرير بعجلة مخصصة",
        clickToCopy: "انقر للنسخ",
        noEyeDropper: "متصفحك لا يدعم واجهة برمجة تطبيقات EyeDropper",
        newPalette: "لوحة ألوان جديدة",
        tabPick: "اختيار",
        tabHarmonies: "التناسق",
        tabPalettes: "اللوحات",
        copy: "نسخ",
        copied: "تم النسخ",
        editing: "تعديل: {name}",
        done: "تم",
        duplicatePalette: "تكرار اللوحة",
        deletePalette: "حذف اللوحة",
        paletteName: "اسم اللوحة"
    },
    zh: {
        colorPicker: "拾色器",
        pickColor: "从屏幕上选择颜色",
        copyAll: "全部复制",
        analogous: "相似色",
        complementary: "互补色",
        splitComplementary: "分裂互补色",
        triadic: "三角色",
        tetradic: "四角色",
        createNewPalette: "创建新调色板",
        noPalettes: "尚未创建调色板。",
        clickToEdit: "点击使用自定义色轮编辑",
        clickToCopy: "点击复制",
        noEyeDropper: "您的浏览器不支持 EyeDropper API",
        newPalette: "新调色板",
        tabPick: "选取",
        tabHarmonies: "配色",
        tabPalettes: "调色板",
        copy: "复制",
        copied: "已复制",
        editing: "正在编辑：{name}",
        done: "完成",
        duplicatePalette: "复制调色板",
        deletePalette: "删除调色板",
        paletteName: "调色板名称"
    },
    fr: {
        colorPicker: "Sélecteur de couleurs",
        pickColor: "Choisir une couleur sur l'écran",
        copyAll: "Tout copier",
        analogous: "Analogue",
        complementary: "Complémentaire",
        splitComplementary: "Complémentaire partagé",
        triadic: "Triadique",
        tetradic: "Tétradique",
        createNewPalette: "Créer une nouvelle palette",
        noPalettes: "Aucune palette créée pour le moment.",
        clickToEdit: "Cliquez pour éditer avec la roue personnalisée",
        clickToCopy: "Cliquez pour copier",
        noEyeDropper: "Votre navigateur ne prend pas en charge l'API EyeDropper",
        newPalette: "Nouvelle palette",
        tabPick: "Choisir",
        tabHarmonies: "Harmonies",
        tabPalettes: "Palettes",
        copy: "Copier",
        copied: "Copié",
        editing: "Modification : {name}",
        done: "Terminé",
        duplicatePalette: "Dupliquer la palette",
        deletePalette: "Supprimer la palette",
        paletteName: "Nom de la palette"
    },
    hi: {
        colorPicker: "कलर पिकर",
        pickColor: "स्क्रीन से रंग चुनें",
        copyAll: "सभी कॉपी करें",
        analogous: "अनुरूप",
        complementary: "पूरक",
        splitComplementary: "विभाजित पूरक",
        triadic: "त्रिकोणीय",
        tetradic: "चतुष्कोणीय",
        createNewPalette: "नया पैलेट बनाएं",
        noPalettes: "अभी तक कोई पैलेट नहीं बनाया गया।",
        clickToEdit: "कस्टम व्हील के साथ संपादित करने के लिए क्लिक करें",
        clickToCopy: "कॉपी करने के लिए क्लिक करें",
        noEyeDropper: "आपका ब्राउज़र EyeDropper API का समर्थन नहीं करता है",
        newPalette: "नया पैलेट",
        tabPick: "चुनें",
        tabHarmonies: "मेल",
        tabPalettes: "पैलेट",
        copy: "कॉपी करें",
        copied: "कॉपी हो गया",
        editing: "संपादन: {name}",
        done: "हो गया",
        duplicatePalette: "पैलेट की प्रति बनाएँ",
        deletePalette: "पैलेट हटाएँ",
        paletteName: "पैलेट का नाम"
    },
    es: {
        colorPicker: "Selector de colores",
        pickColor: "Elegir color de la pantalla",
        copyAll: "Copiar todo",
        analogous: "Análogo",
        complementary: "Complementario",
        splitComplementary: "Complementario dividido",
        triadic: "Triádico",
        tetradic: "Tetrádico",
        createNewPalette: "Crear nueva paleta",
        noPalettes: "Aún no se han creado paletas.",
        clickToEdit: "Haz clic para editar con rueda personalizada",
        clickToCopy: "Haz clic para copiar",
        noEyeDropper: "Tu navegador no soporta la API EyeDropper",
        newPalette: "Nueva paleta",
        tabPick: "Elegir",
        tabHarmonies: "Armonías",
        tabPalettes: "Paletas",
        copy: "Copiar",
        copied: "Copiado",
        editing: "Editando: {name}",
        done: "Listo",
        duplicatePalette: "Duplicar paleta",
        deletePalette: "Eliminar paleta",
        paletteName: "Nombre de la paleta"
    },
    ja: {
        colorPicker: "カラーピッカー",
        pickColor: "画面から色を選択",
        copyAll: "すべてコピー",
        analogous: "類似色",
        complementary: "補色",
        splitComplementary: "分裂補色",
        triadic: "トライアド",
        tetradic: "テトラード",
        createNewPalette: "新しいパレットを作成",
        noPalettes: "パレットはまだ作成されていません。",
        clickToEdit: "カスタムホイールで編集するにはクリック",
        clickToCopy: "クリックしてコピー",
        noEyeDropper: "お使いのブラウザはEyeDropper APIをサポートしていません",
        newPalette: "新しいパレット",
        tabPick: "選択",
        tabHarmonies: "配色",
        tabPalettes: "パレット",
        copy: "コピー",
        copied: "コピーしました",
        editing: "編集中：{name}",
        done: "完了",
        duplicatePalette: "パレットを複製",
        deletePalette: "パレットを削除",
        paletteName: "パレット名"
    },
    ru: {
        colorPicker: "Выбор цвета",
        pickColor: "Выбрать цвет с экрана",
        copyAll: "Копировать всё",
        analogous: "Аналогичный",
        complementary: "Комплементарный",
        splitComplementary: "Раздельно-комплементарный",
        triadic: "Триадный",
        tetradic: "Тетрадный",
        createNewPalette: "Создать новую палитру",
        noPalettes: "Палитры еще не созданы.",
        clickToEdit: "Нажмите, чтобы изменить с помощью колеса",
        clickToCopy: "Нажмите, чтобы скопировать",
        noEyeDropper: "Ваш браузер не поддерживает API EyeDropper",
        newPalette: "Новая палитра",
        tabPick: "Выбор",
        tabHarmonies: "Гармонии",
        tabPalettes: "Палитры",
        copy: "Копировать",
        copied: "Скопировано",
        editing: "Правка: {name}",
        done: "Готово",
        duplicatePalette: "Дублировать палитру",
        deletePalette: "Удалить палитру",
        paletteName: "Название палитры"
    }
};

const ICON_FONT = "'Material Symbols Rounded', 'Material Symbols Outlined'";
const iconStyle = (fill, size) => ({
    fontFamily: ICON_FONT,
    fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400`,
    fontSize: size
});
const MONO_FONT = "ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace";

const COLOR_BTN_ID = 'kobar-colorpicker-plugin-btn';
const COLOR_KEY = 'kobar-plugin-colorpicker-color';
const COLOR_TILE_LABELS = {
    en: { none: 'Color picker', last: 'Color picker — last color {hex}', close: 'Close' },
    tr: { none: 'Renk seçici', last: 'Renk seçici — son renk {hex}', close: 'Kapat' },
    de: { none: 'Farbauswahl', last: 'Farbauswahl — letzte Farbe {hex}', close: 'Schließen' },
    fr: { none: 'Sélecteur de couleur', last: 'Sélecteur de couleur — dernière couleur {hex}', close: 'Fermer' },
    es: { none: 'Selector de color', last: 'Selector de color — último color {hex}', close: 'Cerrar' },
    ru: { none: 'Выбор цвета', last: 'Выбор цвета — последний цвет {hex}', close: 'Закрыть' },
    ja: { none: 'カラーピッカー', last: 'カラーピッカー — 最後の色 {hex}', close: '閉じる' },
    zh: { none: '取色器', last: '取色器 — 最近颜色 {hex}', close: '关闭' },
    ar: { none: 'منتقي الألوان', last: 'منتقي الألوان — آخر لون {hex}', close: 'إغلاق' },
    hi: { none: 'रंग चयनकर्ता', last: 'रंग चयनकर्ता — अंतिम रंग {hex}', close: 'बंद करें' }
};
const barExt = () => {
    const ext = window.KoBarExtensions;
    return typeof ext?.setBarItemState === 'function' ? ext : null;
};
let barLocale = null;
let lastPickedColor = null;
const isHexColor = (v) => typeof v === 'string' && /^#[0-9A-Fa-f]{6}$/.test(v);
const colorLabels = () => {
    const lang = barLocale || window.useAppStore?.getState?.().language || 'en';
    return COLOR_TILE_LABELS[lang] || COLOR_TILE_LABELS.en;
};
// Presentation only: label always, the colour (via the custom tile) only once one was picked.
const publishColorTile = (hex) => {
    const ext = barExt();
    if (!ext) return;
    try {
        const L = colorLabels();
        if (isHexColor(hex)) {
            lastPickedColor = hex.toUpperCase();
            ext.setBarItemState(COLOR_BTN_ID, { label: L.last.replace('{hex}', lastPickedColor) });
        } else {
            ext.setBarItemState(COLOR_BTN_ID, { label: L.none });
        }
    } catch (e) { /* ignore */ }
};
const readSavedColor = () => {
    try {
        const v = localStorage.getItem(COLOR_KEY);
        return isHexColor(v) ? v : null;
    } catch (e) { return null; }
};

const KBP_CSS = `
.kbp-shell{position:absolute;overflow:hidden;display:flex;flex-direction:column;padding:20px;box-sizing:border-box;font-family:var(--kb-font,inherit)}
.kbp-shell button{cursor:pointer;border:0;font-family:inherit}
.kbp-shell button:focus-visible,.kbp-shell input:focus-visible{outline:2px solid var(--kb-accent,#8b9cff);outline-offset:2px}
.kbp-icon{font-family:'Material Symbols Rounded','Material Symbols Outlined';font-variation-settings:'FILL' 0,'wght' 400;font-weight:400;line-height:1;flex:none}
.kbp-icon--fill{font-variation-settings:'FILL' 1,'wght' 400}
.kbp-head{display:flex;align-items:center;gap:12px;margin-bottom:16px;flex:none}
.kbp-hicon{width:44px;height:44px;border-radius:15px;display:flex;align-items:center;justify-content:center;flex:none;background:var(--kb-bg-container,var(--theme-accent-glow,rgba(99,102,241,.18)));color:var(--kb-on-container,var(--kb-accent,#8b9cff))}
.kbp-title{flex:1;min-width:0;font-family:var(--kb-font-display,inherit);font-size:19px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kbp-circle{width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;flex:none;background:var(--kb-bg-inset,rgba(255,255,255,.06));color:var(--kb-fg-1,#f2f3f7)}
.kbp-circle--accent{background:var(--kb-bg-container,var(--theme-accent-glow,rgba(99,102,241,.18)));color:var(--kb-on-container,var(--kb-accent,#8b9cff))}
.kbp-circle--sm{width:32px;height:32px;color:var(--kb-fg-2,#b4b8c6)}
.kbp-circle--danger{color:var(--kb-danger,#ff8a80)}
.kbp-circle:hover,.kbp-cell:hover,.kbp-pal-sw:hover{filter:brightness(1.12)}
.kbp-seg{display:flex;gap:4px;padding:4px;border-radius:999px;margin-bottom:16px;flex:none;background:var(--kb-bg-inset,rgba(255,255,255,.06))}
.kbp-seg button{flex:1;min-width:0;height:36px;border-radius:999px;padding:0 6px;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:transparent;color:var(--kb-fg-2,#b4b8c6)}
.kbp-seg button:hover{color:var(--kb-fg-1,#f2f3f7)}
.kbp-seg button[aria-selected=true]{background:var(--kb-bg-container,var(--theme-accent-glow,rgba(99,102,241,.25)));color:var(--kb-on-container,var(--kb-fg-1,#f2f3f7))}
.kbp-body{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;margin:0 -12px;padding:0 12px}
.kbp-col{display:flex;flex-direction:column;gap:12px}
.kbp-sat{position:relative;height:196px;flex:none;border-radius:20px;cursor:crosshair;touch-action:none}
.kbp-sat-w{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(to right,#fff,transparent)}
.kbp-sat-b{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(to top,#000,transparent)}
.kbp-thumb{position:absolute;width:20px;height:20px;box-sizing:border-box;border:3px solid #fff;border-radius:999px;transform:translate(-50%,50%);pointer-events:none;box-shadow:0 1px 6px rgba(0,0,0,.5)}
.kbp-hue{position:relative;height:16px;flex:none;border-radius:999px;cursor:pointer;margin:4px 0;background:linear-gradient(to right,#ff0000 0%,#ffff00 17%,#00ff00 33%,#00ffff 50%,#0000ff 67%,#ff00ff 83%,#ff0000 100%)}
.kbp-hue-thumb{position:absolute;top:50%;width:22px;height:22px;box-sizing:border-box;border:3px solid #fff;border-radius:999px;background:transparent;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 1px 6px rgba(0,0,0,.5)}
.kbp-card{background:var(--kb-bg-tile,var(--theme-surface,#242833));border-radius:24px;padding:12px}
.kbp-hero{display:flex;align-items:center;gap:12px;background:var(--kb-bg-inset,rgba(255,255,255,.06));padding:8px 8px 8px 8px;border-radius:999px}
.kbp-chip{width:44px;height:44px;border-radius:999px;flex:none;box-sizing:border-box;border:2px solid var(--kb-stroke-control,rgba(255,255,255,.3))}
.kbp-hex{flex:1;min-width:0;height:44px;border:0;outline:none;background:transparent;text-align:left;text-transform:uppercase;color:var(--kb-fg-1,#f2f3f7);font-family:var(--kb-font-display,inherit);font-size:24px;font-weight:600;letter-spacing:.04em;font-variant-numeric:tabular-nums}
.kbp-primary{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;flex:none;border-radius:999px;font-size:15px;font-weight:600;background:var(--kb-accent,var(--theme-primary,#8b9cff));color:var(--kb-on-accent,#101218)}
.kbp-primary:hover{filter:brightness(1.08)}
.kbp-card-head{display:flex;align-items:center;gap:8px;margin-bottom:10px;min-height:32px}
.kbp-card-title{flex:1;min-width:0;font-size:14px;font-weight:600;color:var(--kb-fg-1,#f2f3f7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kbp-text-btn{height:32px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;background:transparent;color:var(--kb-accent-text,var(--kb-accent,#8b9cff));white-space:nowrap}
.kbp-text-btn:hover{background:var(--kb-bg-inset,rgba(255,255,255,.06))}
.kbp-strip{display:flex;gap:2px;border-radius:16px;overflow:hidden}
.kbp-cell{flex:1;min-width:0;height:56px;display:flex;align-items:flex-end;justify-content:center;padding:0 2px 8px;font-family:var(--kb-font,inherit);font-size:11px;font-weight:600;letter-spacing:.02em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden}
.kbp-name{flex:1;min-width:0;height:32px;border:0;outline:none;background:transparent;padding:0 4px;font-size:15px;font-weight:600;color:var(--kb-fg-1,#f2f3f7);font-family:inherit}
.kbp-pal{display:flex;gap:6px}
.kbp-pal-col{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.kbp-pal-sw{width:100%;height:40px;border-radius:14px;box-sizing:border-box;border:2px solid var(--kb-stroke-subtle,rgba(255,255,255,.12))}
.kbp-pal-sw--on{border-color:var(--kb-accent,#8b9cff);box-shadow:0 0 0 2px var(--kb-accent,#8b9cff)}
.kbp-pal-hex{width:100%;min-width:0;box-sizing:border-box;height:24px;border:0;outline:none;border-radius:999px;text-align:center;text-transform:uppercase;background:var(--kb-bg-inset,rgba(255,255,255,.06));color:var(--kb-fg-2,#b4b8c6);font-family:var(--kb-font,inherit);font-size:9px;font-weight:600;font-variant-numeric:tabular-nums;padding:0}
.kbp-edit{display:flex;align-items:center;gap:8px;height:40px;padding:0 6px 0 14px;border-radius:999px;flex:none;background:var(--kb-bg-container,var(--theme-accent-glow,rgba(99,102,241,.25)));color:var(--kb-on-container,var(--kb-fg-1,#f2f3f7))}
.kbp-edit-text{flex:1;min-width:0;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kbp-edit-done{height:28px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;background:var(--kb-bg-shell,#1b1e27);color:var(--kb-fg-1,#f2f3f7)}
.kbp-empty{display:flex;flex-direction:column;align-items:center;gap:12px;padding:36px 0;font-size:14px;color:var(--kb-fg-2,#b4b8c6);text-align:center}
.kbp-empty-ic{width:56px;height:56px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:var(--kb-bg-container,var(--theme-accent-glow,rgba(99,102,241,.18)));color:var(--kb-on-container,var(--kb-accent,#8b9cff))}
.kbp-scroll{scrollbar-width:thin;scrollbar-color:var(--kb-stroke-control,rgba(255,255,255,.2)) transparent}
`;
(function ensureKbpStyle() {
    try {
        if (document.getElementById('kbp-style')) return;
        const el = document.createElement('style');
        el.id = 'kbp-style';
        el.textContent = KBP_CSS;
        document.head.appendChild(el);
    } catch (e) { /* ignore */ }
})();

const ColorPickerPanel = ({ onClose, anchorRect }) => {
    // Use KoBar's global store directly, or fallback to sensible defaults
    const store = window.useAppStore();
    const edgePosition = store.edgePosition || 'right';
    const design = store.design || 'style2';
    const glassOpacity = store.glassOpacity || 50;
    
    const [currentColor, setCurrentColorState] = useState(() => {
        try { return localStorage.getItem('kobar-plugin-colorpicker-color') || '#FF0000'; } catch (e) { return '#FF0000'; }
    });
    const setCurrentColor = (color) => {
        setCurrentColorState(color);
        localStorage.setItem('kobar-plugin-colorpicker-color', color);
        publishColorTile(color);
    };

    const [colorPalettes, setColorPalettesState] = useState(() => {
        try {
            const data = localStorage.getItem('kobar-plugin-colorpicker-palettes');
            return data ? JSON.parse(data) : [];
        } catch (e) { return []; }
    });
    
    const updatePalettes = (newPalettes) => {
        setColorPalettesState(newPalettes);
        localStorage.setItem('kobar-plugin-colorpicker-palettes', JSON.stringify(newPalettes));
    };

    const addPalette = (palette) => updatePalettes([{ ...palette, id: Date.now().toString() }, ...colorPalettes]);
    const updatePalette = (id, updates) => updatePalettes(colorPalettes.map(p => p.id === id ? { ...p, ...updates } : p));
    const deletePalette = (id) => updatePalettes(colorPalettes.filter(p => p.id !== id));
    const duplicatePalette = (id) => {
        const p = colorPalettes.find(x => x.id === id);
        if (p) updatePalettes([{ ...p, id: Date.now().toString(), name: p.name + ' (Copy)' }, ...colorPalettes]);
    };

    const autoCopyColor = true;
    const isCopyPasteEnabled = store.isCopyPasteEnabled;
    const screenBounds = store.screenBounds;
    const isSmartPositioning = store.isPopupSmartPositioning ?? true;
    const isMac = store.isMac;
    const [eyeDropperOffset, setEyeDropperOffset] = useState({ x: 0, y: 0 });
    const orientation = store.orientation || 'vertical';
    const sidebarPosition = store.sidebarPosition;
    const language = store.language || 'en';

    const t = (key) => {
        const langDict = pluginTranslations[language] || pluginTranslations['en'];
        return langDict[key] || pluginTranslations['en'][key] || key;
    };

    const [activeTab, setActiveTab] = useState('wheel');
    const popupRef = useRef(null);
    const [editingPalette, setEditingPalette] = useState(null);
    const [hsv, setHsv] = useState(hexToHsv(currentColor));
    const [isDraggingSat, setIsDraggingSat] = useState(false);
    const [isDraggingHue, setIsDraggingHue] = useState(false);
    const satRectRef = useRef(null);
    const hueRectRef = useRef(null);

    useEffect(() => {
        setHsv(hexToHsv(currentColor));
    }, [currentColor]);

    const handleSatMove = (e) => {
        if (!satRectRef.current) return;
        const rect = satRectRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        
        const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
        
        const newS = Math.round(x * 100);
        const newV = Math.round(y * 100);
        
        setHsv(prev => [prev[0], newS, newV]);
        const newHex = hsvToHex(hsv[0], newS, newV);
        setCurrentColor(newHex);

        if (editingPalette) {
            const palette = colorPalettes.find(p => p.id === editingPalette.id);
            if (palette) {
                const newColors = [...palette.colors];
                newColors[editingPalette.index] = newHex;
                updatePalette(palette.id, { colors: newColors });
            }
        }
    };

    const handleHueMove = (e) => {
        if (!hueRectRef.current) return;
        const rect = hueRectRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        
        const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const newH = Math.round(x * 360);
        
        setHsv(prev => [newH, prev[1], prev[2]]);
        const newHex = hsvToHex(newH, hsv[1], hsv[2]);
        setCurrentColor(newHex);

        if (editingPalette) {
            const palette = colorPalettes.find(p => p.id === editingPalette.id);
            if (palette) {
                const newColors = [...palette.colors];
                newColors[editingPalette.index] = newHex;
                updatePalette(palette.id, { colors: newColors });
            }
        }
    };

    useEffect(() => {
        const handleGlobalMove = (e) => {
            if (isDraggingSat) handleSatMove(e);
            if (isDraggingHue) handleHueMove(e);
        };
        const handleGlobalUp = () => {
            setIsDraggingSat(false);
            setIsDraggingHue(false);
        };

        if (isDraggingSat || isDraggingHue) {
            window.addEventListener('mousemove', handleGlobalMove);
            window.addEventListener('mouseup', handleGlobalUp);
            window.addEventListener('touchmove', handleGlobalMove);
            window.addEventListener('touchend', handleGlobalUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleGlobalMove);
            window.removeEventListener('mouseup', handleGlobalUp);
            window.removeEventListener('touchmove', handleGlobalMove);
            window.removeEventListener('touchend', handleGlobalUp);
        };
    }, [isDraggingSat, isDraggingHue, hsv]);

    const getPopupStyle = () => {
        if (!anchorRect) return { display: 'none' };
        
        const popupHeight = 560;
        const popupWidth = 340;
        const screenHeight = screenBounds?.height ?? 800;
        const screenWidth = screenBounds?.width ?? 1200;
        const offsetTop = sidebarPosition ? sidebarPosition.y : 0;
        const offsetLeft = sidebarPosition ? sidebarPosition.x : 0;

        const style = {
            position: 'absolute',
            zIndex: 99999,
            backgroundColor: 'var(--kb-bg-shell, var(--theme-bg-dark, #1b1e27))',
            border: '1px solid var(--kb-stroke-subtle, var(--theme-border, rgba(255,255,255,0.1)))',
            borderRadius: 32,
            boxShadow: 'var(--kb-shadow-e3, 0 12px 32px rgba(0,0,0,0.45))',
            color: 'var(--kb-fg-1, #f2f3f7)',
            willChange: 'transform, opacity',
            transitionProperty: 'opacity, transform, filter'
        };

        const screenXInViewport = (screenBounds?.x ?? 0) - (window.screenX + eyeDropperOffset.x);
        const screenYInViewport = (screenBounds?.y ?? 0) - (window.screenY + eyeDropperOffset.y);

        if (orientation === "horizontal") {
            let adjustedLeft = (anchorRect.left - offsetLeft) + (anchorRect.width / 2) - (popupWidth / 2);
            const maxLeft = screenXInViewport + (screenWidth - offsetLeft) - popupWidth - 20;
            const minLeft = screenXInViewport - offsetLeft + 20;
            if (adjustedLeft < minLeft) adjustedLeft = minLeft;
            if (adjustedLeft > maxLeft) adjustedLeft = maxLeft;

            if (!isSmartPositioning) {
                style.left = '50%';
                style.transform = 'translateX(-50%)';
            } else {
                style.left = adjustedLeft;
            }

            if (edgePosition === 'top') {
                style.top = '100%';
                style.marginTop = '12px';
            } else {
                style.bottom = '100%';
                style.marginBottom = '12px';
            }
        } else {
            let adjustedTop = (anchorRect.top - offsetTop) - 20 + (anchorRect.height / 2) - (popupHeight / 2);
            const maxTop = screenYInViewport + (screenHeight - offsetTop) - popupHeight - 20;
            const minTop = screenYInViewport - offsetTop + 20;
            if (adjustedTop < minTop) adjustedTop = minTop;
            if (adjustedTop > maxTop) adjustedTop = maxTop;

            if (!isSmartPositioning) {
                style.top = '50%';
                style.transform = 'translateY(-50%)';
            } else {
                style.top = adjustedTop;
            }

            if (edgePosition === 'left') {
                style.left = '100%';
                style.marginLeft = '12px';
            } else {
                style.right = '100%';
                style.marginRight = '12px';
            }
        }
        return style;
    };

    const isSmartRef = useRef(isSmartPositioning);
    useEffect(() => { isSmartRef.current = isSmartPositioning; }, [isSmartPositioning]);

    useEffect(() => {
        const onDrag = (e) => {
            if (!popupRef.current || !anchorRect || !isSmartRef.current) return;
            const newX = e.detail.x;
            const newY = e.detail.y;
            const popupHeight = 560;
            const popupWidth = 340;
            
            const screenXInViewport = (screenBounds?.x ?? 0) - (window.screenX + eyeDropperOffset.x);
            const screenYInViewport = (screenBounds?.y ?? 0) - (window.screenY + eyeDropperOffset.y);

            if (orientation === "horizontal") {
                const screenWidth = screenBounds?.width ?? 1200;
                let adjustedLeft = (anchorRect.left - newX) + (anchorRect.width / 2) - (popupWidth / 2);
                const maxLeft = screenXInViewport + (screenWidth - newX) - popupWidth - 20;
                const minLeft = screenXInViewport - newX + 20;
                if (adjustedLeft < minLeft) adjustedLeft = minLeft;
                if (adjustedLeft > maxLeft) adjustedLeft = maxLeft;
                popupRef.current.style.left = `${adjustedLeft}px`;

            } else {
                const screenHeight = screenBounds?.height ?? 800;
                let adjustedTop = (anchorRect.top - newY) - 20 + (anchorRect.height / 2) - (popupHeight / 2);
                const maxTop = screenYInViewport + (screenHeight - newY) - popupHeight - 20;
                const minTop = screenYInViewport - newY + 20;
                if (adjustedTop < minTop) adjustedTop = minTop;
                if (adjustedTop > maxTop) adjustedTop = maxTop;
                popupRef.current.style.top = `${adjustedTop}px`;
            }
        };
        document.addEventListener('kobar-drag', onDrag);
        return () => document.removeEventListener('kobar-drag', onDrag);
    }, [anchorRect, screenBounds, orientation, eyeDropperOffset]);

    const handleEyeDropper = async () => {
        try {
            if ('EyeDropper' in window) {
                if (window.api?.startEyeDropper) {
                    const offset = await window.api.startEyeDropper();
                    setEyeDropperOffset(offset);
                }
                const eyeDropper = new window.EyeDropper();
                const result = await eyeDropper.open();
                const hex = result.sRGBHex.toUpperCase();
                setCurrentColor(hex);
                copyColor(hex);
            } else {
                alert(t('noEyeDropper'));
            }
        } catch (e) {
            console.log('EyeDropper cancelled or failed', e);
        } finally {
            if (window.api?.stopEyeDropper) {
                await window.api.stopEyeDropper();
            }
            setEyeDropperOffset({ x: 0, y: 0 });
        }
    };

    const copyColor = (hex) => {
        navigator.clipboard.writeText(hex).catch(() => {});
        if (window.api?.writeToClipboard) {
            window.api.writeToClipboard({ type: 'text', content: hex });
        }
    };

    const copyColors = (hexes) => {
        hexes.forEach(hex => {
            if (window.api?.writeToClipboard) {
                window.api.writeToClipboard({ type: 'text', content: hex });
            }
        });
    };

    const generateHarmonies = (hex) => {
        const [h, s, l] = hexToHSL(hex);
        return [
            { name: t('analogous'), colors: [hslToHex((h + 330) % 360, s, l), hex, hslToHex((h + 30) % 360, s, l)] },
            { name: t('complementary'), colors: [hex, hslToHex((h + 180) % 360, s, l)] },
            { name: t('splitComplementary'), colors: [hex, hslToHex((h + 150) % 360, s, l), hslToHex((h + 210) % 360, s, l)] },
            { name: t('triadic'), colors: [hex, hslToHex((h + 120) % 360, s, l), hslToHex((h + 240) % 360, s, l)] },
            { name: t('tetradic'), colors: [hex, hslToHex((h + 90) % 360, s, l), hslToHex((h + 180) % 360, s, l), hslToHex((h + 270) % 360, s, l)] }
        ];
    };

    const [copiedKey, setCopiedKey] = useState(null);
    const copiedTimer = useRef(null);
    useEffect(() => () => { if (copiedTimer.current) clearTimeout(copiedTimer.current); }, []);
    // Presentation only: runs the unchanged copy path, then flashes a "Copied" state for 1.5 s.
    const copyWithFeedback = (hex, key) => {
        copyColor(hex);
        setCopiedKey(key);
        if (copiedTimer.current) clearTimeout(copiedTimer.current);
        copiedTimer.current = setTimeout(() => setCopiedKey(null), 1500);
    };
    const copyAllWithFeedback = (hexes, key) => {
        copyColors(hexes);
        setCopiedKey(key);
        if (copiedTimer.current) clearTimeout(copiedTimer.current);
        copiedTimer.current = setTimeout(() => setCopiedKey(null), 1500);
    };

    const harmonies = generateHarmonies(currentColor);
    const editedPalette = editingPalette ? colorPalettes.find(p => p.id === editingPalette.id) : null;
    const icon = (name, size, fill) => (
        <span className={'kbp-icon' + (fill ? ' kbp-icon--fill' : '')} aria-hidden="true" style={{ fontSize: size }}>{name}</span>
    );

    const renderSwatchStrip = (hexes, keyPrefix) => (
        <div className="kbp-strip">
            {hexes.map((hex, index) => {
                const fg = getContrastColor(hex);
                const key = `${keyPrefix}-${index}`;
                return (
                    <button
                        key={`${hex}-${index}`}
                        onClick={() => copyWithFeedback(hex, key)}
                        className="kbp-cell"
                        style={{ backgroundColor: hex, color: fg === '#000000' ? '#101218' : '#ffffff' }}
                        title={t('clickToCopy')}
                        aria-label={`${t('copy')} ${hex}`}
                    >
                        {copiedKey === key ? t('copied') : hex}
                    </button>
                );
            })}
        </div>
    );

    const tabs = [['wheel', t('tabPick')], ['harmonies', t('tabHarmonies')], ['palettes', t('tabPalettes')]];
    return (
        <div
            ref={popupRef}
            className="kbp-shell pointer-events-auto"
            style={{ ...getPopupStyle(), width: 340, height: 560 }}
        >
            <div className="kbp-head">
                <div className="kbp-hicon">{icon('palette', 24, true)}</div>
                <div className="kbp-title drag-region">{t('colorPicker')}</div>
                <button
                    onClick={handleEyeDropper}
                    className="kbp-circle kbp-circle--accent no-drag-region"
                    title={t('pickColor')}
                    aria-label={t('pickColor')}
                >
                    {icon('colorize', 20)}
                </button>
                <button
                    onClick={onClose}
                    className="kbp-circle no-drag-region"
                    title={colorLabels().close}
                    aria-label={colorLabels().close}
                >
                    {icon('close', 20)}
                </button>
            </div>

            <div className="kbp-seg" role="tablist">
                {tabs.map(([id, text]) => (
                    <button
                        key={id}
                        role="tab"
                        aria-selected={activeTab === id}
                        aria-pressed={activeTab === id}
                        onClick={() => {
                            setActiveTab(id);
                            // Same behaviour as before: choosing the Pick tab by hand ends palette editing.
                            if (id === 'wheel') setEditingPalette(null);
                        }}
                        className="no-drag-region"
                    >
                        {text}
                    </button>
                ))}
            </div>

            <div className="kbp-body kbp-scroll">
                {activeTab === 'wheel' && (
                    <div className="kbp-col">
                        {editingPalette && editedPalette && (
                            <div className="kbp-edit">
                                {icon('edit', 18)}
                                <span className="kbp-edit-text">{t('editing').replace('{name}', editedPalette.name)}</span>
                                <button className="kbp-edit-done no-drag-region" onClick={() => setEditingPalette(null)}>{t('done')}</button>
                            </div>
                        )}
                        <div
                            ref={satRectRef}
                            className="kbp-sat"
                            style={{ backgroundColor: `hsl(${hsv[0]}, 100%, 50%)` }}
                            onMouseDown={(e) => { setIsDraggingSat(true); handleSatMove(e); }}
                            onTouchStart={(e) => { setIsDraggingSat(true); handleSatMove(e); }}
                        >
                            <div className="kbp-sat-w"></div>
                            <div className="kbp-sat-b"></div>
                            <div className="kbp-thumb" style={{ left: `${hsv[1]}%`, bottom: `${hsv[2]}%`, backgroundColor: currentColor }}></div>
                        </div>
                        <div
                            ref={hueRectRef}
                            className="kbp-hue"
                            onMouseDown={(e) => { setIsDraggingHue(true); handleHueMove(e); }}
                            onTouchStart={(e) => { setIsDraggingHue(true); handleHueMove(e); }}
                        >
                            <div className="kbp-hue-thumb" style={{ left: `${(hsv[0] / 360) * 100}%` }}></div>
                        </div>

                        <div className="kbp-card kbp-hero">
                            <div className="kbp-chip" style={{ backgroundColor: currentColor }}></div>
                            <input
                                type="text"
                                aria-label="HEX"
                                className="kbp-hex no-drag-region"
                                value={currentColor}
                                maxLength={7}
                                spellCheck={false}
                                onChange={(e) => setCurrentColor(e.target.value.toUpperCase())}
                            />
                        </div>
                        <button
                            className="kbp-primary no-drag-region"
                            onClick={() => copyWithFeedback(currentColor, 'hero')}
                        >
                            {icon(copiedKey === 'hero' ? 'check' : 'content_copy', 20)}
                            {copiedKey === 'hero' ? t('copied') : t('copy')}
                        </button>
                    </div>
                )}

                {activeTab === 'harmonies' && (
                    <div className="kbp-col">
                        {harmonies.map((harmony, i) => (
                            <div key={i} className="kbp-card">
                                <div className="kbp-card-head">
                                    <span className="kbp-card-title">{harmony.name}</span>
                                    <button className="kbp-text-btn no-drag-region" onClick={() => copyAllWithFeedback(harmony.colors, `all-${i}`)}>
                                        {copiedKey === `all-${i}` ? t('copied') : t('copyAll')}
                                    </button>
                                </div>
                                {renderSwatchStrip(harmony.colors, `h${i}`)}
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'palettes' && (
                    <div className="kbp-col">
                        <button
                            onClick={() => addPalette({ id: Date.now().toString(), name: t('newPalette'), colors: ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'] })}
                            className="kbp-primary no-drag-region"
                        >
                            {icon('add', 20)}
                            {t('createNewPalette')}
                        </button>

                        {colorPalettes.length === 0 ? (
                            <div className="kbp-empty">
                                <div className="kbp-empty-ic">{icon('palette', 28)}</div>
                                <span>{t('noPalettes')}</span>
                            </div>
                        ) : (
                            colorPalettes.map(palette => (
                                <div key={palette.id} className="kbp-card">
                                    <div className="kbp-card-head">
                                        <input
                                            type="text"
                                            className="kbp-name no-drag-region"
                                            aria-label={t('paletteName')}
                                            value={palette.name}
                                            onChange={(e) => updatePalette(palette.id, { name: e.target.value })}
                                        />
                                        <button onClick={() => duplicatePalette(palette.id)} className="kbp-circle kbp-circle--sm no-drag-region" title={t('duplicatePalette')} aria-label={t('duplicatePalette')}>
                                            {icon('content_copy', 18)}
                                        </button>
                                        <button onClick={() => deletePalette(palette.id)} className="kbp-circle kbp-circle--sm kbp-circle--danger no-drag-region" title={t('deletePalette')} aria-label={t('deletePalette')}>
                                            {icon('delete', 18)}
                                        </button>
                                    </div>
                                    <div className="kbp-pal">
                                        {palette.colors.map((hex, index) => {
                                            const selected = editingPalette?.id === palette.id && editingPalette?.index === index;
                                            return (
                                                <div key={index} className="kbp-pal-col">
                                                    <button
                                                        className={'kbp-pal-sw' + (selected ? ' kbp-pal-sw--on' : '')}
                                                        style={{ backgroundColor: hex }}
                                                        onClick={() => {
                                                            setCurrentColor(hex);
                                                            setEditingPalette({ id: palette.id, index });
                                                            setActiveTab('wheel');
                                                        }}
                                                        title={t('clickToEdit')}
                                                        aria-label={`${t('clickToEdit')} ${hex}`}
                                                    ></button>
                                                    <input
                                                        type="text"
                                                        aria-label={hex}
                                                        value={hex}
                                                        onChange={(e) => {
                                                            const newColors = [...palette.colors];
                                                            newColors[index] = e.target.value.toUpperCase();
                                                            updatePalette(palette.id, { colors: newColors });
                                                        }}
                                                        maxLength={7}
                                                        spellCheck={false}
                                                        className="kbp-pal-hex no-drag-region"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

window.KoBarExtensions.registerSidebarButton({
    id: 'kobar-colorpicker-plugin-btn',
    icon: 'palette',
    label: window.useAppStore.getState().t?.('colorPicker') || 'Color Picker',
    tile: {
        template: 'custom',
        sensitive: false,
        // Presentational only: a 28px swatch of the last picked colour (no colour picked yet: palette icon).
        render: () => lastPickedColor
            ? React.createElement('div', {
                style: { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, pointerEvents: 'none' }
            },
                React.createElement('div', {
                    style: { width: 28, height: 28, borderRadius: 999, backgroundColor: lastPickedColor, border: '2px solid var(--kb-stroke-control, rgba(255,255,255,0.3))', boxSizing: 'border-box' }
                }),
                React.createElement('span', {
                    style: { fontSize: 10, fontWeight: 600, lineHeight: '12px', letterSpacing: '0.02em', fontVariantNumeric: 'tabular-nums', color: 'var(--kb-fg-2, #b4b8c6)' }
                }, lastPickedColor))
            : React.createElement('div', {
                style: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', color: 'var(--kb-fg-1, #f2f3f7)' }
            }, React.createElement('span', { className: 'material-symbols-outlined', style: iconStyle(false, 24) }, 'palette'))
    },
    onClick: (e, anchorRect) => {
        const store = window.useAppStore.getState();
        const isOpen = store.activeExtensionPanelId === 'kobar-colorpicker-plugin-panel';
        
        store.closeAllUtilityPopups();
        
        if (!isOpen) {
            window.useAppStore.setState({ 
                activeExtensionPanelId: 'kobar-colorpicker-plugin-panel',
                activeExtensionAnchorRect: anchorRect
            });
        } else {
            window.useAppStore.setState({ 
                activeExtensionPanelId: null,
                activeExtensionAnchorRect: null
            });
        }
    }
});

window.KoBarExtensions.registerPanel('kobar-colorpicker-plugin-panel', {
    id: 'kobar-colorpicker-plugin-panel',
    render: (props) => React.createElement(ColorPickerPanel, {
        onClose: () => window.useAppStore.setState({ activeExtensionPanelId: null }),
        anchorRect: props.anchorRect
    })
});

// Bar tile (new KoBar only): label always; the swatch only appears once a colour was actually picked.
(() => {
    const ext = barExt();
    if (!ext) { return; }
    const saved = readSavedColor();
    if (saved) { lastPickedColor = saved.toUpperCase(); }
    publishColorTile(saved);
    if (typeof ext.onBarItemChange === 'function') {
        try {
            ext.onBarItemChange(COLOR_BTN_ID, (c) => {
                if (c && c.locale && c.locale !== barLocale) {
                    barLocale = c.locale;
                    publishColorTile(lastPickedColor);
                }
            });
        } catch (e) { /* ignore */ }
    }
})();
