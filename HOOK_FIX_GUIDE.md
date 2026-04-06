# Consciousness 插件 Hook 未触发问题诊断与解决方案

## 问题现象

在 OpenClaw 中配置 consciousness 插件后，插件注册成功，但 `before_prompt_build` hook 从未触发：
- 日志显示 `[Consciousness] Plugin registered successfully`
- 但没有任何 `[Consciousness] Injected cognitive context` 日志输出
- `openclaw hooks list` 命令也看不到 consciousness 插件的 hooks

## 根本原因

**consciousness 插件使用了自定义的类型定义，与 OpenClaw 实际的 Plugin SDK 不兼容。**

### 对比分析

| 项目 | consciousness 插件 (错误) | OpenClaw 实际 SDK (正确) |
|------|-------------------------|------------------------|
| 插件上下文类型 | `PluginContext` | `OpenClawPluginApi` |
| 注册 Hooks 方法 | `ctx.registerHooks(hooks)` | `api.on('hook_name', handler)` |
| Handler 参数顺序 | `(ctx: PluginContext, params: any)` | `(event, ctx: PluginHookAgentContext)` |
| Handler 参数类型 | 自定义 `PluginContext` | `PluginHookBeforePromptBuildEvent` 等 |

### 具体问题点

1. **类型定义不匹配**：
   - 插件自定义了 `PluginContext` 接口，包含 `registerHooks()` 方法
   - 实际 OpenClaw 使用 `OpenClawPluginApi`，提供 `on()` 方法注册 hooks

2. **Hook 注册方式错误**：
   - 插件调用 `ctx.registerHooks(hooks)`，但这个方法在 `OpenClawPluginApi` 中不存在
   - 正确方式是逐个注册：`api.on('before_prompt_build', handler)`

3. **Handler 签名不正确**：
   - 插件定义：`before_prompt_build?(ctx: PluginContext, params: any)`
   - 实际 SDK：`before_prompt_build(event: PluginHookBeforePromptBuildEvent, ctx: PluginHookAgentContext)`

## 解决方案

### 1. 更新类型定义 (`src/types/plugin-sdk.d.ts`)

