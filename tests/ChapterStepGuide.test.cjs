const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../public/js/chapter-step-guide.js'), 'utf8');
const setup = (steps, controls = []) => {
    const makeNode = () => {
        const classes = new Set();
        let ownText = '';
        return {
            children: [], dataset: {}, attributes: {},
            get textContent() { return ownText + this.children.map((child) => child.textContent).join(''); },
            set textContent(value) { ownText = value; this.children = []; },
            get firstElementChild() { return this.children[0]; },
            get className() { return [...classes].join(' '); },
            set className(value) { classes.clear(); value.split(' ').filter(Boolean).forEach((name) => classes.add(name)); },
            classList: { contains: (name) => classes.has(name), add: (name) => classes.add(name), remove: (name) => classes.delete(name), toggle(name, active) { if (active) classes.add(name); else classes.delete(name); } },
            append(...children) { this.children.push(...children); },
            replaceChildren(...children) { this.children = children; },
            setAttribute(name, value) { this.attributes[name] = value; },
            contains(node) { return node === this || this.children.some((child) => child.contains(node)); },
        };
    };
    const list = makeNode();
    const timers = new Map();
    const handlers = new Map();
    let sequence = 0;
    let key = 'mission';
    let mutation;
    let disconnected = false;
    const root = { addEventListener(name, handler) { if (!handlers.has(name)) handlers.set(name, new Set()); handlers.get(name).add(handler); }, removeEventListener(name, handler) { const callbacks = handlers.get(name); callbacks?.delete(handler); if (!callbacks?.size) handlers.delete(name); }, querySelectorAll(selector) { return selector.startsWith('button, a,') ? controls : []; } };
    const context = { window: { setTimeout(callback) { timers.set(++sequence, callback); return sequence; }, clearTimeout(id) { timers.delete(id); } }, document: { documentElement: { dataset: { page: "test" } }, body: root, createElement: makeNode, querySelector: () => null }, MutationObserver: class { constructor(callback) { mutation = callback; } observe() {} disconnect() { disconnected = true; } }, queueMicrotask };
    vm.runInNewContext(source, context);
    const guide = context.window.NetGuardStepGuide.create({ list, root, getKey: () => key, getPlan: () => typeof steps === 'function' ? steps() : steps, highlightWinbox: controls.length > 0 });
    return {
        guide, list, timers, handlers,
        emit(name, target) { handlers.get(name)?.forEach((handler) => handler({ target, type: name })); },
        setKey(value) { key = value; },
        advance() { const [id, callback] = timers.entries().next().value; timers.delete(id); callback(); },
        mutate(target) { mutation([{ target }]); },
        disconnected: () => disconnected,
    };
};

test('only the current step and last completed step appear; completion is green before automatic advance', () => {
    const steps = [['Open menu', false], ['Fill field', false], ['Save', false]];
    const game = setup(steps);
    assert.equal(game.list.children.length, 1);
    assert.equal(game.list.children[0].attributes['aria-current'], 'step');
    steps[0][1] = true; game.guide.refresh();
    assert.equal(game.list.children[0].classList.contains('is-done'), true);
    assert.equal(game.list.children[0].children[0].textContent, '✓ Langkah 1 / 3');
    assert.equal(game.timers.size, 1);
    game.advance();
    assert.equal(game.list.children.length, 2);
    assert.equal(game.list.children[0].children[1].textContent, 'Selesai');
    assert.equal(game.list.children[1].children[1].textContent, 'Fill field');
    steps[1][1] = true; game.guide.refresh(); game.advance();
    assert.equal(game.list.children.length, 2);
    assert.equal(game.list.children[1].children[1].textContent, 'Save');
});

test('wrong or reverted input keeps the step active and cancels pending advancement', () => {
    const steps = [['Fill field', false], ['Save', false]];
    const game = setup(steps);
    steps[0][1] = true; game.guide.refresh();
    steps[0][1] = false; game.guide.refresh();
    assert.equal(game.timers.size, 0);
    assert.equal(game.list.children[0].classList.contains('is-done'), false);
    assert.equal(game.list.children[0].children[1].textContent, 'Fill field');
});

test('completing a later step cannot skip an unfinished earlier step', () => {
    const steps = [['Open', false], ['Configure', false], ['Save', true]];
    const game = setup(steps);
    game.guide.refresh();
    assert.equal(game.list.children[0].children[1].textContent, 'Open');
    assert.equal(game.timers.size, 0);
});

test('previous-step reset changes the key and prevents callbacks from advancing another mission', () => {
    const steps = [['Open', false], ['Save', false]];
    const game = setup(steps);
    steps[0][1] = true; game.guide.refresh();
    const staleCallback = [...game.timers.values()][0];
    game.setKey('other-mission'); steps[0][1] = false; game.guide.refresh();
    staleCallback();
    assert.equal(game.list.children[0].children[1].textContent, 'Open');
    assert.equal(game.timers.size, 0);
    assert.equal(game.list.children[0].dataset.guideKey, 'other-mission:0');
});

test('restored progress shows the next unfinished task without replaying the entire list', () => {
    const game = setup([['Open', true], ['Configure', true], ['Save', false], ['Check', false]]);
    assert.equal(game.list.children.length, 2);
    assert.equal(game.list.children[1].children[0].textContent, 'Langkah 3 / 4');
    assert.equal(game.list.children[1].children[1].textContent, 'Save');
});

