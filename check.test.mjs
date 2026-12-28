import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {check} from './check.mjs'

for (const [name, a, b, codes] of [
  ['reorder', '{a} {{b}}', '{{b}} {a}', []],
  ['repeat', '{a}{a}', '{a}', ['placeholders']],
  ['syntax', '{{a}}', '{a}', ['placeholders']],
  ['empty', 'ok', '  ', ['blank']],
  ['array', [null, 2], [{}], ['type','missing']],
  ['inherited', {}, {constructor:'x'}, ['extra']]
]) test(name, () => assert.deepEqual(check(a,b).map(x => x.code), codes))

test('JSON pointer', () => assert.equal(check({'~/':1}, {})[0].path, '/~0~1'))

for (const [file, status, count] of [['zh',0,0], ['broken',1,2], ['absent',2,1]]) {
  test('CLI ' + file, () => {
    const r = spawnSync(process.execPath, ['cli.mjs','--json','examples/en.json','examples/'+file+'.json'])
    assert.equal(r.status, status)
    assert.equal(JSON.parse(r.stdout).length, count)
  })
}
