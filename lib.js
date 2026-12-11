// Amer Karim Sound and Waves - wave speed, resonance in pipes, beats, decibels and echoes (no DOM)
(function (root) {
  'use strict';
  var I0 = 1e-12; // the reference intensity for the decibel scale, W/m2

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function harmonic(v) {
    var n = Number(v);
    if (!isFinite(n) || n !== Math.round(n) || n < 1) throw new Error('رقم النغمة لازم يكون عدد صحيح من 1 وطالع');
    return n;
  }

  // v = f lambda
  function wavelength(speed, frequency) { return pos(speed, 'سرعة الصوت') / pos(frequency, 'التردد'); }
  function frequency(speed, lambda) { return pos(speed, 'سرعة الصوت') / pos(lambda, 'الطول الموجي'); }
  function waveSpeed(freq, lambda) { return pos(freq, 'التردد') * pos(lambda, 'الطول الموجي'); }

  // The speed of sound in air at a temperature in degrees celsius, the course formula
  function airSpeed(tempC) {
    var v = 331 + 0.6 * real(tempC, 'درجة الحرارة');
    if (v <= 0) throw new Error('درجة الحرارة دي مش ممكنة للصوت في الهوا');
    return v;
  }

  // An open pipe resonates at n v / (2L); a closed pipe at (2n - 1) v / (4L)
  function openPipeFrequency(speed, length, n) {
    return harmonic(n) * pos(speed, 'سرعة الصوت') / (2 * pos(length, 'طول الأنبوبة'));
  }
  function closedPipeFrequency(speed, length, n) {
    return (2 * harmonic(n) - 1) * pos(speed, 'سرعة الصوت') / (4 * pos(length, 'طول الأنبوبة'));
  }
  function openPipeLength(speed, freq, n) {
    return harmonic(n) * pos(speed, 'سرعة الصوت') / (2 * pos(freq, 'التردد'));
  }

  // Two notes close together beat at the difference of their frequencies
  function beatFrequency(f1, f2) {
    return Math.abs(pos(f1, 'التردد الأول') - pos(f2, 'التردد الثاني'));
  }

  // The decibel level of an intensity, and the intensity of a level
  function decibels(intensity) { return 10 * Math.log10(pos(intensity, 'الشدة') / I0); }
  function intensityFromDb(db) { return I0 * Math.pow(10, real(db, 'مستوى الشدة') / 10); }

  // An echo: the sound goes there and back, so the distance is half the travelled path
  function echoDistance(speed, seconds) {
    return pos(speed, 'سرعة الصوت') * pos(seconds, 'الزمن') / 2;
  }
  function echoTime(speed, distance) {
    return 2 * pos(distance, 'المسافة') / pos(speed, 'سرعة الصوت');
  }

  // The first few harmonics of a pipe, so the page can list them
  function harmonics(speed, length, kind, count) {
    var howMany = harmonic(count === undefined ? 4 : count);
    var out = [];
    for (var i = 1; i <= howMany; i++) {
      out.push(String(kind) === 'closed' ? closedPipeFrequency(speed, length, i) : openPipeFrequency(speed, length, i));
    }
    return out;
  }

  var api = {
    I0: I0,
    wavelength: wavelength,
    frequency: frequency,
    waveSpeed: waveSpeed,
    airSpeed: airSpeed,
    openPipeFrequency: openPipeFrequency,
    closedPipeFrequency: closedPipeFrequency,
    openPipeLength: openPipeLength,
    beatFrequency: beatFrequency,
    decibels: decibels,
    intensityFromDb: intensityFromDb,
    echoDistance: echoDistance,
    echoTime: echoTime,
    harmonics: harmonics
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sound = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);