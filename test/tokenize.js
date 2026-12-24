// Tokenizes a markdown sample with VS Code's own TextMate engine and prints riff scopes.
// Run: ELECTRON_RUN_AS_NODE=1 "/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders" test/tokenize.js test/sample.md
const fs = require('fs');
const path = require('path');
const APP = '/Applications/Visual Studio Code - Insiders.app/Contents/Resources/app';
const REPO = path.join(__dirname, '..');
const tm = require(APP + '/node_modules.asar/vscode-textmate');
const onig = require(APP + '/node_modules.asar/vscode-oniguruma');

const files = {
  'text.html.markdown': APP + '/extensions/markdown-basics/syntaxes/markdown.tmLanguage.json',
  'source.riff': REPO + '/syntaxes/riff.tmLanguage.json',
  'markdown.riff.codeblock': REPO + '/syntaxes/riff.markdown.tmLanguage.json',
};

const wasm = fs.readFileSync(APP + '/node_modules.asar.unpacked/vscode-oniguruma/release/onig.wasm').buffer;
const lib = onig.loadWASM(wasm).then(() => ({
  createOnigScanner: (p) => new onig.OnigScanner(p),
  createOnigString: (s) => new onig.OnigString(s),
}));

const registry = new tm.Registry({
  onigLib: lib,
  loadGrammar: async (scope) => files[scope] ? tm.parseRawGrammar(fs.readFileSync(files[scope], 'utf8'), files[scope]) : null,
  getInjections: (scope) => scope === 'text.html.markdown' ? ['markdown.riff.codeblock'] : undefined,
});

registry.loadGrammar('text.html.markdown').then((g) => {
  let stack = tm.INITIAL;
  for (const line of fs.readFileSync(process.argv[2], 'utf8').split('\n')) {
    const r = g.tokenizeLine(line, stack);
    console.log('> ' + line);
    for (const t of r.tokens) {
      const text = line.slice(t.startIndex, t.endIndex);
      if (!text.trim()) continue;
      const riff = t.scopes.filter((s) => s.endsWith('.riff') || s.includes('fenced_code') || s.startsWith('markup.raw'));
      console.log('    ' + JSON.stringify(text).padEnd(34) + (riff.length ? riff.join(' ') : '(' + t.scopes[t.scopes.length - 1] + ')'));
    }
    stack = r.ruleStack;
  }
});
