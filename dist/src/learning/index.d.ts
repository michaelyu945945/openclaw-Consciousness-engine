/**
 * Learning Module - 学习模块
 *
 * 从交互中提取模式和学习点
 */
export interface LearningModule {
    analyzeResult(input: any, output: any): Promise<any>;
    extractLearnings(analysis: any): Promise<any[]>;
    apply(learning: any): Promise<void>;
}
export interface LearningConfig {
    learningRate: number;
}
/**
 * 创建学习模块
 */
export declare function create(config: LearningConfig): LearningConfig & LearningModule;
//# sourceMappingURL=index.d.ts.map