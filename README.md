# Amer Karim - Sound and Waves

The sound chapter of the Thanawiya physics course as a working page: the wave equation, the speed of sound
in air at a temperature, resonance in an open pipe and in a closed one, beats between two close notes, the
decibel scale and an echo.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **v = f lambda** in all three directions, and the speed of sound in air from the course formula
  `331 + 0.6 T`, with the wavelength at that speed shown next to it.
- **Resonance**: an open pipe at `n v / 2L` and a closed pipe at `(2n - 1) v / 4L`, with the first four
  harmonics listed so the missing even ones in a closed pipe are visible, not just stated.
- **Beats**: the difference between two close frequencies.
- **Decibels**: the level of an intensity and the intensity of a level, on `I0 = 1e-12 W/m2`.
- **Echo**: the distance from a round trip, and the time for a known distance.
- Refusals: a zero frequency or length, a harmonic number that is not a whole number from 1 up, and a
  temperature so low the air would not carry sound all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/sound.test.mjs` - the suite.

## License

MIT, Amer Karim.