/**
 * Memory Module - 记忆模块
 *
 * 实现短期和长期记忆存储与检索
 */
export interface MemoryModule {
    store(entry: any): Promise<void>;
    storeToolPattern(pattern: any): Promise<void>;
    search(query: string): Promise<any[]>;
    getPending(): Promise<any[]>;
    size(): Promise<number>;
    persist(): Promise<void>;
}
export interface MemoryConfig {
    retentionDays: number;
    maxEntries: number;
}
/**
 * 创建记忆模块
 */
export declare function create(config: MemoryConfig): MemoryModule;
//# sourceMappingURL=index.d.ts.map