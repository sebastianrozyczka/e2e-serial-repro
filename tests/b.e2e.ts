import { test, expect } from 'e2e';

// How many times each body has run in this worker.
const runs: Record<string, number> = ((globalThis as { runs?: Record<string, number> }).runs ??= {});
const run = (name: string): number => (runs[name] = (runs[name] ?? 0) + 1);

// The group fails in the end.
test.describe('checkout', { serial: true, retries: 2 }, () => {
  test('login', async () => {});
  test('address', async () => { expect(run('address'), 'ADDRESS failed').toBeGreaterThan(1); });
  test('shipping', async () => { expect(run('shipping'), 'SHIPPING failed').toBeGreaterThan(1); });
  test('payment', async () => { expect(3, 'PAYMENT failed').toBe(333); });
});

// The group passes on a retry.
test.describe('cart', { serial: true, retries: 1 }, () => {
  test('add', async () => {});
  test('pay', async () => { expect(run('pay'), 'PAY failed').toBeGreaterThan(1); });
  test('confirm', async () => {});
});
