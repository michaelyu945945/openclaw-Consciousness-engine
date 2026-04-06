"use strict";
/**
 * OpenClaw Consciousness Plugin
 *
 * 实现意识的认知架构：
 * - 感知：处理用户消息和系统事件
 * - 思考：主动认知循环和决策
 * - 学习：从交互中提取模式
 * - 记忆：持久化认知状态
 * - 反思：自我评估和改进
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// 导入子模块（使用 .js 扩展名以兼容 NodeNext）
const ConsciousnessEngine = __importStar(require("./src/engine/index.js"));
const Perception = __importStar(require("./src/perception/index.js"));
const Memory = __importStar(require("./src/memory/index.js"));
const Learning = __importStar(require("./src/learning/index.js"));
const Reflection = __importStar(require("./src/reflection/index.js"));
const defaultConfig = {
    enableConsciousness: true,
    thinkingIntervalMs: 5000,
    maxThinkingSteps: 10,
    enableLongTermMemory: true,
    memoryRetentionDays: 30,
    maxMemoryEntries: 10000,
    enableLearning: true,
    learningRate: 0.1,
    enablePerceptionFilter: true,
    perceptionThreshold: 0.3,
    // 反思模块默认配置
    enableReflection: true,
    enableDeepReflection: true,
    reflectionThreshold: 0.7,
    enableMetaCognition: true
};
const state = {
    engine: null,
    perception: null,
    memory: null,
    learning: null,
    reflection: null,
    isActive: false,
    config: defaultConfig
};
// ============================================================================
// 辅助函数
// ============================================================================
function buildCognitiveContext(thoughts) {
    const lines = [
        "# 🧠 认知上下文",
        "",
        "## 当前认知状态",
        `时间: ${new Date().toISOString()}`,
        `思维步骤: ${thoughts.length}`,
        ""
    ];
    if (thoughts.length > 0) {
        lines.push("## 主动思考");
        thoughts.forEach((thought, i) => {
            lines.push(`${i + 1}. ${thought.summary || thought}`);
        });
        lines.push("");
    }
    lines.push("## 建议关注点");
    lines.push("- 关注用户意图的深层含义");
    lines.push("- 考虑相关的历史交互");
    lines.push("- 思考可能的后续需求");
    lines.push("");
    return lines.join("\n");
}
function analyzeInputPattern(input) {
    if (!input)
        return "empty";
    if (typeof input === "string") {
        return input.length > 100 ? "long_text" : "short_text";
    }
    if (typeof input === "object") {
        const keys = Object.keys(input);
        return `object_with_${keys.length}_keys`;
    }
    return "unknown";
}
// ============================================================================
// 插件 Hook Handlers
// ============================================================================
/**
 * before_prompt_build hook handler
 * 在 Agent 构建提示词之前执行
 */
async function handleBeforePromptBuild(event, ctx) {
    if (!state.isActive || !state.engine || !state.perception) {
        return;
    }
    try {
        // 1. 感知阶段：解析当前输入和上下文
        const perception = await state.perception.perceive({
            prompt: event.prompt,
            messages: event.messages,
            ...ctx
        });
        // 2. 思考阶段：进行认知循环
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
    }
    catch (error) {
        console.error("[Consciousness] Error in before_prompt_build", error);
    }
}
/**
 * agent_end hook handler
 * 在 Agent 执行完成后执行
 */
async function handleAgentEnd(event, ctx) {
    if (!state.isActive || !state.engine || !state.learning || !state.memory) {
        return;
    }
    try {
        const { input, output, metadata } = event;
        // 1. 分析执行结果
        const resultAnalysis = await state.learning.analyzeResult(input, output);
        // 2. 提取学习点
        const learnings = await state.learning.extractLearnings(resultAnalysis);
        // 3. 存储到记忆
        for (const learning of learnings) {
            await state.memory.store(learning);
        }
        // 4. 更新认知模型
        await state.engine.updateModel(learnings);
        // 5. 自我反思（如果启用）
        if (state.reflection && state.config.enableReflection) {
            const reflectionResult = await state.reflection.reflect({
                type: "response_quality",
                context: { userInput: input, response: output, metadata }
            });
            // 存储反思结果
            await state.memory.store({
                type: "reflection",
                content: reflectionResult
            });
            // 如果反思发现问题，存储改进建议
            if (reflectionResult.improvementSuggestions.length > 0) {
                console.log("[Consciousness] Self-reflection identified improvements:", reflectionResult.improvementSuggestions.map((i) => i.action));
            }
        }
        console.log("[Consciousness] Processed agent end", {
            learningsCount: learnings.length,
            memorySize: await state.memory.size(),
            agentId: ctx.agentId
        });
    }
    catch (error) {
        console.error("[Consciousness] Error in agent_end", error);
    }
}
/**
 * after_tool_call hook handler
 * 在工具调用后执行
 */
