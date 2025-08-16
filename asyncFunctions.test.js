// asyncFunctions.test.js
import { fetchData } from './asyncFunctions.js';

test('fetchData returns Hello World', async () => {
  const data = await fetchData();
  expect(data).toBe('Hello World');
});
