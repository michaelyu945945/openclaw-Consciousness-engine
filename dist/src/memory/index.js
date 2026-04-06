"use strict";
/**
 * Memory Module - 记忆模块
 *
 * 实现短期和长期记忆存储与检索
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/**
 * 创建记忆模块
 */
function create(config) {
    const { retentionDays, maxEntries } = config;
    // 内存存储
    const shortTermMemory = [];
    const longTermMemory = [];
    const toolPatterns = new Map();
    let idCounter = 0;
    return {
        async store(entry) {
            const memoryEntry = {
                id: `mem_${++idCounter}`,
                type: entry.type || "general",
                content: entry.content || entry,
                timestamp: Date.now(),
                metadata: entry.metadata
            };
            // 短期记忆
            shortTermMemory.push(memoryEntry);
            // 如果重要，同时存储到长期记忆
            if (isImportant(memoryEntry)) {
                longTermMemory.push(memoryEntry);
            }
            // 清理过期条目
            cleanupOldEntries(shortTermMemory, retentionDays);
            // 限制最大条目数
            if (shortTermMemory.length > maxEntries) {
                shortTermMemory.splice(0, shortTermMemory.length - maxEntries);
            }
        },
        async storeToolPattern(pattern) {
            const { tool } = pattern;
            if (!toolPatterns.has(tool)) {
                toolPatterns.set(tool, []);
            }
            toolPatterns.get(tool).push(pattern);
            // 限制每个工具的模式数量
            const patterns = toolPatterns.get(tool);
            if (patterns.length > 100) {
                patterns.splice(0, patterns.length - 100);
            }
        },
        async search(query) {
            const results = [];
            const queryLower = query.toLowerCase();
            // 搜索短期记忆
            for (const entry of shortTermMemory) {
                if (matchesQuery(entry, queryLower)) {
                    results.push(entry);
                }
            }
            // 搜索长期记忆
            for (const entry of longTermMemory) {
                if (matchesQuery(entry, queryLower) && !results.includes(entry)) {
                    results.push(entry);
                }
            }
            // 按时间排序，最新的在前
            results.sort((a, b) => b.timestamp - a.timestamp);
            return results.slice(0, 10);
        },
        async getPending() {
            // 获取待处理的记忆条目
            return shortTermMemory
                .filter(entry => entry.type === "pending" || entry.metadata?.pending)
                .slice(0, 5);
        },
        async size() {
            return shortTermMemory.length + longTermMemory.length;
        },
        async persist() {
            // 在实际实现中，这里会持久化到存储
            // 目前只是内存操作，可以扩展为文件或数据库存储
            console.log(`[Memory] Persisting ${shortTermMemory.length} short-term and ${longTermMemory.length} long-term memories`);
        }
    };
}
// 辅助函数
function isImportant(entry) {
    // 判断是否重要
    const importantTypes = ["reflection", "learning", "tool_pattern"];
    if (importantTypes.includes(entry.type)) {
        return true;
    }
    // 检查内容是否包含重要关键词
    const content = JSON.stringify(entry.content).toLowerCase();
    const importantKeywords = ["重要", "关键", "学习", "反思"];
    for (const keyword of importantKeywords) {
        if (content.includes(keyword)) {
            return true;
        }
    }
    return false;
}
function cleanupOldEntries(memory, retentionDays) {
    const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    const index = memory.findIndex(entry => entry.timestamp >= cutoff);
    if (index > 0) {
        memory.splice(0, index);
    }
}
function matchesQuery(entry, queryLower) {
    const contentStr = JSON.stringify(entry.content).toLowerCase();
    return contentStr.includes(queryLower);
}
//# sourceMappingURL=index.js.map