/**
 * Perception Module - 感知模块
 *
 * 处理用户消息和系统事件，提取关键信息
 */
export interface PerceptionModule {
    perceive(context: any): Promise<any>;
    filter(input: any): boolean;
}
export interface PerceptionConfig {
    enableFilter: boolean;
    threshold: number;
}
/**
 * 创建感知模块
 */
export declare function create(config: PerceptionConfig): PerceptionModule;
//# sourceMappingURL=index.d.ts.map