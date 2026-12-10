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

test('部署指南记录生产环境、部署提交和成功时间', async () => {
  const { readFile } = await import('node:fs/promises');
  const guide = await readFile(new URL('../docs/deployment.md', import.meta.url), 'utf8');
  for (const field of ['production', 'success', 'created_at', '部署 SHA']) assert.ok(guide.includes(field), field);
});
