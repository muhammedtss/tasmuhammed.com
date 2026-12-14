import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createSessionToken, verifySessionToken, safeEqual } from "@/lib/session";

beforeEach(() => {
  process.env.SESSION_SECRET = "test-secret-not-used-anywhere";
  delete process.env.ADMIN_SECRET;
});

test("a freshly signed token is accepted", async () => {
  assert.equal(await verifySessionToken(await createSessionToken()), true);
});

test("the old forgeable cookie value is rejected", async () => {
  for (const forged of ["true", "", "1", "admin", "9999999999999.abc", "9999999999999."]) {
    assert.equal(await verifySessionToken(forged), false, forged);
  }
  assert.equal(await verifySessionToken(undefined), false);
  assert.equal(await verifySessionToken(null), false);
});

test("changing the expiry or the signature breaks the token", async () => {
  const token = await createSessionToken();
  const [exp, sig] = token.split(".");
  assert.equal(await verifySessionToken(`${Number(exp) + 1000}.${sig}`), false);
  assert.equal(await verifySessionToken(`${exp}.${sig.slice(0, -1)}${sig.endsWith("A") ? "B" : "A"}`), false);
});

test("an expired token is rejected even with a valid signature", async (t) => {
  const realNow = Date.now;
  t.after(() => { Date.now = realNow; });
  Date.now = () => realNow() - 8 * 24 * 60 * 60 * 1000; // signed 8 days ago, max age is 7
  const token = await createSessionToken();
  Date.now = realNow;
  assert.equal(await verifySessionToken(token), false);
});

test("a token signed with another secret is rejected", async () => {
  const token = await createSessionToken();
  process.env.SESSION_SECRET = "a-different-secret";
  assert.equal(await verifySessionToken(token), false);
});

test("without any secret nothing is accepted", async () => {
  const token = await createSessionToken();
  delete process.env.SESSION_SECRET;
  assert.equal(await verifySessionToken(token), false);
});

test("safeEqual compares whole strings", () => {
  assert.equal(safeEqual("parola", "parola"), true);
  assert.equal(safeEqual("parola", "parolA"), false);
  assert.equal(safeEqual("parola", "parola1"), false);
  assert.equal(safeEqual("", ""), true);
  assert.equal(safeEqual("ş", "s"), false);
});
