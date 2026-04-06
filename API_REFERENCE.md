# OpenClaw Plugin API 完整参考

## 问题：`api.log` 是 undefined

**原因**：正确的属性名是 `api.logger`，不是 `api.log`。

## OpenClawPluginApi 完整接口

```typescript
interface OpenClawPluginApi {
  // ============ 基本属性 ============
  id: string;                    // 插件 ID
  name: string;                  // 插件名称
  version?: string;              // 插件版本
  description?: string;          // 插件描述
  source: string;                // 插件来源路径
  rootDir?: string;              // 插件根目录
  registrationMode: "full" | "setup-only" | "setup-runtime";
  
  // ============ 配置 ============
  config: OpenClawConfig;        // OpenClaw 全局配置
  pluginConfig?: Record<string, unknown>;  // 插件自己的配置
  
  // ============ 运行时 ============
  runtime: PluginRuntime;        // 运行时助手
  
  // ============ 日志 (注意：是 logger，不是 log) ============
  logger: PluginLogger;          // ⭐ 正确：api.logger.info("...")
                                 // ❌ 错误：api.log.info("...")  // undefined!
  
  // ============ 注册 Plugin Hooks (Agent 级别事件) ============
  on<K extends PluginHookName>(
    hookName: K,
    handler: PluginHookHandlerMap[K],
    opts?: { priority?: number }
  ): void;
  
  // ============ 注册 Internal Hooks (Gateway 级别事件) ============
  registerHook(
    events: string | string[], 
    handler: InternalHookHandler, 
    opts?: OpenClawPluginHookOptions
  ): void;
  
  // ============ 注册工具 ============
  registerTool(
    tool: AnyAgentTool | OpenClawPluginToolFactory, 
    opts?: OpenClawPluginToolOptions
  ): void;
  
  // ============ 注册 HTTP 路由 ============
  registerHttpRoute(params: OpenClawPluginHttpRouteParams): void;
  
  // ============ 注册 Channel ============
  registerChannel(
    registration: OpenClawPluginChannelRegistration | ChannelPlugin
  ): void;
  
  // ============ 注册 Gateway 方法 ============
  registerGatewayMethod(method: string, handler: GatewayRequestHandler): void;
  
  // ============ 注册 CLI 命令 ============
  registerCli(
    registrar: OpenClawPluginCliRegistrar, 
    opts?: { commands?: string[] }
  ): void;
  
  // ============ 注册后台服务 ============
  registerService(service: OpenClawPluginService): void;
  
  // ============ 注册 Provider ============
  registerProvider(provider: ProviderPlugin): void;
  registerSpeechProvider(provider: SpeechProviderPlugin): void;
  registerMediaUnderstandingProvider(provider: MediaUnderstandingProviderPlugin): void;
  registerImageGenerationProvider(provider: ImageGenerationProviderPlugin): void;
  registerWebSearchProvider(provider: WebSearchProviderPlugin): void;
  
  // ============ 其他 ============
  registerInteractiveHandler(registration: PluginInteractiveHandlerRegistration): void;
  onConversationBindingResolved(handler: (event: PluginConversationBindingResolvedEvent) => void | Promise<void>): void;
  registerCommand(command: OpenClawPluginCommandDefinition): void;
  registerContextEngine(id: string, factory: ContextEngineFactory): void;
  registerMemoryPromptSection(builder: MemoryPromptSectionBuilder): void;
  resolvePath(input: string): string;
}
```

## PluginLogger 接口

```typescript
interface PluginLogger {
  debug?: (message: string) => void;
  info: (message: string) => void;    // ⭐ 必须存在
  warn: (message: string) => void;
  error: (message: string) => void;
}
```

## Plugin Hooks 可用名称

```typescript
type PluginHookName =
  | "before_model_resolve"      // 模型解析前
  | "before_prompt_build"       // Prompt 构建前 ⭐ 常用
  | "before_agent_start"        // Agent 启动前
  | "llm_input"                 // LLM 输入
  | "llm_output"                // LLM 输出
  | "agent_end"                 // Agent 结束后 ⭐ 常用
  | "before_compaction"         // 压缩前
  | "after_compaction"          // 压缩后
  | "before_reset"              // 重置前
  | "inbound_claim"             // 入站声明
  | "message_received"          // 消息接收
  | "message_sending"           // 消息发送中
  | "message_sent"              // 消息已发送
  | "before_tool_call"          // 工具调用前
  | "after_tool_call"           // 工具调用后 ⭐ 常用
  | "tool_result_persist"       // 工具结果持久化
  | "before_message_write"      // 消息写入前
  | "session_start"             // 会话开始
  | "session_end"               // 会话结束
  | "subagent_spawning"         // 子 Agent 生成
  | "subagent_delivery_target"  // 子 Agent 交付目标
  | "subagent_spawned"          // 子 Agent 已生成
  | "subagent_ended"            // 子 Agent 已结束
  | "gateway_start"             // Gateway 启动
  | "gateway_stop";             // Gateway 停止
```

