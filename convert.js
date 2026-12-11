// وحدات القياس — الأساس: كل وحدة لها معامل تحويل لوحدة الأساس في نفس العائلة
var FAMILIES = {
  length: { name: 'الطول', base: 'متر', units: { 'مليمتر': 0.001, 'سنتيمتر': 0.01, 'متر': 1, 'كيلومتر': 1000, 'بوصة': 0.0254, 'قدم': 0.3048, 'ياردة': 0.9144, 'ميل': 1609.344 } },
  weight: { name: 'الوزن', base: 'كيلوجرام', units: { 'جرام': 0.001, 'كيلوجرام': 1, 'طن': 1000, 'أونصة': 0.028349523125, 'رطل': 0.45359237 } },
  temp: { name: 'الحرارة', base: 'مئوية', units: { 'مئوية': 1, 'فهرنهايت': 1, 'كلفن': 1 } },
  area: { name: 'المساحة', base: 'متر مربع', units: { 'سنتيمتر مربع': 0.0001, 'متر مربع': 1, 'كيلومتر مربع': 1000000, 'فدان': 4200.83, 'قيراط': 175.0, 'هكتار': 10000 } },
  speed: { name: 'السرعة', base: 'كم/ساعة', units: { 'متر/ثانية': 3.6, 'كم/ساعة': 1, 'ميل/ساعة': 1.609344, 'عقدة': 1.852 } }
};
function toBase(family, unit, value) {
  if (family === 'temp') {
    if (unit === 'فهرنهايت') return (value - 32) * 5 / 9;
    if (unit === 'كلفن') return value - 273.15;
    return value;
  }
  return value * FAMILIES[family].units[unit];
}
function fromBase(family, unit, base) {
  if (family === 'temp') {
    if (unit === 'فهرنهايت') return base * 9 / 5 + 32;
    if (unit === 'كلفن') return base + 273.15;
    return base;
  }
  return base / FAMILIES[family].units[unit];
}
function convert(family, from, to, value) {
  var v = Number(value);
  if (!isFinite(v)) return NaN;
  return fromBase(family, to, toBase(family, from, v));
}
function pretty(n) {
  if (!isFinite(n)) return '—';
  var a = Math.abs(n);
  if (a !== 0 && (a < 0.001 || a >= 1e9)) return n.toExponential(4);
  return String(Math.round(n * 1e6) / 1e6);
}
if (typeof module !== 'undefined') module.exports = { FAMILIES: FAMILIES, convert: convert, pretty: pretty };
