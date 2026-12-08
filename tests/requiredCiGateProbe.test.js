// Temporary negative CI gate probe. Close this verification PR without merging it.
// This deterministic failure proves the required Test and lint check blocks merging.
test('temporary required CI gate probe intentionally fails', () => {
  expect('required CI failure probe').toBe('this probe must never pass or merge');
});
