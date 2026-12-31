import { test } from 'node:test';
import assert from 'node:assert/strict';

import { parseUrlQuery } from '../src/core/shared/utils.js';

test('parses a plain query string', () => {
  assert.deepEqual(parseUrlQuery('/page/?a=1&b=hello%20world&c'), {
    a: '1',
    b: 'hello world',
    c: undefined,
  });
});

test('does not read query parameters from the fragment', () => {
  assert.deepEqual(parseUrlQuery('/page/?a=1#section&b=2'), { a: '1' });
  assert.deepEqual(parseUrlQuery('/page/#section?x=1'), {});
});

test('keeps malformed percent-encoding as-is instead of throwing', () => {
  assert.deepEqual(parseUrlQuery('/page/?q=100%'), { q: '100%' });
});