## Hook Handler 签名

### before_prompt_build

```typescript
async function handleBeforePromptBuild(
  event: PluginHookBeforePromptBuildEvent,  // { prompt: string, messages: unknown[] }
  ctx: PluginHookAgentContext               // { agentId, sessionKey, sessionId, ... }
): Promise<PluginHookBeforePromptBuildResult | void> {
  // 返回值可以修改 prompt
  return {
    systemPrompt?: string;      // 替换系统提示词
    prependContext?: string;    // 在系统提示词前添加内容
    appendContext?: string;     // 在系统提示词后添加内容
    prompt?: string;            // 修改用户 prompt
    messages?: unknown[];       // 修改消息列表
  };
}
```

### agent_end

```typescript
async function handleAgentEnd(
  event: PluginHookAgentEndEvent,  // { input, output, metadata, error, duration }
  ctx: PluginHookAgentContext
): Promise<void> {
  // 无返回值，用于后处理
}
```

### after_tool_call

```typescript
async function handleAfterToolCall(
  event: PluginHookAfterToolCallEvent,  // { toolName, toolInput, toolOutput, success, error }
  ctx: PluginHookToolContext            // { agentId, sessionKey, toolName, ... }
): Promise<void> {
  // 无返回值，用于观察工具调用
}
```

## 完整可工作的示例

```typescript
import type {
  OpenClawPluginApi,
  OpenClawPluginDefinition,
  PluginHookAgentContext,
  PluginHookBeforePromptBuildEvent,
  PluginHookBeforePromptBuildResult
} from 'openclaw/plugin-sdk';

// Hook Handler - 注意参数顺序是 (event, ctx)
async function handleBeforePromptBuild(
  event: PluginHookBeforePromptBuildEvent,
  ctx: PluginHookAgentContext
): Promise<PluginHookBeforePromptBuildResult | void> {
  console.log("[Plugin] before_prompt_build triggered", {
    prompt: event.prompt?.substring(0, 50),
    agentId: ctx.agentId
  });
  
  // 返回要注入的内容
  return {
    prependContext: "## 额外上下文\n这是注入的内容。\n\n"
  };
}

// 插件定义
const plugin: OpenClawPluginDefinition = {
  name: 'my-plugin',
  version: '1.0.0',
  
  register(api: OpenClawPluginApi) {
    // ⭐ 使用 api.logger，不是 api.log
    console.log("[Plugin] Registering...");
    api.logger.info("[Plugin] Registering...");
    
    // ⭐ 使用 api.on() 注册 hooks
    api.on('before_prompt_build', handleBeforePromptBuild);
    
    console.log("[Plugin] Registered successfully");
    api.logger.info("[Plugin] Registered successfully");
  },
  
  async activate(api: OpenClawPluginApi) {
    api.logger.info("[Plugin] Activated");
  }
};

export default plugin;
```

## 常见错误

| 错误写法 | 正确写法 | 说明 |
|---------|---------|------|
| `api.log.info()` | `api.logger.info()` | 属性名是 logger |
| `ctx.registerHooks(hooks)` | `api.on('hook_name', handler)` | 逐个注册 |
| `handler(ctx, params)` | `handler(event, ctx)` | 参数顺序 |
| `handler: (ctx, event) => {}` | `handler: (event, ctx) => {}` | 参数顺序 |

## 调试技巧

```typescript
register(api: OpenClawPluginApi) {
  // 打印 API 上有哪些属性
  console.log("[Plugin] API keys:", Object.keys(api));
  // 输出: ['id', 'name', 'version', 'config', 'pluginConfig', 'logger', 'on', 'registerTool', ...]
  
  // 检查 logger 是否存在
  console.log("[Plugin] logger exists:", !!api.logger);
  console.log("[Plugin] logger.info exists:", typeof api.logger?.info);
  
  // 安全调用
  api.logger?.info?.("[Plugin] Safe log");
}
```
