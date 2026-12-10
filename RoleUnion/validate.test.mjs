import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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

for (const [name, secondTitle, expectedStatus] of [
  ['完全同名', '保存设置', 1],
  ['仅首尾空白不同', ' 保存设置 ', 1],
  ['标题不同', '读取设置', 0],
]) {
  test('校验命令：' + name, t => {
    const dir = mkdtempSync(join(tmpdir(), 'roleunion-change-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const change = completeChange([verification]);
    change.scenarios = ['保存设置', secondTitle].map(scenario => ({ scenario, expectedResult: '设置可读取' }));
    change.acceptance = change.scenarios.map(item => ({ ...item, evidence: '已核对设置' }));
    const file = join(dir, 'change.json');
    writeFileSync(file, JSON.stringify(change));
    const cli = fileURLToPath(new URL('./validate.mjs', import.meta.url));
    const run = spawnSync(process.execPath, [cli, file], { encoding: 'utf8', cwd: new URL('../', import.meta.url) });
    assert.equal(run.status, expectedStatus, run.stderr);
    if (expectedStatus) assert.match(run.stderr, /验收场景标题重复：保存设置/);
  });
}
