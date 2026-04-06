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

interface MemoryEntry {
  id: string;
  type: string;
  content: any;
  timestamp: number;
  metadata?: any;
}

/**
 * 创建记忆模块
 */
export function create(config: MemoryConfig): MemoryModule {
  const { retentionDays, maxEntries } = config;
  
  // 内存存储
  const shortTermMemory: MemoryEntry[] = [];
  const longTermMemory: MemoryEntry[] = [];
  const toolPatterns: Map<string, any[]> = new Map();
  
  let idCounter = 0;

  return {
    async store(entry: any): Promise<void> {
      const memoryEntry: MemoryEntry = {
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

    async storeToolPattern(pattern: any): Promise<void> {
      const { tool } = pattern;
      
      if (!toolPatterns.has(tool)) {
        toolPatterns.set(tool, []);
      }
      
      toolPatterns.get(tool)!.push(pattern);
      
      // 限制每个工具的模式数量
      const patterns = toolPatterns.get(tool)!;
      if (patterns.length > 100) {
        patterns.splice(0, patterns.length - 100);
      }
    },

    async search(query: string): Promise<any[]> {
      const results: MemoryEntry[] = [];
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

    async getPending(): Promise<any[]> {
      // 获取待处理的记忆条目
      return shortTermMemory
        .filter(entry => entry.type === "pending" || entry.metadata?.pending)
        .slice(0, 5);
    },

    async size(): Promise<number> {
      return shortTermMemory.length + longTermMemory.length;
    },

    async persist(): Promise<void> {
      // 在实际实现中，这里会持久化到存储
      // 目前只是内存操作，可以扩展为文件或数据库存储
      console.log(`[Memory] Persisting ${shortTermMemory.length} short-term and ${longTermMemory.length} long-term memories`);
    }
  };
}

// 辅助函数
function isImportant(entry: MemoryEntry): boolean {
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

function cleanupOldEntries(memory: MemoryEntry[], retentionDays: number): void {
  const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
  
  const index = memory.findIndex(entry => entry.timestamp >= cutoff);
  if (index > 0) {
    memory.splice(0, index);
  }
}

function matchesQuery(entry: MemoryEntry, queryLower: string): boolean {
  const contentStr = JSON.stringify(entry.content).toLowerCase();
  return contentStr.includes(queryLower);
}
