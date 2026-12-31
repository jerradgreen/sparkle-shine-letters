import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const compiled = ts.transpileModule(fs.readFileSync('src/lib/leadAttribution.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
function setup({ blocked = false, saved = new Map() } = {}) {
  const window = { location: new URL('https://inventory.vintagemarqueelights.com/custom-marquee-signs?gclid=click-1&utm_campaign=custom&email=private@example.com'),
    localStorage: { getItem: key => { if (blocked) throw Error(); return saved.get(key); },
      setItem: (key, value) => { if (blocked) throw Error(); saved.set(key, value); } } };
  const context = { exports: {}, window, document: { referrer: 'https://www.google.com/search?q=private' }, Date, URL, URLSearchParams };
  vm.runInNewContext(compiled, context);
  return { ...context.exports, window, saved };
}
for (const blocked of [false, true]) {
  const t = setup({ blocked });
  const first = t.captureLeadAttribution();
  assert.equal(first.first.parameters.gclid, 'click-1');
  assert.equal(first.first.referrer_host, 'www.google.com');
  t.window.location = new URL('https://inventory.vintagemarqueelights.com/quote/3d-logos');
  const quote = JSON.parse(t.getQuoteAttribution());
  assert.equal(quote.latest.parameters.gclid, 'click-1', 'navigation preserves acquisition');
  assert.equal(quote.quote_path, '/quote/3d-logos');
  assert.ok(!JSON.stringify(quote).includes('private'), 'arbitrary query and referrer search excluded');
  t.window.location = new URL('https://inventory.vintagemarqueelights.com/?gclid=click-2&utm_campaign=wall');
  const next = t.captureLeadAttribution();
  assert.equal(next.first.parameters.gclid, 'click-1');
  assert.equal(next.latest.parameters.gclid, 'click-2', 'latest acquisition remains separate');
  if (!blocked) {
    const returning = setup({ saved: t.saved });
    returning.window.location = new URL('https://inventory.vintagemarqueelights.com/quote/not-sure');
    assert.equal(returning.captureLeadAttribution().latest.parameters.gclid, 'click-2', 'direct return retains latest click');
  }
}
const expired = setup({saved: new Map([['vml_quote_attribution_v1', JSON.stringify({version:1, first:{at:Date.now()-91*86400000}, latest:{parameters:{gclid:'expired'}}})]])});
assert.equal(expired.captureLeadAttribution().first.parameters.gclid, 'click-1');
console.log('PASS: acquisition capture, internal navigation, direct return, first/latest touch, expiry, blocked storage, and query privacy.');

// Owner-approved Form 1 intent is independent of acquisition; unknown is never Organic.
for (const blocked of [false, true]) {
  for (const tagged of [false, true]) {
    for (const [path, intent] of [['/download/rental-guide', 'guide-download'], ['/quote/rental-inventory', 'package-pricing-request']]) {
      const t = setup({ blocked });
      t.window.location = new URL(`https://inventory.vintagemarqueelights.com${path}${tagged ? '?utm_source=google&utm_medium=cpc&gclid=rental-click' : ''}`);
      const result = JSON.parse(t.getQuoteAttribution('1'));
      assert.equal(result.intent, intent);
      assert.equal(result.acquisition_source, tagged ? 'google' : 'Unknown');
      assert.equal(result.quote_path, path);
      assert.equal(result.first.landing_path, path);
      assert.equal(result.latest.landing_path, path);
    }
  }
}
const rental = setup();
rental.window.location = new URL('https://inventory.vintagemarqueelights.com/rental-business?utm_source=newsletter&utm_campaign=winter');
rental.captureLeadAttribution();
for (const [path, intent] of [['/download/rental-guide', 'guide-download'], ['/quote/rental-inventory', 'package-pricing-request']]) {
  rental.window.location = new URL(`https://inventory.vintagemarqueelights.com${path}`);
  const result = JSON.parse(rental.getQuoteAttribution('1'));
  assert.equal(result.intent, intent);
  assert.equal(result.acquisition_source, 'newsletter');
  assert.equal(result.first.landing_path, '/rental-business');
  assert.equal(result.latest.parameters.utm_campaign, 'winter');
}
assert.equal(rental.getRentalLeadIntent('/rental-business'), 'Unknown', 'no inline Form 1 exists; do not guess intent');
const privateTags = setup();
privateTags.window.location = new URL('https://inventory.vintagemarqueelights.com/quote/rental-inventory?utm_source=person%2540example.com&utm_campaign=page%3Femail%3Dprivate&utm_content=212-555-1234&utm_term=safe&campaign_id=1234567890&email=private@example.com');
const scrubbed = JSON.parse(privateTags.getQuoteAttribution('1'));
assert.equal(scrubbed.acquisition_source, 'Unknown');
assert.deepEqual(Object.keys(scrubbed.latest.parameters), ['utm_term', 'campaign_id']);
assert.ok(!JSON.stringify(scrubbed).includes('private'));
const malformed = setup({ saved: new Map([['vml_quote_attribution_v1', JSON.stringify({ version: 1, first: { at: Date.now() }, latest: { parameters: {} } })]]) });
malformed.window.location = new URL('https://inventory.vintagemarqueelights.com/download/rental-guide');
assert.equal(JSON.parse(malformed.getQuoteAttribution('1')).intent, 'guide-download', 'invalid storage fails open');
console.log('PASS: Form 1 tagged/untagged intent, acquisition separation, inline guide navigation, privacy and fail-open storage.');

// Exercise the actual shared template with Cognito global + instance prefills mocked.
const templateCompiled = ts.transpileModule(fs.readFileSync('src/components/templates/FormPageTemplate.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
for (const blocked of [false, true]) {
  for (const tagged of [false, true]) {
    const t = setup({ blocked });
    const calls = [];
    const container = { innerHTML: '' };
    let memo;
    const jsx = () => null;
    const context = { exports: {}, window: t.window, document: {
      getElementById: () => container, querySelector: () => null,
    }, setTimeout: () => 1, clearTimeout: () => {}, console,
    require: name => {
      if (name === 'react') return {
        useMemo: (fn, deps) => { if (!memo || deps.some((v, i) => v !== memo.deps[i])) memo = { deps, value: fn() }; return memo.value; },
        useEffect: fn => fn(),
      };
      if (name === 'react/jsx-runtime') return { jsx, jsxs: jsx };
      if (name === 'react-router-dom') return { useLocation: () => t.window.location, Link: jsx };
      if (name === '@/lib/leadAttribution') return t;
      return { default: jsx, Helmet: jsx };
    } };
    t.window.Cognito = {
      prefill: values => calls.push(['global', values]),
      mount: (id, selector) => { calls.push(['mount', id, selector]); return { prefill: values => calls.push(['instance', values]) }; },
    };
    vm.runInNewContext(templateCompiled, context);
    const existingPrefill = { WhatStyleOfSignAreYouWantingUsToMake: 'Rental Inventory Package Info/Download Biz Guide', ExistingKey: 'preserved' };
    for (const [path, intent] of [['/download/rental-guide', 'guide-download'], ['/quote/rental-inventory', 'package-pricing-request']]) {
      calls.length = 0;
      t.window.location = new URL(`https://inventory.vintagemarqueelights.com${path}${tagged ? '?utm_source=google&utm_medium=cpc' : ''}`);
      context.exports.FormPageTemplate({ title: 'Rental', description: 'Rental', formId: '1', prefill: existingPrefill });
      assert.equal(calls[1][0], 'mount');
      assert.equal(calls[1][1], '1');
      assert.equal(calls[1][2], '#cognito-form-container-1');
      for (const [kind, values] of calls.filter(c => c[0] !== 'mount')) {
        assert.ok(['global', 'instance'].includes(kind));
        for (const [key, value] of Object.entries(existingPrefill)) assert.equal(values[key], value);
        assert.equal(typeof values.AdAttribution, 'string', 'exact case-sensitive API key');
        assert.equal(JSON.parse(values.AdAttribution).intent, intent, 'SPA route updates memoized intent');
        assert.equal(JSON.parse(values.AdAttribution).acquisition_source, tagged ? 'google' : 'Unknown');
        assert.equal(Object.keys(values).length, 3, 'only attribution is added');
      }
    }
    for (const id of ['8', '9', '10', '12']) {
      calls.length = 0;
      context.exports.FormPageTemplate({ title: 'Custom', description: 'Custom', formId: id, prefill: existingPrefill });
      const result = JSON.parse(calls[0][1].AdAttribution);
      assert.equal(result.intent, undefined, 'other forms retain original payload');
      assert.equal(result.acquisition_source, undefined);
    }
  }
}
console.log('PASS: mocked Cognito mount/global/instance prefill, exact AdAttribution key, preserved keys, SPA intent refresh and unchanged other forms.');