test('DOM changes and input update steps without polling or an observer loop', async () => {
    const steps = [['Wait for asynchronous result', false], ['Next', false]];
    const game = setup(steps);
    steps[0][1] = true;
    game.mutate({}); await Promise.resolve();
    assert.equal(game.list.children[0].classList.contains('is-done'), true);
    const firstCard = game.list.children[0];
    game.mutate(firstCard); await Promise.resolve();
    assert.equal(game.list.children[0], firstCard);
    game.guide.destroy();
    assert.equal(game.disconnected(), true);
    assert.equal(game.handlers.size, 0);
    assert.equal(game.timers.size, 0);
});

    const control = (tag, selector) => {
        const classes = new Set();
        return {
            value: '', textContent: '', type: tag === 'input' ? 'number' : '', disabled: false, readOnly: false,
            matches(query) { return query.split(',').some((part) => [tag, selector].includes(part.trim())); },
            closest(query) { return query === '.routeros, .winbox-window' ? {} : null; },
            getClientRects: () => [{}], getAttribute: () => null, hasAttribute: () => false,
            querySelector: () => null, querySelectorAll: () => [], contains(node) { return this === node; },
            classList: { add(name) { classes.add(name); }, remove(name) { classes.delete(name); }, contains: (name) => classes.has(name) },
        };
    };

test('orange highlight follows dropdown and add arrow before allowing the save target', () => {
    const id = control('input', '[data-vlan-id]');
    const firstPort = control('select', '[data-vlan-port-index="0"]');
    const add = control('button', '[data-vlan-port-add="0"]');
    const secondPort = control('select', '[data-vlan-port-index="1"]');
    const save = control('button', '[data-save-vlan]');
    let secondRowExists = false;
    const controls = [id, firstPort, add, secondPort, save];
    const game = setup(() => [
        ['Isi VLAN ID 20.', id.value === '20', { selector: '[data-vlan-id]', expected: 20 }],
        ['Pilih ether1.', firstPort.value === 'ether1', { selector: '[data-vlan-port-index="0"]', expected: 'ether1' }],
        ['Tambahkan baris port.', secondRowExists, '[data-vlan-port-add="0"]'],
        ['Pilih ether4.', secondPort.value === 'ether4', { selector: '[data-vlan-port-index="1"]', expected: 'ether4' }],
        ['Klik OK.', false, '[data-save-vlan]'],
    ], controls);
    const highlighted = () => controls.find((node) => node.classList.contains('chapter-guide-target'));
    assert.equal(highlighted(), id);
    id.value = '20'; game.guide.refresh(); game.advance();
    assert.equal(highlighted(), firstPort);
    firstPort.value = 'ether2'; game.guide.refresh();
    assert.equal(highlighted(), firstPort);
    firstPort.value = 'ether1'; game.guide.refresh(); game.advance();
    assert.equal(highlighted(), add);
    secondRowExists = true; game.guide.refresh(); game.advance();
    assert.equal(highlighted(), secondPort);
    assert.equal(save.classList.contains('chapter-guide-target'), false);
    secondPort.value = 'ether4'; game.guide.refresh(); game.advance();
    assert.equal(highlighted(), save);
    secondPort.value = ''; game.guide.refresh();
    assert.equal(highlighted(), secondPort);
    assert.equal(save.classList.contains('chapter-guide-target'), false);
});

test('a button remains highlighted after a rejected save and can be retried', async () => {
    const save = control('button', '[data-save]');
    const game = setup([['Klik OK.', false, '[data-save]']], [save]);
    game.emit('click', save);
    await Promise.resolve();
    assert.equal(save.classList.contains('chapter-guide-target'), true);
    game.guide.destroy();
});

test('rendering a control again restores its missing highlight without changing steps', () => {
    const select = control('select', '[data-mode]');
    const game = setup([['Pilih mode ap bridge.', false, { selector: '[data-mode]', expected: 'ap bridge' }]], [select]);
    select.classList.remove('chapter-guide-target');
    game.guide.refresh();
    assert.equal(select.classList.contains('chapter-guide-target'), true);
    select.value = 'station'; game.emit('change', select); game.guide.refresh();
    assert.equal(select.classList.contains('chapter-guide-target'), true);
    game.guide.destroy();
});

test('dropdown guidance names the expected option and disappears after the value is correct', () => {
    const select = control('select', '[data-mode]');
    select.options = [{ value: 'ap bridge', textContent: 'ap bridge' }];
    const save = control('button', '[data-save]');
    const game = setup([['Pilih Mode lalu OK.', false, [{ selector: '[data-mode]', expected: 'ap bridge' }, '[data-save]']]], [select, save]);
    let hint;
    const body = { querySelector: () => hint, append: (node) => { hint = node; } };
    game.list.querySelector = (selector) => selector === '.chapter-guide-choice' ? hint : body;
    game.guide.refresh();
    assert.equal(hint.textContent, 'Pilih pada dropdown: ap bridge');
    select.value = 'ap bridge'; game.guide.refresh();
    assert.equal(hint.hidden, true);
    assert.equal(save.classList.contains('chapter-guide-target'), true);
    game.guide.destroy();
});

test('an automatically matched dropdown stays highlighted until the requested option is selected', () => {
    const select = control('select', '[data-interface]');
    select.labels = [{ childNodes: [{ nodeType: 3, textContent: 'Interface' }] }];
    select.options = [{ value: 'ether1', textContent: 'ether1' }, { value: 'ether2', textContent: 'ether2' }];
    select.value = 'ether1';
    const game = setup([['Pada Interface pilih ether2.', false]], [select]);
    game.emit('change', select); game.guide.refresh();
    assert.equal(select.classList.contains('chapter-guide-target'), true);
    select.value = 'ether2'; game.guide.refresh();
    assert.equal(select.classList.contains('chapter-guide-target'), false);
    game.guide.destroy();
});
