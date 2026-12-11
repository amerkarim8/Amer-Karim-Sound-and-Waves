import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("v = f lambda in all three directions", () => {
  close(S.wavelength(340, 170), 2, 1e-12, "a 170 Hz note in air");
  close(S.frequency(340, 2), 170, 1e-12, "and back to the frequency");
  close(S.waveSpeed(170, 2), 340, 1e-12, "and back to the speed");
  assert.throws(() => S.wavelength(340, 0), /أكبر من صفر/);
});

test("the speed of sound in air rises with the temperature", () => {
  close(S.airSpeed(0), 331, 1e-12, "at freezing");
  close(S.airSpeed(20), 343, 1e-12, "at twenty degrees");
  close(S.airSpeed(-20), 319, 1e-12, "below freezing");
  assert.throws(() => S.airSpeed(-600), /مش ممكنة/);
});

test("an open pipe resonates at whole multiples of v over 2L", () => {
  close(S.openPipeFrequency(340, 0.5, 1), 340, 1e-12, "the fundamental of a half metre open pipe");
  close(S.openPipeFrequency(340, 0.5, 2), 680, 1e-12, "the second harmonic doubles it");
  close(S.openPipeLength(340, 340, 1), 0.5, 1e-12, "and the length comes back");
});

test("a closed pipe only gives the odd harmonics", () => {
  close(S.closedPipeFrequency(340, 0.5, 1), 170, 1e-12, "half the open pipe fundamental");
  close(S.closedPipeFrequency(340, 0.5, 2), 510, 1e-12, "three times the fundamental, not twice");
  close(S.closedPipeFrequency(340, 0.5, 3), 850, 1e-12, "five times");
  assert.throws(() => S.closedPipeFrequency(340, 0.5, 0), /من 1 وطالع/);
});

test("the harmonics list a pipe gives", () => {
  const open = S.harmonics(340, 0.5, 'open', 3);
  close(open[0], 340, 1e-9, "first");
  close(open[2], 1020, 1e-9, "third");
  const closed = S.harmonics(340, 0.5, 'closed', 3);
  close(closed[1], 510, 1e-9, "the closed pipe skips the even one");
});

test("two close notes beat at the difference", () => {
  close(S.beatFrequency(440, 444), 4, 1e-12, "four beats a second");
  close(S.beatFrequency(256, 250), 6, 1e-12, "and the other way round");
});

test("the decibel scale, and back to the intensity", () => {
  close(S.decibels(1e-12), 0, 1e-12, "the threshold of hearing is zero decibels");
  close(S.decibels(1e-2), 100, 1e-12, "ten to the minus two is a hundred decibels");
  close(S.intensityFromDb(60), 1e-6, 1e-18, "sixty decibels is a microwatt a square metre");
  assert.throws(() => S.decibels(0), /أكبر من صفر/);
});

test("an echo goes there and back", () => {
  close(S.echoDistance(340, 2), 340, 1e-12, "two seconds of echo is 340 metres away");
  close(S.echoTime(340, 340), 2, 1e-12, "and back to the time");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => S.wavelength("abc", 100), /مش رقم/);
  assert.throws(() => S.openPipeFrequency(340, 0, 1), /أكبر من صفر/);
  assert.throws(() => S.harmonics(340, 0.5, 'open', 0), /من 1 وطالع/);
});