"use strict";
/**
 * Learning Module - 学习模块
 *
 * 从交互中提取模式和学习点
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/**
 * 创建学习模块
 */
function create(config) {
    const { learningRate } = config;
    // 存储学习历史
    const learningHistory = [];
    return {
        learningRate,
        async analyzeResult(input, output) {
            const analysis = {
                inputType: detectType(input),
                outputType: detectType(output),
                success: isSuccess(output),
                patterns: extractPatterns(input, output),
                suggestions: [],
                timestamp: Date.now()
            };
            // 分析成功/失败模式
            if (analysis.success) {
                analysis.suggestions.push({
                    type: "success_pattern",
                    content: `输入类型 ${analysis.inputType} 映射到输出类型 ${analysis.outputType} 成功`
                });
            }
            else {
                analysis.suggestions.push({
                    type: "failure_analysis",
                    content: "输出可能不完整或包含错误"
                });
            }
            return analysis;
        },
        async extractLearnings(analysis) {
            const learnings = [];
            // 从分析中提取学习点
            for (const suggestion of analysis.suggestions || []) {
                const learning = {
                    type: suggestion.type,
                    content: suggestion.content,
                    timestamp: Date.now(),
                    confidence: learningRate
                };
                learnings.push(learning);
                learningHistory.push(learning);
            }
            // 从模式中学习
            for (const pattern of analysis.patterns || []) {
                const learning = {
                    type: "pattern",
                    content: pattern,
                    timestamp: Date.now(),
                    confidence: learningRate * 0.8
                };
                learnings.push(learning);
                learningHistory.push(learning);
            }
            // 限制学习历史大小
            if (learningHistory.length > 1000) {
                learningHistory.splice(0, learningHistory.length - 1000);
            }
            return learnings;
        },
        async apply(learning) {
            // 应用学习结果到认知模型
            // 在实际实现中，这里会更新模型参数
            console.log(`[Learning] Applying learning: ${learning.type}`);
        }
    };
}
// 辅助函数
function detectType(value) {
    if (value === null || value === undefined)
        return "empty";
    if (typeof value === "string")
        return "string";
    if (typeof value === "number")
        return "number";
    if (typeof value === "boolean")
        return "boolean";
    if (Array.isArray(value))
        return "array";
    if (typeof value === "object")
        return "object";
    return "unknown";
}
function isSuccess(output) {
    if (!output)
        return false;
    // 检查是否包含错误标记
    const outputStr = JSON.stringify(output).toLowerCase();
    const errorMarkers = ["error", "fail", "exception", "错误", "失败"];
    for (const marker of errorMarkers) {
        if (outputStr.includes(marker)) {
            return false;
        }
    }
    return true;
}
function extractPatterns(input, output) {
    const patterns = [];
    // 提取输入模式
    if (typeof input === "object" && input !== null) {
        const keys = Object.keys(input);
        if (keys.length > 0) {
            patterns.push(`input_keys: ${keys.slice(0, 5).join(", ")}`);
        }
    }
    // 提取输出模式
    if (typeof output === "object" && output !== null) {
        const keys = Object.keys(output);
        if (keys.length > 0) {
            patterns.push(`output_keys: ${keys.slice(0, 5).join(", ")}`);
        }
    }
    return patterns;
}
//# sourceMappingURL=index.js.map