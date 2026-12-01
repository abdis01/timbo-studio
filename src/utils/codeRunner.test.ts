import test from 'node:test';
import assert from 'node:assert/strict';
import { runEducationalCode } from './codeRunner';

test('Python subset executes loops, functions, and print', () => {
  const py = `
def square(n):
    return n * n

total = 0
for i in range(1, 5):
    total += square(i)
print("Total:", total)
`;
  const res = runEducationalCode(py, 'python');
  assert.equal(res.ok, true);
  assert.deepEqual(res.stdout, ['Total: 30']);
});

test('C++ subset executes main, vectors, and cout', () => {
  const cpp = `
#include <iostream>
using namespace std;
int main() {
    int sum = 0;
    for (int i = 1; i <= 4; i++) {
        sum += i * 2;
    }
    cout << "Sum:" << sum << endl;
    return 0;
}
`;
  const res = runEducationalCode(cpp, 'cpp');
  assert.equal(res.ok, true);
  assert.deepEqual(res.stdout, ['Sum: 20']);
});

test('Python infinite loop is caught cleanly by step budget', () => {
  const py = `
while True:
    x = 1
`;
  const res = runEducationalCode(py, 'python');
  assert.equal(res.ok, false);
  assert.ok(res.error && res.error.includes('step limit'));
});
