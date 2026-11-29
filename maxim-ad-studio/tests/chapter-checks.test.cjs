const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = path.join(__dirname, '..', 'chapter-checks.js');
const context = vm.createContext({});
vm.runInContext(readFileSync(source, 'utf8'), context);
const evaluate = expression => JSON.parse(vm.runInContext('JSON.stringify(' + expression + ')', context));
const implemented = name => assert.equal(vm.runInContext('typeof ' + name, context), 'function', name + ' is missing');

test('each of the six school chapters has two scorable questions', () => {
  assert.equal(vm.runInContext('typeof chapterChecks', context), 'object');
  for (const id of ['brief', 'name', 'slogan', 'logo', 'layout', 'export']) {
    const questions = evaluate('chapterChecks["' + id + '"]');
    assert.equal(questions.length, 2, id);
    for (const question of questions) {
      assert.ok(question.options[question.answer], question.prompt);
      assert.ok(question.explanation, question.prompt);
    }
  }
});

test('an incomplete or out-of-range selection cannot submit an assessment', () => {
  implemented('recordChapterCheck');
  assert.equal(evaluate('recordChapterCheck("logo", [1, null])'), null);
  assert.equal(evaluate('recordChapterCheck("logo", [1, 9])'), null);
});

test('first score survives retry and the current score reflects both answers', () => {
  implemented('recordChapterCheck');
  const attempts = evaluate('(() => {' +
    'const first = recordChapterCheck("logo", [0, 2]);' +
    'const second = recordChapterCheck("logo", [1, 0], first);' +
    'return [first, second, scoreChapterCheck("logo", second.answers)];' +
    '})()');
  assert.deepEqual(attempts, [
    { firstScore: 0, answers: [0, 2] },
    { firstScore: 0, answers: [1, 0] },
    { score: 2, correct: [true, true] },
  ]);
});
