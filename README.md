# 🧠 OpenClaw Consciousness Engine

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License"></a>
  <a href="https://github.com/openclaw/openclaw"><img src="https://img.shields.io/badge/OpenClaw-Plugin-red.svg" alt="OpenClaw"></a>
</p>

> An OpenClaw plugin implementing a cognitive architecture for AI agents, enabling perception, active thinking, learning, memory, and self-reflection.

[English](#english) | [中文](#中文)

---

## ✨ Features | 特性

| Module | Description | 模块 | 描述 |
|--------|-------------|------|------|
| **Perception** | Filters and prioritizes incoming information | **感知模块** | 过滤和优先处理输入信息 |
| **Engine** | Active cognitive loop for reasoning | **认知引擎** | 主动思考和推理的认知循环 |
| **Memory** | Persistent storage of patterns and context | **记忆模块** | 模式与上下文的持久化存储 |
| **Learning** | Extracts patterns from interactions | **学习模块** | 从交互中提取模式 |
| **Reflection** | Self-assessment and behavior adjustment | **反思模块** | 自我评估与行为调整 |

---

## 🔄 Architecture | 架构

```
┌─────────────────────────────────────────────────────────────┐
│                    Consciousness Engine                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Perception  │→ │   Engine    │→ │   Memory    │          │
│  │  (感知)     │  │  (思考)     │  │  (记忆)     │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│         ↑                                    ↑               │
│         └──────────────┬─────────────────────┘               │
│                        ↓                                     │
│                 ┌─────────────┐                              │
│                 │  Learning   │                              │
│                 │  (学习)     │                              │
│                 └─────────────┘                              │
│                        ↑                                     │
│                        ↓                                     │
│                 ┌─────────────┐                              │
│                 │ Reflection  │                              │
│                 │  (反思)     │                              │
│                 └─────────────┘                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start | 快速开始

### Installation | 安装

```bash
npm install openclaw-consciousness
```

### Configuration | 配置

```json
{
  "plugins": {
    "consciousness": {
      "enableConsciousness": true,
      "thinkingIntervalMs": 5000,
      "maxThinkingSteps": 10,
      "enableReflection": true,
      "enableDeepReflection": true,
      "enableMetaCognition": true
    }
  }
}
```

---

## 📚 Module Details | 模块详情

### 🧠 Consciousness Engine | 认知引擎

The core cognitive loop that enables active thinking:

```typescript
const engine = ConsciousnessEngine.create({
  thinkingIntervalMs: 5000,
  maxThinkingSteps: 10
});

await engine.start();
```

### 👁️ Perception Module | 感知模块

Filters and prioritizes incoming information:

```typescript
const perception = Perception.create({
  enableFilter: true,
  threshold: 0.3
});

const perceived = await perception.perceive({ prompt, messages });
```

### 💾 Memory Module | 记忆模块

Persistent storage with retention policies:

```typescript
const memory = Memory.create({
  retentionDays: 30,
  maxEntries: 10000
});

await memory.store({ type: 'pattern', content: data });
await memory.storeToolPattern({ tool: 'bash', successRate: 0.95 });
```

### 📖 Learning Module | 学习模块

Extracts patterns from interactions:

```typescript
const learning = Learning.create({ learningRate: 0.1 });

const analysis = await learning.analyzeResult(input, output);
const learnings = await learning.extractLearnings(analysis);
```

### 🔍 Reflection Module | 反思模块

Self-assessment with multi-dimensional evaluation:

| Dimension | Weight | 维度 | 权重 |
|-----------|--------|------|------|
| Relevance | 25% | 相关性 | 25% |
| Accuracy | 25% | 准确性 | 25% |
| Completeness | 20% | 完整性 | 20% |
| Clarity | 15% | 清晰度 | 15% |
| Helpfulness | 15% | 有用性 | 15% |

```typescript
const reflection = Reflection.create({
  enableDeepReflection: true,
  reflectionThreshold: 0.7,
  enableMetaCognition: true
});

const result = await reflection.reflect({
  type: 'response_quality',
  context: { userInput, response }
});
```

---

## 🪝 Hooks

The plugin integrates via OpenClaw's hook system:

| Event | Timing | 触发时机 |
|-------|-------|----------|
| `before_prompt_build` | Before prompt construction | 构建提示词之前 |
| `agent_end` | After agent execution | Agent 执行完成后 |
| `after_tool_call` | After tool invocation | 工具调用后 |

---

## 📊 Reflection Output Example | 反思输出示例

```json
{
  "selfAssessment": {
    "overallScore": 0.85,
    "dimensions": {
      "relevance": 0.9,
      "accuracy": 0.85,
      "completeness": 0.8,
      "clarity": 0.85,
      "helpfulness": 0.85
    }
  },
  "issuesIdentified": [
    {
      "severity": "medium",
      "category": "Communication",
      "description": "Response could be more concise"
    }
  ],
  "improvementSuggestions": [
    {
      "priority": 1,
      "action": "Structure response with clear sections",
      "expectedImpact": "Better readability"
    }
  ],
  "metaCognition": {
    "cognitiveBiases": ["overconfidence"],
    "blindSpots": ["user's emotional state"]
  }
}
```

---

## 📄 License | 许可证

MIT License - see [LICENSE](LICENSE) for details.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/openclaw">OpenClaw</a>
</p>

---

# 🧠 OpenClaw Consciousness Engine

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License"></a>
  <a href="https://github.com/openclaw/openclaw"><img src="https://img.shields.io/badge/OpenClaw-Plugin-red.svg" alt="OpenClaw"></a>
</p>

> OpenClaw 意识插件 —— 为 AI Agent 赋予真正的认知能力。

---

## 🎯 简介

通过五大核心模块协同运作：

- **感知过滤信息，捕捉重点**
- **认知引擎主动思考推理**
- **记忆模块持久存储上下文**
- **学习模块从交互中提取模式**
- **反思模块评估并优化自身行为**

支持元认知、深度反思、行为自动调整。

让 AI 不仅响应，更能思考自己的思考。

---

## 🚀 快速开始

### 安装

```bash
npm install openclaw-consciousness
```

### 配置

```json
{
  "plugins": {
    "consciousness": {
      "enableConsciousness": true,
      "thinkingIntervalMs": 5000,
      "maxThinkingSteps": 10,
      "enableReflection": true,
      "enableDeepReflection": true,
      "enableMetaCognition": true
    }
  }
}
```

---

## 📂 项目结构

```
consciousness-plugin/
├── index.ts              # 插件入口
├── package.json          # 项目配置
├── openclaw.plugin.json  # OpenClaw 插件配置
├── REFLECTION_MODULE.md  # 反思模块详细文档
├── API_REFERENCE.md      # API 参考文档
└── src/
    ├── engine/           # 认知引擎
    ├── perception/      # 感知模块
    ├── memory/          # 记忆模块
    ├── learning/        # 学习模块
    └── reflection/      # 反思模块
```

---

## 🪝 Hooks

| 事件 | 触发时机 |
|------|----------|
| `before_prompt_build` | 构建提示词之前 |
| `agent_end` | Agent 执行完成后 |
| `after_tool_call` | 工具调用后 |

---

## 📄 许可证

MIT License

---

<p align="center">
  由 <a href="https://github.com/openclaw">OpenClaw</a> ❤️ 打造
</p>
