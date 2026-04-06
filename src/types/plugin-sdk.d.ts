/**
 * OpenClaw Plugin SDK Type Definitions
 * 
 * 与 OpenClaw 实际 SDK 兼容的类型声明
 */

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
  // Plugin Hook Handler Types
  // ============================================================================

  export interface PluginHookHandlerMap {
    before_model_resolve: (
      event: { prompt: string },
      ctx: PluginHookAgentContext
    ) => Promise<{ modelOverride?: string; providerOverride?: string } | void>;
    before_prompt_build: (
      event: PluginHookBeforePromptBuildEvent,
      ctx: PluginHookAgentContext
    ) => Promise<PluginHookBeforePromptBuildResult | void>;
    before_agent_start: (
      event: PluginHookBeforePromptBuildEvent,
      ctx: PluginHookAgentContext
    ) => Promise<PluginHookBeforePromptBuildResult | void>;
    llm_input: (event: unknown, ctx: PluginHookAgentContext) => Promise<void>;
    llm_output: (event: unknown, ctx: PluginHookAgentContext) => Promise<void>;
    agent_end: (
      event: PluginHookAgentEndEvent,
      ctx: PluginHookAgentContext
    ) => Promise<void>;
    before_compaction: (event: unknown, ctx: PluginHookAgentContext) => Promise<void>;
    after_compaction: (event: unknown, ctx: PluginHookAgentContext) => Promise<void>;
    before_reset: (event: unknown, ctx: PluginHookAgentContext) => Promise<void>;
    inbound_claim: (event: unknown, ctx: unknown) => Promise<unknown | void>;
    message_received: (event: unknown, ctx: unknown) => Promise<void>;
    message_sending: (event: unknown, ctx: unknown) => Promise<unknown | void>;
    message_sent: (event: unknown, ctx: unknown) => Promise<void>;
    before_tool_call: (
      event: unknown,
      ctx: PluginHookToolContext
    ) => Promise<unknown | void>;
    after_tool_call: (
      event: PluginHookAfterToolCallEvent,
      ctx: PluginHookToolContext
    ) => Promise<void>;
    tool_result_persist: (event: unknown, ctx: unknown) => unknown | void;
    before_message_write: (event: unknown, ctx: unknown) => unknown | void;
    session_start: (event: unknown, ctx: unknown) => Promise<void>;
    session_end: (event: unknown, ctx: unknown) => Promise<void>;
    subagent_spawning: (event: unknown, ctx: unknown) => Promise<unknown | void>;
    subagent_delivery_target: (event: unknown, ctx: unknown) => Promise<unknown | void>;
    subagent_spawned: (event: unknown, ctx: unknown) => Promise<void>;
    subagent_ended: (event: unknown, ctx: unknown) => Promise<void>;
    gateway_start: (event: unknown, ctx: unknown) => Promise<void>;
    gateway_stop: (event: unknown, ctx: unknown) => Promise<void>;
  }

  // ============================================================================
  // Logger
  // ============================================================================

  export interface PluginLogger {
    debug?: (message: string) => void;
    info: (message: string) => void;
    warn: (message: string) => void;
    error: (message: string) => void;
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
     * 注册 Plugin Hook
     * 这是注册 before_prompt_build, agent_end, after_tool_call 等 hooks 的正确方式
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

  // Re-export for convenience
  export type { PluginLogger };
}

declare module "openclaw/plugin-sdk/core" {
  export * from "openclaw/plugin-sdk";
}
