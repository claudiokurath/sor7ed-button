import test from 'node:test'
import assert from 'node:assert/strict'
import { animalKeys, questions, scoreAnimals } from './procrastination.ts'

test('each animal can win all six votes', () => {
  for (const animal of animalKeys) {
    const result = scoreAnimals(Array(6).fill(animal))
    assert.equal(result.winner, animal)
    assert.equal(result.counts[animal], 6)
    assert.deepEqual(result.tied, [animal])
  }
})
test('tie winner follows answer order rather than animal key order', () => {
  const result = scoreAnimals(['squirrel', 'bear', 'bear', 'squirrel', 'magpie', 'possum'])
  assert.equal(result.winner, 'squirrel')
  assert.deepEqual(result.tied, ['bear', 'squirrel'])
  assert.equal(Object.values(result.counts).reduce((a, b) => a + b, 0), 6)
})
test('a later leading animal wins without ties', () => {
  const result = scoreAnimals(['bear', 'magpie', 'magpie', 'magpie', 'squirrel', 'possum'])
  assert.equal(result.winner, 'magpie')
  assert.equal(result.counts.magpie, 3)
})
test('incomplete and invalid results cannot be scored', () => {
  assert.throws(() => scoreAnimals([]))
  assert.throws(() => scoreAnimals(['bear', 'bear', 'bear', 'bear', 'bear', null]))
})
test('all six questions offer each outcome exactly once', () => {
  assert.equal(questions.length, 6)
  for (const question of questions) assert.deepEqual(question.choices.map(choice => choice[1]), animalKeys)
})
