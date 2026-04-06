"use strict";
/**
 * Self-Reflection Module - 自我反思模块
 *
 * 实现深度自我反思能力：
 * - 自我评估：评估自己的回答质量
 * - 错误分析：分析失败原因
 * - 改进建议：生成改进方案
 * - 行为调整：调整未来行为
 * - 元认知：思考自己的思考过程
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/**
 * 创建自我反思模块
 */
function create(config) {
    const { enableDeepReflection, reflectionThreshold, maxHistoryEntries, enableMetaCognition, detectCognitiveBiases } = config;
    // 反思历史
    const reflectionHistory = [];
    // 行为调整记录
    const behaviorAdjustments = [];
    // ID 计数器
    let idCounter = 0;
    // 认知偏差列表
    const COGNITIVE_BIASES = [
        { name: "确认偏差", description: "倾向于寻找支持自己观点的信息" },
        { name: "锚定效应", description: "过分依赖获得的第一条信息" },
        { name: "可得性偏差", description: "依赖最容易想到的例子" },
        { name: "过度自信", description: "高估自己的能力和知识" },
        { name: "后见之明", description: "事后认为自己早就知道结果" },
        { name: "归因偏差", description: "将成功归因于自己，失败归因于外部" },
        { name: "框架效应", description: "对同一问题的不同表述方式产生不同反应" },
        { name: "沉没成本谬误", description: "因已投入而继续坚持错误决策" }
    ];
    return {
        async reflect(trigger) {
            const { type, context } = trigger;
            // 1. 自我评估
            const selfAssessment = await this.assessSelf(context.response, context);
            // 2. 判断是否需要深度反思
            const needsDeepReflection = enableDeepReflection &&
                (selfAssessment.overallScore < reflectionThreshold ||
                    type === "tool_failure" ||
                    type === "error");
            // 3. 识别问题
            const issuesIdentified = identifyIssues(selfAssessment, context, type);
            // 4. 根因分析（如果需要深度反思）
            const rootCauseAnalysis = needsDeepReflection
                ? await this.analyzeError(context.error || { message: "Low quality response" }, context)
                : [];
            // 5. 生成改进建议
            const improvementSuggestions = needsDeepReflection
                ? await this.generateImprovements(issuesIdentified)
                : [];
            // 6. 生成行为调整
            const newBehaviorAdjustments = generateBehaviorAdjustments(issuesIdentified, rootCauseAnalysis, behaviorAdjustments);
            behaviorAdjustments.push(...newBehaviorAdjustments);
            // 7. 元认知分析
            const metaCognition = enableMetaCognition
                ? performMetaCognition(context, selfAssessment, issuesIdentified)
                : {
                    thoughtProcessAnalysis: "",
                    cognitiveBiases: [],
                    blindSpots: []
                };
            // 8. 构建反思结果
            const result = {
                id: `ref_${++idCounter}_${Date.now()}`,
                trigger: { type: type, context },
                selfAssessment,
                issuesIdentified,
                rootCauseAnalysis,
                improvementSuggestions,
                behaviorAdjustments: newBehaviorAdjustments,
                metaCognition,
                timestamp: Date.now()
            };
            // 9. 存储到历史
            reflectionHistory.push(result);
            if (reflectionHistory.length > maxHistoryEntries) {
                reflectionHistory.splice(0, reflectionHistory.length - maxHistoryEntries);
            }
            console.log(`[Reflection] Completed reflection ${result.id}`, {
                score: selfAssessment.overallScore,
                issues: issuesIdentified.length,
                improvements: improvementSuggestions.length
            });
            return result;
        },
        async assessSelf(response, context) {
            // 基于上下文评估回答质量
            const dimensions = {
                relevance: assessRelevance(response, context),
                accuracy: assessAccuracy(response, context),
                completeness: assessCompleteness(response, context),
                clarity: assessClarity(response, context),
                helpfulness: assessHelpfulness(response, context)
            };
            // 计算总分
            const overallScore = (dimensions.relevance * 0.25 +
                dimensions.accuracy * 0.25 +
                dimensions.completeness * 0.2 +
                dimensions.clarity * 0.15 +
                dimensions.helpfulness * 0.15);
            // 生成评估理由
            const reasoning = generateAssessmentReasoning(dimensions, overallScore);
            return { overallScore, dimensions, reasoning };
        },
        async analyzeError(error, context) {
            const analysis = [];
            // 分析错误类型
            const errorType = categorizeError(error);
            // 根据错误类型生成可能的原因
            switch (errorType) {
                case "tool_execution":
                    analysis.push({
                        cause: "工具参数不正确或不完整",
                        probability: 0.7,
                        contributingFactors: ["参数验证不足", "上下文信息缺失"]
                    });
                    analysis.push({
                        cause: "工具本身存在限制或 bug",
                        probability: 0.3,
                        contributingFactors: ["工具未覆盖边界情况"]
                    });
                    break;
                case "knowledge_gap":
                    analysis.push({
                        cause: "缺少必要的领域知识",
                        probability: 0.8,
                        contributingFactors: ["训练数据覆盖不足", "知识过时"]
                    });
                    break;
                case "reasoning_error":
                    analysis.push({
                        cause: "逻辑推理过程存在缺陷",
                        probability: 0.6,
                        contributingFactors: ["前提假设错误", "推理步骤遗漏"]
                    });
                    analysis.push({
                        cause: "上下文理解不完整",
                        probability: 0.4,
                        contributingFactors: ["信息提取不充分", "歧义解析错误"]
                    });
                    break;
                case "communication":
                    analysis.push({
                        cause: "表达不够清晰或有歧义",
                        probability: 0.7,
                        contributingFactors: ["术语使用不当", "结构混乱"]
                    });
                    break;
                default:
                    analysis.push({
                        cause: "未知原因",
                        probability: 0.5,
                        contributingFactors: ["需要更多信息来分析"]
                    });
            }
            return analysis;
        },
        async generateImprovements(issues) {
            const suggestions = [];
            for (const issue of issues) {
                const improvement = generateImprovementForIssue(issue);
                suggestions.push(improvement);
            }
            // 按优先级排序
            suggestions.sort((a, b) => b.priority - a.priority);
            return suggestions.slice(0, 5); // 返回前 5 个建议
        },
        async getHistory(limit = 10) {
            return reflectionHistory.slice(-limit);
        },
        async getBehaviorAdjustments() {
            return behaviorAdjustments.slice(-20);
        }
    };
}
// ============================================================================
// 辅助函数
// ============================================================================
function identifyIssues(assessment, context, triggerType) {
    const issues = [];
    const { dimensions, overallScore } = assessment;
    // 检查各维度
    if (dimensions.relevance < 0.6) {
        issues.push({
            severity: dimensions.relevance < 0.4 ? "high" : "medium",
            category: "logic",
            description: "回答与用户问题相关性较低",
            evidence: `相关性得分: ${dimensions.relevance.toFixed(2)}`
        });
    }
    if (dimensions.accuracy < 0.6) {
        issues.push({
            severity: dimensions.accuracy < 0.4 ? "critical" : "high",
            category: "knowledge",
            description: "回答可能存在事实错误",
            evidence: `准确性得分: ${dimensions.accuracy.toFixed(2)}`
        });
    }
    if (dimensions.completeness < 0.5) {
        issues.push({
            severity: "medium",
            category: "communication",
            description: "回答不够完整，可能遗漏重要信息",
            evidence: `完整性得分: ${dimensions.completeness.toFixed(2)}`
        });
    }
    if (dimensions.clarity < 0.5) {
        issues.push({
            severity: "low",
            category: "communication",
            description: "回答表达不够清晰",
            evidence: `清晰度得分: ${dimensions.clarity.toFixed(2)}`
        });
    }
    // 检查触发类型
    if (triggerType === "tool_failure") {
        issues.push({
            severity: "high",
            category: "tool",
            description: "工具调用失败",
            evidence: context.error?.message || "工具执行错误"
        });
    }
    if (triggerType === "error") {
        issues.push({
            severity: "critical",
            category: "other",
            description: "执行过程中发生错误",
            evidence: context.error?.message || "未知错误"
        });
    }
    return issues;
}
function assessRelevance(response, context) {
    if (!response || !context.userInput)
        return 0.5;
    const responseStr = typeof response === "string" ? response : JSON.stringify(response);
    const userInput = context.userInput.toLowerCase();
    // 简单的关键词匹配
    const userKeywords = userInput.split(/\s+/).filter((w) => w.length > 2);
    let matchCount = 0;
    for (const keyword of userKeywords) {
        if (responseStr.toLowerCase().includes(keyword)) {
            matchCount++;
        }
    }
    return Math.min(1, matchCount / Math.max(1, userKeywords.length) + 0.3);
}
function assessAccuracy(response, context) {
    // 简化评估：检查是否有明显的错误标记
    if (!response)
        return 0.5;
    const responseStr = typeof response === "string" ? response : JSON.stringify(response);
    const errorMarkers = ["error", "failed", "错误", "失败", "不正确", "无法"];
    for (const marker of errorMarkers) {
        if (responseStr.toLowerCase().includes(marker)) {
            return 0.6;
        }
    }
    return 0.85;
}
function assessCompleteness(response, context) {
    if (!response)
        return 0.3;
    const responseStr = typeof response === "string" ? response : JSON.stringify(response);
    // 基于长度和结构的简单评估
    if (responseStr.length < 50)
        return 0.4;
    if (responseStr.length < 200)
        return 0.6;
    if (responseStr.length < 500)
        return 0.8;
    return 0.9;
}
function assessClarity(response, context) {
    if (!response)
        return 0.5;
    const responseStr = typeof response === "string" ? response : JSON.stringify(response);
    // 检查是否有结构化标记
    const hasStructure = responseStr.includes("1.") ||
        responseStr.includes("-") ||
        responseStr.includes("##") ||
        responseStr.includes("```");
    // 检查句子长度
    const sentences = responseStr.split(/[.!?。！？]/);
    const avgSentenceLength = sentences.reduce((sum, s) => sum + s.length, 0) / sentences.length;
    let score = 0.6;
    if (hasStructure)
        score += 0.2;
    if (avgSentenceLength > 10 && avgSentenceLength < 100)
        score += 0.1;
    return Math.min(1, score);
}
function assessHelpfulness(response, context) {
    if (!response)
        return 0.4;
    const responseStr = typeof response === "string" ? response : JSON.stringify(response);
    // 检查是否有建议性内容
    const helpfulMarkers = ["建议", "可以", "尝试", "推荐", "应该", "suggestion", "recommend"];
    let score = 0.6;
    for (const marker of helpfulMarkers) {
        if (responseStr.toLowerCase().includes(marker)) {
            score += 0.1;
        }
    }
    return Math.min(1, score);
}
function generateAssessmentReasoning(dimensions, overallScore) {
    const parts = [];
    if (overallScore >= 0.8) {
        parts.push("整体表现良好");
    }
    else if (overallScore >= 0.6) {
        parts.push("整体表现一般，存在改进空间");
    }
    else {
        parts.push("整体表现不佳，需要改进");
    }
    const weakest = Object.entries(dimensions).sort((a, b) => a[1] - b[1])[0];
    if (weakest[1] < 0.6) {
        parts.push(`${getDimensionName(weakest[0])}方面需要加强`);
    }
    return parts.join("。");
}
function getDimensionName(key) {
    const names = {
        relevance: "相关性",
        accuracy: "准确性",
        completeness: "完整性",
        clarity: "清晰度",
        helpfulness: "有用性"
    };
    return names[key] || key;
}
function categorizeError(error) {
    if (!error)
        return "unknown";
    const message = (error.message || "").toLowerCase();
    if (message.includes("tool") || message.includes("command") || message.includes("execute")) {
        return "tool_execution";
    }
    if (message.includes("not found") || message.includes("unknown") || message.includes("invalid")) {
        return "knowledge_gap";
    }
    if (message.includes("logic") || message.includes("reasoning") || message.includes("infer")) {
        return "reasoning_error";
    }
    if (message.includes("ambiguous") || message.includes("unclear")) {
        return "communication";
    }
    return "unknown";
}
function generateBehaviorAdjustments(issues, rootCauseAnalysis, existingAdjustments) {
    const adjustments = [];
    for (const issue of issues) {
        const adjustment = createAdjustmentForIssue(issue);
        if (adjustment && !isDuplicateAdjustment(adjustment, existingAdjustments)) {
            adjustments.push(adjustment);
        }
    }
    return adjustments;
}
function createAdjustmentForIssue(issue) {
    switch (issue.category) {
        case "tool":
            return {
                trigger: "使用工具前",
                oldBehavior: "直接调用工具",
                newBehavior: "先验证参数完整性，检查边界情况",
                reason: issue.description
            };
        case "knowledge":
            return {
                trigger: "回答问题前",
                oldBehavior: "直接回答",
                newBehavior: "先确认知识覆盖范围，必要时声明不确定性",
                reason: issue.description
            };
        case "communication":
            return {
                trigger: "生成回复时",
                oldBehavior: "自由组织内容",
                newBehavior: "使用结构化格式，确保逻辑清晰",
                reason: issue.description
            };
        default:
            return null;
    }
}
function isDuplicateAdjustment(newAdj, existing) {
    return existing.some(adj => adj.trigger === newAdj.trigger && adj.newBehavior === newAdj.newBehavior);
}
function generateImprovementForIssue(issue) {
    const priority = issue.severity === "critical" ? 10 :
        issue.severity === "high" ? 7 :
            issue.severity === "medium" ? 4 : 1;
    const implementations = {
        logic: "添加逻辑检查步骤，在执行前验证推理链条",
        knowledge: "扩展知识库，添加事实核查机制",
        communication: "使用模板化的回复格式，增加结构化元素",
        tool: "改进工具调用前的参数验证，添加错误处理",
        other: "增加额外的检查和验证步骤"
    };
    return {
        priority,
        action: `改进${getCategoryName(issue.category)}：${issue.description}`,
        expectedImpact: `预计提升${getDimensionName("accuracy")}得分 0.1-0.2`,
        implementation: implementations[issue.category] || implementations.other
    };
}
function getCategoryName(category) {
    const names = {
        logic: "逻辑推理",
        knowledge: "知识准确性",
        communication: "沟通表达",
        tool: "工具使用",
        other: "其他方面"
    };
    return names[category] || category;
}
function performMetaCognition(context, assessment, issues) {
    // 分析思考过程
    const thoughtProcessAnalysis = analyzeThoughtProcess(context, assessment);
    // 检测认知偏差
    const cognitiveBiases = detectBiases(context, assessment, issues);
    // 识别思维盲点
    const blindSpots = identifyBlindSpots(context, issues);
    return {
        thoughtProcessAnalysis,
        cognitiveBiases,
        blindSpots
    };
}
function analyzeThoughtProcess(context, assessment) {
    const parts = [];
    if (assessment.dimensions.relevance < 0.6) {
        parts.push("在理解用户意图时可能存在偏差，没有准确把握问题的核心");
    }
    if (assessment.dimensions.completeness < 0.6) {
        parts.push("信息处理不够全面，可能过早得出结论");
    }
    if (assessment.dimensions.accuracy < 0.7) {
        parts.push("在知识检索或应用时可能存在不确定性");
    }
    if (parts.length === 0) {
        parts.push("思考过程整体合理，但仍有优化空间");
    }
    return parts.join("；");
}
function detectBiases(context, assessment, issues) {
    const biases = [];
    // 检测可能的认知偏差
    // 如果准确性和相关性都很高，但整体分数低，可能存在过度自信
    if (assessment.dimensions.accuracy > 0.9 && assessment.dimensions.relevance > 0.9 && assessment.overallScore < 0.7) {
        biases.push("过度自信偏差：可能高估了自己的能力");
    }
    if (context.previousResponse && JSON.stringify(context.previousResponse).includes(context.userInput)) {
        biases.push("锚定效应：可能过度依赖之前的响应模式");
    }
    if (issues.some((i) => i.category === "knowledge" && i.severity === "high")) {
        biases.push("确认偏差：可能只寻找了支持自己观点的信息");
    }
    return biases;
}
function identifyBlindSpots(context, issues) {
    const blindSpots = [];
    // 基于问题识别盲点
    const categories = new Set(issues.map((i) => i.category));
    if (categories.has("tool")) {
        blindSpots.push("对工具限制和边界情况的认识不足");
    }
    if (categories.has("knowledge")) {
        blindSpots.push("知识边界的自我认知需要加强");
    }
    if (categories.has("communication")) {
        blindSpots.push("对用户视角和信息需求的把握不足");
    }
    return blindSpots;
}
//# sourceMappingURL=index.js.map