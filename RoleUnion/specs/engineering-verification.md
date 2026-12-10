# Engineering verification

## 行为

同一条已完成的工程变更记录中，每个变更规格路径只能出现一次。发现重复时，校验器拒绝该记录，并在错误信息中指出重复的路径。路径均合法且互不相同、其余字段也合法时，校验通过。

## 验收场景

1. 在其余字段均合法的已完成记录中，将 `RoleUnion/specs/a.md` 列出两次。校验失败，错误信息包含 `规格路径重复：RoleUnion/specs/a.md`。
2. 在相同条件下，分别列出 `RoleUnion/specs/a.md` 和 `RoleUnion/specs/b.md`，两者均为合法规格路径。校验通过。