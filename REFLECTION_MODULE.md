# Self-Reflection 模块说明

> 自我反思模块 - 实现 AI 的自我评估和改进能力  
> 版本: 1.1.0 | 更新时间: 2026-04-05

## 概述

Self-Reflection 模块是 Consciousness 插件的核心组件之一，实现了深度自我反思能力，让 AI 能够：

- **自我评估**：评估自己回答的质量
- **错误分析**：分析失败的根本原因
- **改进建议**：生成具体的改进方案
- **行为调整**：自动调整未来行为
- **元认知**：思考自己的思考过程，识别认知偏差

## 模块功能

### 1. 自我评估 (Self-Assessment)

对每次响应进行五维度评估：

| 维度 | 说明 | 权重 |
|------|------|------|
| Relevance (相关性) | 回答与用户问题的相关程度 | 25% |
| Accuracy (准确性) | 信息是否准确无误 | 25% |
| Completeness (完整性) | 回答是否完整 | 20% |
| Clarity (清晰度) | 表达是否清晰易懂 | 15% |
| Helpfulness (有用性) | 对用户的实际帮助程度 | 15% |

### 2. 问题识别 (Issue Identification)

自动识别以下类型的问题：

| 类型 | 说明 | 严重级别 |
|------|------|---------|
| Logic (逻辑) | 推理过程中的逻辑错误 | High/Critical |
| Knowledge (知识) | 事实错误或知识缺失 | High/Critical |
| Communication (沟通) | 表达不清晰或歧义 | Low/Medium |
| Tool (工具) | 工具使用不当或失败 | High |
| Other (其他) | 其他类型问题 | Variable |

### 3. 根因分析 (Root Cause Analysis)

当启用深度反思时，会分析问题的根本原因：

- **工具执行失败**：参数不正确、工具限制、边界情况
- **知识缺口**：训练数据不足、知识过时
- **推理错误**：前提假设错误、推理步骤遗漏
- **沟通问题**：术语不当、结构混乱

### 4. 改进建议 (Improvement Suggestions)

生成具体的改进建议，包括：

- 优先级排序
- 具体行动建议
- 预期影响
- 实施方法

### 5. 行为调整 (Behavior Adjustments)

基于反思结果自动调整行为：

```typescript
{
  trigger: "使用工具前",
  oldBehavior: "直接调用工具",
  newBehavior: "先验证参数完整性，检查边界情况",
  reason: "工具调用失败"
}
```

### 6. 元认知 (Meta-Cognition)

思考自己的思考过程：

- **思维过程分析**：分析推理链中的问题
- **认知偏差检测**：识别可能的认知偏差
  - 过度自信偏差
  - 锚定效应
  - 确认偏差
  - 可得性偏差
  - 等
- **思维盲点识别**：发现思考中的盲区

## 配置选项

```json
{
  "enableReflection": true,        // 启用自我反思
  "enableDeepReflection": true,    // 启用深度反思
  "reflectionThreshold": 0.7,      // 触发深度反思的阈值
  "enableMetaCognition": true      // 启用元认知
}
```

### 配置说明

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `enableReflection` | boolean | true | 是否启用自我反思模块 |
| `enableDeepReflection` | boolean | true | 是否对低质量响应进行深度分析 |
| `reflectionThreshold` | number | 0.7 | 触发深度反思的质量分数阈值 |
| `enableMetaCognition` | boolean | true | 是否启用元认知分析 |

## 使用场景

### 场景 1: 响应质量评估

每次 Agent 完成响应后，自动评估响应质量：

```
[Consciousness] Self-reflection completed
  - Overall Score: 0.75
  - Issues Found: 1 (medium severity)
  - Improvements: 2 suggestions
```

### 场景 2: 工具调用失败

工具调用失败时触发深度反思：

