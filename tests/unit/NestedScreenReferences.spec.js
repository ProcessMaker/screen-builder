import { NestedScreenReferences } from '../../src/nested-screen-references';

test('shares the missing result and propagates errors other than 404', async () => {
  const missing = Promise.reject({ response: { status: 404 } });
  const unavailableError = { response: { status: 503 } };
  const context = {
    $dataProvider: { getScreen: jest.fn().mockReturnValue(missing) },
    $set: (target, key, value) => { target[key] = value; },
    $delete: (target, key) => { delete target[key]; },
    missingNestedScreenIds: {},
  };
  const { nestedScreenReferences } = NestedScreenReferences.provide.call(context);

  const first = nestedScreenReferences.load(11);
  expect(nestedScreenReferences.load(11)).toBe(first);
  await expect(first).resolves.toBeNull();
  expect(nestedScreenReferences.isMissing(11)).toBe(true);

  context.$dataProvider.getScreen.mockReturnValueOnce(Promise.reject(unavailableError));
  await expect(nestedScreenReferences.load(12)).rejects.toBe(unavailableError);
  expect(nestedScreenReferences.isMissing(12)).toBe(false);

  const restored = { data: { id: 11 } };
  context.$dataProvider.getScreen.mockResolvedValueOnce(restored);
  await expect(nestedScreenReferences.load(11)).resolves.toBe(restored);
  expect(nestedScreenReferences.isMissing(11)).toBe(false);
});