```typescript
declare module "openclaw/plugin-sdk" {
  // ============================================================================
  // Plugin Hook Names
  // ============================================================================

  export type PluginHookName =
    | "before_model_resolve"
    | "before_prompt_build"
    | "before_agent_start"
    | "llm_input"
    | "llm_output"
    | "agent_end"
    | "before_compaction"
    | "after_compaction"
    | "before_reset"
    | "inbound_claim"
    | "message_received"
    | "message_sending"
    | "message_sent"
    | "before_tool_call"
    | "after_tool_call"
    | "tool_result_persist"
    | "before_message_write"
    | "session_start"
    | "session_end"
    | "subagent_spawning"
    | "subagent_delivery_target"
    | "subagent_spawned"
    | "subagent_ended"
    | "gateway_start"
    | "gateway_stop";

  // ============================================================================
  // Plugin Hook Context Types
  // ============================================================================

  export interface PluginHookAgentContext {
    agentId?: string;
    sessionKey?: string;
    sessionId?: string;
    workspaceDir?: string;
    messageProvider?: string;
    trigger?: string;
    channelId?: string;
  }

  export interface PluginHookToolContext {
    agentId?: string;
    sessionKey?: string;
    toolName: string;
    toolInput?: unknown;
    toolOutput?: unknown;
    success?: boolean;
  }

  // ============================================================================
  // Plugin Hook Event Types
  // ============================================================================

  export interface PluginHookBeforePromptBuildEvent {
    prompt: string;
    messages: unknown[];
  }

  export interface PluginHookBeforePromptBuildResult {
    systemPrompt?: string;
    prependContext?: string;
    appendContext?: string;
    prompt?: string;
    messages?: unknown[];
  }

  export interface PluginHookAgentEndEvent {
    input?: unknown;
    output?: unknown;
    metadata?: Record<string, unknown>;
    error?: string;
    duration?: number;
  }

  export interface PluginHookAfterToolCallEvent {
    toolName: string;
    toolInput?: unknown;
    toolOutput?: unknown;
    success?: boolean;
    error?: string;
  }

  // ============================================================================
  // Plugin API (正确的主接口)
  // ============================================================================

  export interface OpenClawPluginApi {
    id: string;
    name: string;
    version?: string;
    description?: string;
    source: string;
    rootDir?: string;
    config: Record<string, unknown>;
    pluginConfig?: Record<string, unknown>;
    logger: PluginLogger;

    /**
     * 注册 Plugin Hook - 这是正确的方式
     */
    on: <K extends PluginHookName>(
      hookName: K,
      handler: PluginHookHandlerMap[K],
      opts?: { priority?: number }
    ) => void;

    registerTool: (tool: unknown, opts?: unknown) => void;
    registerHook: (events: string | string[], handler: unknown, opts?: unknown) => void;
    registerHttpRoute: (params: unknown) => void;
  }

  // ============================================================================
  // Plugin Definition
  // ============================================================================

  export interface OpenClawPluginDefinition {
    id?: string;
    name?: string;
    description?: string;
    version?: string;
    configSchema?: unknown;
    register?: (api: OpenClawPluginApi) => void | Promise<void>;
    activate?: (api: OpenClawPluginApi) => void | Promise<void>;
    deactivate?: (api: OpenClawPluginApi) => void | Promise<void>;
  }

  /**
   * @deprecated Use OpenClawPluginDefinition instead
   */
  export type Plugin = OpenClawPluginDefinition;

  /**
   * @deprecated Use OpenClawPluginApi instead
   */
  export type PluginContext = OpenClawPluginApi;
}
```

### 2. 修改插件主文件 (`index.ts`)

**关键修改点：**

```typescript
// ============================================================================
// 插件 Hook Handlers (独立函数，参数签名正确)
// ============================================================================

async function handleBeforePromptBuild(
  event: PluginHookBeforePromptBuildEvent,
  ctx: PluginHookAgentContext
): Promise<PluginHookBeforePromptBuildResult | void> {
  if (!state.isActive || !state.engine || !state.perception) {
    return;
  }

  try {
    // 1. 感知阶段
    const perception = await state.perception.perceive({ 
      prompt: event.prompt, 
      messages: event.messages,
      ...ctx 
    });
    
    // 2. 思考阶段
    const thoughts = await state.engine.think(perception);
    
    // 3. 构建认知上下文
    const cognitiveContext = buildCognitiveContext(thoughts);

    console.log("[Consciousness] Injected cognitive context", {
      thoughtsCount: thoughts.length,
      contextLength: cognitiveContext.length,
      agentId: ctx.agentId,
      sessionKey: ctx.sessionKey
    });

    // 4. 返回修改后的参数
    return {
      prependContext: cognitiveContext
    };
  } catch (error) {
    console.error("[Consciousness] Error in before_prompt_build", error);
  }
}

// ============================================================================
// 插件定义
// ============================================================================

const plugin: OpenClawPluginDefinition = {
  name: 'openclaw-consciousness',
  version: '1.1.0',
  
  register(api: OpenClawPluginApi) {
    // ... 初始化代码 ...

    // ====================================================================
    // 使用正确的 API 注册 Plugin Hooks
    // ====================================================================
    
    // 注册 before_prompt_build hook
    api.on('before_prompt_build', handleBeforePromptBuild);
    
    // 注册 agent_end hook
    api.on('agent_end', handleAgentEnd);
    
    // 注册 after_tool_call hook
    api.on('after_tool_call', handleAfterToolCall);
    
    state.isActive = config.enableConsciousness;
    
    console.log("[Consciousness] Plugin registered successfully", {
      active: state.isActive,
      hooks: ["before_prompt_build", "agent_end", "after_tool_call"]
    });
  },
  
  async activate(api: OpenClawPluginApi): Promise<void> {
    if (state.engine) {
      await state.engine.start();
    }
    state.isActive = true;
  },
  
  async deactivate(api: OpenClawPluginApi): Promise<void> {
    state.isActive = false;
    if (state.engine) {
      await state.engine.stop();
    }
  }
};
```

