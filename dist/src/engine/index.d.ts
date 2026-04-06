/**
 * Consciousness Engine - 认知引擎核心
 *
 * 实现主动思考循环和决策
 */
import type { MemoryModule } from "../memory/index.js";
import type { PerceptionModule } from "../perception/index.js";
import type { LearningModule } from "../learning/index.js";
export interface ConsciousnessEngine {
    think(perception: any): Promise<any[]>;
    reflect(event: any): Promise<void>;
    updateModel(learnings: any[]): Promise<void>;
    start(): Promise<void>;
    stop(): Promise<void>;
}
export interface EngineConfig {
    thinkingIntervalMs: number;
    maxThinkingSteps: number;
    memory: MemoryModule;
    perception: PerceptionModule;
    learning: LearningModule;
}
/**
 * 创建认知引擎
 */
export declare function create(config: EngineConfig): ConsciousnessEngine;
//# sourceMappingURL=index.d.ts.map