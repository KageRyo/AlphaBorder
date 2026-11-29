const LANGS = {
    'zh-TW': {
        thresh: '亮度閾值 (RGB最大值)',
        stroke: '外框寬度 (像素)',
        glow: '發光半徑 (像素)',
        color: '發光顏色',
        dropMain: '【拖曳圖片到此】',
        dropSub: '亮度去背來源（目前支援黑色背景）',
        export: '匯出 PNG',
        language: '語言',
    },
    'en': {
        thresh: 'Luma Threshold (RGB Max)',
        stroke: 'Stroke Width (px)',
        glow: 'Glow Radius (px)',
        color: 'Glow Color',
        dropMain: '[ DRAG IMAGE HERE ]',
        dropSub: 'Luma Keying Source (Black BG)',
        export: 'EXPORT PNG',
        language: 'Language',
    },
    'ja': {
        thresh: '輝度しきい値 (RGB最大値)',
        stroke: 'アウトライン幅 (ピクセル)',
        glow: 'グロー半径 (ピクセル)',
        color: 'グロー色',
        dropMain: '[ ここに画像をドラッグ ]',
        dropSub: '輝度キーイングソース（黒背景対応）',
        export: 'PNGをエクスポート',
        language: '言語',
    }
};
// Keep the existing value span so app.js's cached references stay attached to the page.
function setSliderLabel(labelId, dispId, text) {
    document.getElementById(labelId).replaceChildren(text + ' ', document.getElementById(dispId));
}
// The drop zone hint is replaced by the image size once an image is loaded.
function setTextIfPresent(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}
function setLangUI(lang) {
    setSliderLabel('label-thresh', 'disp-thresh', LANGS[lang].thresh);
    setSliderLabel('label-stroke', 'disp-stroke', LANGS[lang].stroke);
    setSliderLabel('label-glow', 'disp-glow', LANGS[lang].glow);
    document.getElementById('label-color').textContent = LANGS[lang].color;
    setTextIfPresent('drop-text-main', LANGS[lang].dropMain);
    setTextIfPresent('drop-text-sub', LANGS[lang].dropSub);
    document.getElementById('btn-download').textContent = LANGS[lang].export;
    document.getElementById('lang-switcher').setAttribute('aria-label', LANGS[lang].language);
}
document.addEventListener('DOMContentLoaded', function() {
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('change', function() {
            setLangUI(this.value);
        });
        setLangUI(langSwitcher.value);
    }
});