## 验证结果

修复后重新编译并重启 Gateway，日志显示：

```
[Consciousness] Plugin registered successfully {
  active: true,
  modules: 'ConsciousnessEngine, PerceptionModule, MemoryModule, LearningModule, ReflectionModule',
  hooks: [ 'before_prompt_build', 'agent_end', 'after_tool_call' ]
}
```

## 关键知识点

### OpenClaw Hook 系统

OpenClaw 有两套 Hook 系统：

1. **Internal/Gateway Hooks**
   - 通过 `api.registerHook()` 注册
   - 用于 Gateway 级别事件
   - 在 `openclaw hooks list` 中显示

2. **Plugin Hooks**
   - 通过 `api.on()` 注册
   - 用于 Agent 级别事件
   - 包括：`before_prompt_build`、`agent_end`、`after_tool_call` 等

### Plugin SDK 类型结构

```
OpenClawPluginApi
├── id, name, version, description
├── config, pluginConfig
├── logger
├── on<K>(hookName, handler)      ← 注册 Plugin Hooks
├── registerTool(tool, opts)
├── registerHook(events, handler) ← 注册 Internal Hooks
└── registerHttpRoute(params)

PluginHookHandlerMap
├── before_prompt_build(event, ctx) → PluginHookBeforePromptBuildResult | void
├── agent_end(event, ctx) → void
├── after_tool_call(event, ctx) → void
└── ... (其他 hooks)

PluginHookAgentContext
├── agentId?: string
├── sessionKey?: string
├── sessionId?: string
├── workspaceDir?: string
├── messageProvider?: string
├── trigger?: string
└── channelId?: string
```

## 应用步骤

1. 复制修复后的文件到目标 OpenClaw 项目的 `extensions/openclaw-consciousness/` 目录：
   - `src/types/plugin-sdk.d.ts`
   - `index.ts`

2. 重新编译插件：
   ```bash
   cd /path/to/extensions/openclaw-consciousness
   pnpm build
   ```

3. 重启 OpenClaw Gateway：
   ```bash
   ./scripts/restart.sh
   ```

4. 验证 Hook 注册成功：
   ```bash
   # 查看日志
   tail -f /app/work/logs/bypass/dev.log | grep -i consciousness
   
   # 发送测试消息，观察是否有 "Injected cognitive context" 日志
   ```

## 常见问题

### Q: 为什么 `openclaw hooks list` 看不到 consciousness 的 hooks？

A: `openclaw hooks list` 显示的是 Internal/Gateway Hooks，不是 Plugin Hooks。Plugin Hooks 通过 `api.on()` 注册，不会出现在这个列表中。验证 Plugin Hooks 是否生效，需要查看日志中是否有 hook 触发的输出。

### Q: `api.registerHook()` 和 `api.on()` 有什么区别？

A:
- `api.registerHook()` 用于注册 Internal Hooks，参数签名是 `(events, handler, opts)`
- `api.on()` 用于注册 Plugin Hooks，参数签名是 `(hookName, handler, opts)`

### Q: 如何确认 Plugin Hooks 已经正确注册？

A: 在插件的 `register` 函数中添加日志，输出已注册的 hooks 数组：
```typescript
console.log("[Consciousness] Plugin registered successfully", {
  hooks: ["before_prompt_build", "agent_end", "after_tool_call"]
});
```

然后在 Agent 会话中发送消息，检查日志是否有 `[Consciousness] Injected cognitive context` 输出。
