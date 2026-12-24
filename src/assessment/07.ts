/***
 * Explain why this function is potentially dangerous:
 */

function parseJSON<T>(input: string): T {
  return JSON.parse(input);
}

const user = parseJSON<User>('{"name":123}');