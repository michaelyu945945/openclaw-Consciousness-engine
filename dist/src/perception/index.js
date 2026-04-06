"use strict";
/**
 * Perception Module - 感知模块
 *
 * 处理用户消息和系统事件，提取关键信息
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/**
 * 创建感知模块
 */
function create(config) {
    const { enableFilter, threshold } = config;
    return {
        async perceive(context) {
            const { messages, userInput, systemContext, metadata } = context;
            // 提取关键信息
            const perceived = {
                // 输入分析
                input: extractInput(messages, userInput),
                // 上下文
                context: {
                    conversationHistory: extractConversationHistory(messages),
                    systemState: systemContext || {},
                    metadata: metadata || {}
                },
                // 感知时间
                timestamp: Date.now(),
                // 重要性评分
                importance: calculateImportance(context)
            };
            // 应用过滤器
            if (enableFilter && perceived.importance < threshold) {
                perceived.importance = 0;
            }
            return perceived;
        },
        filter(input) {
            if (!enableFilter)
                return true;
            const importance = calculateImportance(input);
            return importance >= threshold;
        }
    };
}
// 辅助函数
function extractInput(messages, userInput) {
    if (userInput)
        return userInput;
    if (messages && messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        return lastMessage.content || "";
    }
    return "";
}
function extractConversationHistory(messages) {
    if (!messages || messages.length === 0)
        return [];
    return messages.slice(-10).map(msg => ({
        role: msg.role,
        summary: summarizeContent(msg.content)
    }));
}
function summarizeContent(content) {
    if (!content)
        return "";
    if (content.length <= 100)
        return content;
    return content.slice(0, 97) + "...";
}
function calculateImportance(context) {
    let score = 0.5; // 基础分
    // 检查是否有用户输入
    if (context.userInput || (context.messages && context.messages.length > 0)) {
        score += 0.2;
    }
    // 检查是否有关键词
    const input = (context.userInput || "").toLowerCase();
    const importantKeywords = ["重要", "紧急", "帮忙", "错误", "问题"];
    for (const keyword of importantKeywords) {
        if (input.includes(keyword)) {
            score += 0.1;
            break;
        }
    }
    // 检查是否是系统事件
    if (context.metadata?.type === "system") {
        score += 0.1;
    }
    return Math.min(score, 1.0);
}
//# sourceMappingURL=index.js.map