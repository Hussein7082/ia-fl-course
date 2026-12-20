// IA-FL course branding: the author line, in the top-right corner of every lesson's stage (under the question cards
// and the cover), and on the book's cover and contents page. Load after ../lib/engine.js.
'use strict';
{
  const BY = 'Prepared by Dr. Hussein Taleb';
  const css = document.createElement('style');
  css.textContent = `
    .brand { position: absolute; top: 16px; right: 22px; pointer-events: none; opacity: .7; font: 500 15px/1.2 var(--ui); color: var(--dim); }
    .brand-foot { margin: 40px auto 30px; padding: 0 16px; max-width: 1212px; color: var(--dim); font-size: 15px; }`;
  document.head.append(css);
  const frame = document.getElementById('frame');
  if (frame) {
    const b = Object.assign(document.createElement('div'), { className: 'brand', textContent: BY });
    frame.insertBefore(b, document.getElementById('ui'));
  } else {
    addEventListener('DOMContentLoaded', () => {
      (document.getElementById('contents') || document.body).append(Object.assign(document.createElement('footer'), { className: 'brand-foot', textContent: BY }));
      const cover = document.getElementById('cover');
      if (cover) cover.append(Object.assign(document.createElement('p'), { className: 'meta', textContent: BY }));
    });
  }
}
