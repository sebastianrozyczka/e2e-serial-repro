# e2e serial group repro

Reproduces two bugs in how [e2e](https://github.com/e2e-inc/e2e) reports the members of a serial group. No browser is needed: the config uses an empty engine.

```bash
npm install
npm test
```

`tests/b.e2e.ts` holds two serial groups. Each test counts its own runs, so the outcome is the same every time:

- `checkout` (`retries: 2`) fails in the end. `address` and `shipping` each fail only on their own first run, and `payment` always fails.
- `cart` (`retries: 1`) passes on a retry. `pay` fails only on its first run.

## A member's status is its group's, not its own

Compare the terminal with `.e2e/ctrf.json`:

| Member | Terminal, `summary.md`, `junit.xml` | `ctrf.json` |
| --- | --- | --- |
| `checkout › address` | passed | `flaky: true` |
| `checkout › shipping` | passed | `flaky: true` |
| `cart › add` | flaky | `flaky: false` |
| `cart › confirm` | flaky | `flaky: false` |

## A member's trace page tells a sibling's failure

```bash
cat .e2e/results/b-checkout-shipping-*/trace.md .e2e/results/b-cart-confirm-*/trace.md
```

`checkout › shipping` passed, and its page shows `PAYMENT failed`, which is `payment`'s error. `cart › confirm` never failed, and its page shows `PAY failed` with "Look at: `tests/b.e2e.ts:17`", the line of `pay`.

Checked with e2e 0.26.1 and Node 26.