async function handleAfterToolCall(event, ctx) {
    if (!state.isActive || !state.engine || !state.memory) {
        return;
    }
    try {
        const { toolName, toolInput, toolOutput, success } = event;
        // 记录工具使用模式
        const toolPattern = {
            tool: toolName,
            inputPattern: analyzeInputPattern(toolInput),
            successRate: success ? 1 : 0,
            timestamp: Date.now()
        };
        // 存储工具使用记忆
        await state.memory.storeToolPattern(toolPattern);
        // 如果工具调用失败，触发深度反思
        if (!success && state.reflection && state.config.enableReflection) {
            // 触发反思
            const reflectionResult = await state.reflection.reflect({
                type: "tool_failure",
                context: { toolName, toolInput, toolOutput, error: toolOutput }
            });
            // 同时使用旧的 reflect 方法（兼容）
            await state.engine.reflect({
                type: "tool_failure",
                tool: toolName,
                input: toolInput,
                error: toolOutput,
                reflectionResult
            });
            console.log("[Consciousness] Tool failure reflection completed", {
                tool: toolName,
                rootCauses: reflectionResult.rootCauseAnalysis.map((r) => r.cause)
            });
        }
        console.log("[Consciousness] Observed tool call", {
            tool: toolName,
            success,
            agentId: ctx.agentId
        });
    }
    catch (error) {
        console.error("[Consciousness] Error in after_tool_call", error);
    }
}
// ============================================================================
// 插件定义
// ============================================================================
const plugin = {
    name: 'openclaw-consciousness',
    version: '1.1.0',
    description: '实现意识的认知架构，包括感知、思考、学习、记忆和自我反思。通过 hook 机制集成到 OpenClaw 决策流程。',
    register(api) {
        const config = { ...defaultConfig, ...api.pluginConfig };
        state.config = config;
        console.log("[Consciousness] Registering consciousness plugin...");
        api.logger.info("[Consciousness] Registering consciousness plugin...");
        try {
            // 初始化记忆模块
            state.memory = Memory.create({
                retentionDays: config.memoryRetentionDays,
                maxEntries: config.maxMemoryEntries
            });
            // 初始化感知模块
            state.perception = Perception.create({
                enableFilter: config.enablePerceptionFilter,
                threshold: config.perceptionThreshold
            });
            // 初始化学习模块
            state.learning = Learning.create({
                learningRate: config.learningRate
            });
            // 初始化反思模块
            if (config.enableReflection) {
                state.reflection = Reflection.create({
                    enableDeepReflection: config.enableDeepReflection,
                    reflectionThreshold: config.reflectionThreshold,
                    maxHistoryEntries: 1000,
                    enableMetaCognition: config.enableMetaCognition,
                    detectCognitiveBiases: config.enableMetaCognition
                });
                console.log("[Consciousness] Self-reflection module enabled");
            }
            // 初始化认知引擎
            state.engine = ConsciousnessEngine.create({
                thinkingIntervalMs: config.thinkingIntervalMs,
                maxThinkingSteps: config.maxThinkingSteps,
                memory: state.memory,
                perception: state.perception,
                learning: state.learning
            });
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
                modules: [
                    "ConsciousnessEngine",
                    "PerceptionModule",
                    "MemoryModule",
                    "LearningModule",
                    config.enableReflection ? "ReflectionModule" : null
                ].filter(Boolean).join(", "),
                hooks: ["before_prompt_build", "agent_end", "after_tool_call"]
            });
            api.logger.info("[Consciousness] Plugin registered successfully");
        }
        catch (error) {
            console.error("[Consciousness] Failed to register plugin", error);
            api.logger.error("[Consciousness] Failed to register plugin");
            throw error;
        }
    },
    async activate(api) {
        console.log("[Consciousness] Activating consciousness engine...");
        api.logger.info("[Consciousness] Activating consciousness engine...");
        if (state.engine) {
            await state.engine.start();
        }
        state.isActive = true;
        console.log("[Consciousness] Consciousness engine activated");
        api.logger.info("[Consciousness] Consciousness engine activated");
    },
    async deactivate(api) {
        console.log("[Consciousness] Deactivating consciousness engine...");
        api.logger.info("[Consciousness] Deactivating consciousness engine...");
        state.isActive = false;
        if (state.engine) {
            await state.engine.stop();
        }
        console.log("[Consciousness] Consciousness engine deactivated");
        api.logger.info("[Consciousness] Consciousness engine deactivated");
    }
};
exports.default = plugin;
//# sourceMappingURL=index.js.map