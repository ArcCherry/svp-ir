# SVP-IR

Semantic Voxel Protocol - Intermediate Representation

TypeScript 类型定义和运行时验证器，用于 SVP 所有层级的 IR。

## 安装

```bash
npm install @semanticvoxelprotocol/ir
```

## 使用

```typescript
import { L5Blueprint, L4LogicChain, validateL5 } from '@semanticvoxelprotocol/ir';

// 验证 L5 蓝图
const blueprint: L5Blueprint = {
  svpVersion: "0.1.0",
  level: 5,
  project: {
    name: "My Project",
    description: "A sample project",
    version: "1.0.0"
  },
  // ...
};

const result = validateL5(blueprint);
if (!result.valid) {
  console.error(result.errors);
}
```

## 包含内容

- 类型定义 (L5-L1)
- Zod 验证 Schema
- 序列化/反序列化工具
- 源映射类型
