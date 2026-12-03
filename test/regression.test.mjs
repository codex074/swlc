import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

let server, inr, pills;
before(async () => {
    server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true } });
    inr = await server.ssrLoadModule('/src/utils/inrAdvice.js');
    pills = await server.ssrLoadModule('/src/utils/pillCalculator.js');
});
after(() => server.close());

test('every positive INR gets advice, including two-decimal values', () => {
    for (let i = 1; i <= 2500; i++) {
        assert.ok(inr.getINRAdvice(i / 100, 35), `no advice for INR ${i / 100}`);
    }
});

test('an INR stays in its range until the next range starts', () => {
    const adj = v => inr.getINRAdvice(v, 35).adjustment;
    for (const [value, same] of [[1.49, 1.4], [1.95, 1.9], [3.05, 3.0], [3.95, 3.9], [4.95, 4.9], [8.95, 8.9], [9.5, 9]]) {
        assert.equal(adj(value), adj(same), `INR ${value}`);
    }
    for (const [lower, upper] of [[1.4, 1.5], [1.9, 2.0], [3.0, 3.1], [3.9, 4.0], [4.9, 5.0], [8.9, 9.0]]) {
        assert.notEqual(inr.getINRAdvice(lower, 35).title, inr.getINRAdvice(upper, 35).title);
    }
});

test('dose days match a real calendar for every start day and period', () => {
    const groups = [[1, 2, 3], [0], [5, 6, 0], [1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]];
    for (let offset = 0; offset < 7; offset++) {
        const start = new Date(Date.UTC(2026, 11, 6 + offset));
        for (let days = 1; days <= 120; days++) {
            for (const g of groups) {
                let want = 0;
                for (let i = 0; i < days; i++) {
                    if (g.includes(new Date(start.getTime() + i * 86400000).getUTCDay())) want++;
                }
                assert.equal(pills.countDoseDays(g, days, start.toISOString().slice(0, 10)), want, `days ${g} for ${days} from ${start.toISOString()}`);
            }
        }
    }
});

test('whole weeks need no start date', () => {
    assert.equal(pills.countDoseDays([1, 2, 3], 14), 6);
});
