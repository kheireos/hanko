// The layout of public/assets/manifest.json: one asset per line, so a change to one picture is a
// one-line change. Everything that writes the file uses this (scripts/audio/lib.py has the same in Python).
export function manifestText(m) {
  const lines = (o) => Object.entries(o).map(([k, v]) => `      ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
  return (
    '{\n' +
    `  "about": ${JSON.stringify(m.about)},\n` +
    `  "styles": {\n${lines(m.styles)}\n  },\n` +
    `  "assets": [\n${m.assets.map((a) => '    ' + JSON.stringify(a)).join(',\n')}\n  ]\n}\n`
  );
}
