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
export interface ReflectionResult {
    id: string;
    trigger: {
        type: "response_quality" | "tool_failure" | "user_feedback" | "scheduled" | "error";
        context: any;
    };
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
        category: "logic" | "knowledge" | "communication" | "tool" | "other";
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
export interface ReflectionModule {
    reflect(trigger: {
        type: string;
        context: any;
    }): Promise<ReflectionResult>;
    assessSelf(response: any, context: any): Promise<ReflectionResult["selfAssessment"]>;
    analyzeError(error: any, context: any): Promise<ReflectionResult["rootCauseAnalysis"]>;
    generateImprovements(issues: any[]): Promise<ReflectionResult["improvementSuggestions"]>;
    getHistory(limit?: number): Promise<ReflectionResult[]>;
    getBehaviorAdjustments(): Promise<ReflectionResult["behaviorAdjustments"]>;
}
export interface ReflectionConfig {
    enableDeepReflection: boolean;
    reflectionThreshold: number;
    maxHistoryEntries: number;
    enableMetaCognition: boolean;
    detectCognitiveBiases: boolean;
}
/**
 * 创建自我反思模块
 */
export declare function create(config: ReflectionConfig): ReflectionModule;
//# sourceMappingURL=index.d.ts.map