```
[Consciousness] Tool failure reflection completed
  - Tool: BashValidate
  - Root Causes:
    1. 工具参数不正确 (70% probability)
    2. 工具本身存在限制 (30% probability)
  - Behavior Adjustment: 先验证参数完整性
```

### 场景 3: 认知偏差检测

检测并报告潜在的认知偏差：

```
[Consciousness] Meta-cognition analysis
  - Cognitive Biases Detected: ["确认偏差"]
  - Blind Spots: ["对用户视角的把握不足"]
```

## API 接口

### ReflectionModule

```typescript
interface ReflectionModule {
  // 触发反思
  reflect(trigger: { type: string; context: any }): Promise<ReflectionResult>;
  
  // 自我评估
  assessSelf(response: any, context: any): Promise<SelfAssessment>;
  
  // 分析错误
  analyzeError(error: any, context: any): Promise<RootCauseAnalysis>;
  
  // 生成改进建议
  generateImprovements(issues: any[]): Promise<ImprovementSuggestion[]>;
  
  // 获取反思历史
  getHistory(limit?: number): Promise<ReflectionResult[]>;
  
  // 获取行为调整建议
  getBehaviorAdjustments(): Promise<BehaviorAdjustment[]>;
}
```

### ReflectionResult

```typescript
interface ReflectionResult {
  id: string;
  trigger: { type: string; context: any };
  selfAssessment: {
    overallScore: number;
    dimensions: {
      relevance: number;
      accuracy: number;
      completeness: number;
      clarity: number;
      helpfulness: number;
    };
    reasoning: string;
  };
  issuesIdentified: Array<{
    severity: "low" | "medium" | "high" | "critical";
    category: string;
    description: string;
    evidence: string;
  }>;
  rootCauseAnalysis: Array<{
    cause: string;
    probability: number;
    contributingFactors: string[];
  }>;
  improvementSuggestions: Array<{
    priority: number;
    action: string;
    expectedImpact: string;
    implementation: string;
  }>;
  behaviorAdjustments: Array<{
    trigger: string;
    oldBehavior: string;
    newBehavior: string;
    reason: string;
  }>;
  metaCognition: {
    thoughtProcessAnalysis: string;
    cognitiveBiases: string[];
    blindSpots: string[];
  };
  timestamp: number;
}
```

## 与其他模块的协作

```
┌─────────────────────────────────────────────────────────────┐
│                    Consciousness Plugin                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Perception  │→ │   Engine    │→ │   Memory    │          │
│  │  (感知)     │  │  (思考)     │  │  (记忆)     │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│         ↑                                    ↑               │
│         │                                    │               │
│         └──────────────┬─────────────────────┘               │
│                        │                                     │
│                        ↓                                     │
│                 ┌─────────────┐                              │
│                 │  Learning   │                              │
│                 │  (学习)     │                              │
│                 └─────────────┘                              │
│                        ↑                                     │
│                        │                                     │
│         ┌──────────────┴──────────────┐                     │
│         │                             │                      │
│         ↓                             ↓                      │
│  ┌─────────────┐              ┌─────────────┐               │
│  │ Reflection  │──────────────│ Memory      │               │
│  │  (反思)     │  存储结果    │  (存储)     │               │
│  └─────────────┘              └─────────────┘               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 工作流程

1. **触发反思**
   - Agent 执行完成后 (`agent_end` hook)
   - 工具调用失败后 (`after_tool_call` hook)
   - 定时触发（可选）

2. **自我评估**
   - 评估响应的多维度质量
   - 计算整体分数

3. **问题识别**
   - 识别具体问题
   - 分类并评级

4. **深度分析**（如果分数低于阈值）
   - 根因分析
   - 生成改进建议

5. **行为调整**
   - 记录新的行为规则
   - 指导未来行为

6. **元认知**（如果启用）
   - 分析思考过程
   - 检测认知偏差
   - 识别思维盲点

7. **存储结果**
   - 存储到记忆模块
   - 更新认知模型

---

*文档生成时间: 2026-04-05*
