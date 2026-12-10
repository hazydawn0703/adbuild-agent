import assert from 'node:assert/strict';
import test from 'node:test';
import { validateChange } from './validate.mjs';

const scenario = { scenario: '检查工程变更', expectedResult: '每份规格只列一次' };
const execution = 'RoleUnion/specs/advertising-execution.md';
const verification = 'RoleUnion/specs/engineering-verification.md';

function completeChange(specs) {
  return {
    specs,
    tasks: [{ description: '运行回归测试', done: true }],
    design: '逐份核对规格',
    approvedAcceptance: '每份规格只核对一次',
    approvedAcceptanceEvidence: '规格校验测试',
    scenarios: [scenario],
    acceptance: [{ ...scenario, evidence: '规格校验测试' }],
  };
}

test('不同的合法规格路径通过校验', () => {
  assert.doesNotThrow(() => validateChange(completeChange([execution, verification])));
});

test('重复的规格路径被拒绝', () => {
  assert.throws(() => validateChange(completeChange([execution, execution])), { message: '规格路径重复：' + execution });
});

test('只有空白字符的场景验收证据被拒绝', () => {
  const change = completeChange([execution]);
  change.acceptance[0].evidence = ' \t\n';
  assert.throws(() => validateChange(change), { message: '工程变更需要规格、设计、已完成任务和逐项验收证据。' });
});
