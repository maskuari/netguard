import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/js/equipment-viewer.js', import.meta.url), 'utf8');
function setup() {
    const nodes = new Map();
    const make = (name) => {
        const listeners = new Map();
        const node = {
            hidden: false, dataset: {}, attributes: {},
            classList: { toggle() {} },
            querySelector: (selector) => nodes.get(selector),
            querySelectorAll: () => views,
            closest: () => null,
            setAttribute(key, value) { this.attributes[key] = value; },
            setPointerCapture() {}, hasPointerCapture: () => true, releasePointerCapture() {},
            addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn); },
            dispatch(type, values = {}) {
                const event = { target: node, stopPropagation() { this.stopped = true; }, preventDefault() {}, ...values };
                for (const fn of listeners.get(type) || []) fn(event);
                return event;
            },
        };
        nodes.set(`[${name}]`, node);
        return node;
    };
    const views = ['Depan', 'Samping', 'Bawah'].map((label) => {
        const view = make(label); view.dataset = { photoSrc: `${label}.jpg`, photoLabel: label }; return view;
    });
    for (const name of ['data-dialogue-equipment', 'data-equipment-gallery', 'data-dialogue-equipment-image', 'data-photo-image', 'data-photo-stage', 'data-photo-count', 'data-photo-error', 'data-photo-previous', 'data-photo-next']) make(name);
    runInNewContext(source, { document: { querySelector: (selector) => nodes.get(selector) } });
    return { views, get: (name) => nodes.get(`[${name}]`), show: (device) => nodes.get('[data-dialogue-equipment]').dispatch('equipment:change', { detail: { device } }) };
}
test('real photos wrap, select the correct view and leave other equipment unchanged', () => {
    const app = setup(); app.show('hap');
    assert.equal(app.get('data-photo-image').src, 'Depan.jpg');
    app.get('data-photo-previous').dispatch('click');
    assert.equal(app.get('data-photo-image').src, 'Bawah.jpg');
    assert.equal(app.views[2].attributes['aria-pressed'], 'true');
    app.views[1].dispatch('click');
    assert.equal(app.get('data-photo-count').textContent, '2 / 3');
    app.show('hex');
    assert.equal(app.get('data-equipment-gallery').hidden, true);
    assert.equal(app.get('data-dialogue-equipment-image').hidden, false);
});
test('a horizontal swipe moves one photo; vertical gestures do not switch it', () => {
    const app = setup(); app.show('hap'); const stage = app.get('data-photo-stage');
    stage.dispatch('pointerdown', { pointerId: 1, clientX: 250, clientY: 30 });
    stage.dispatch('pointerup', { pointerId: 2, clientX: 10, clientY: 30 });
    assert.equal(app.get('data-photo-image').src, 'Depan.jpg');
    stage.dispatch('pointerup', { pointerId: 1, clientX: 10, clientY: 30 });
    assert.equal(app.get('data-photo-image').src, 'Samping.jpg');
    stage.dispatch('pointerdown', { pointerId: 1, clientX: 250, clientY: 30 });
    stage.dispatch('pointerup', { pointerId: 1, clientX: 190, clientY: 200 });
    assert.equal(app.get('data-photo-image').src, 'Samping.jpg');
});
test('gallery controls do not advance the dialogue and failed images remain navigable', () => {
    const app = setup(); app.show('hap'); const gallery = app.get('data-equipment-gallery');
    assert.equal(gallery.dispatch('click').stopped, true);
    assert.equal(gallery.dispatch('keydown', { key: 'Enter' }).stopped, true);
    gallery.dispatch('keydown', { key: 'ArrowRight' });
    assert.equal(app.get('data-photo-image').src, 'Samping.jpg');
    app.get('data-photo-image').dispatch('error');
    assert.equal(app.get('data-photo-error').hidden, false);
    app.get('data-photo-next').dispatch('click');
    assert.equal(app.get('data-photo-error').hidden, true);
});
