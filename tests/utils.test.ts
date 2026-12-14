import { test } from "node:test";
import assert from "node:assert/strict";
import { readMinutes } from "@/lib/utils";

test("reading time: at least one minute, 200 words per minute", () => {
  assert.equal(readMinutes(""), 1);
  assert.equal(readMinutes("tek"), 1);
  assert.equal(readMinutes(Array(200).fill("kelime").join(" ")), 1);
  assert.equal(readMinutes(Array(201).fill("kelime").join(" ")), 2);
  assert.equal(readMinutes("  çok   boşluklu \n\n metin  "), 1);
});
