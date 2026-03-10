// SVP IR - Intermediate Representation

// L5: Blueprint
export * from './l5';

// L4: Logic Chain
export * from './l4';

// L3: Logic Block
export * from './l3';

// Common types
export interface SourceMapping {
  from: {
    level: number;
    file: string;
    line: number;
    column: number;
  };
  to: {
    level: number;
    file: string;
    line: number;
    column: number;
  };
}

export interface CompileMetadata {
  compiledAt: string;
  compiler: string;
  sourceHash: string;
  upstreamHashes: Record<number, string>;
}

export interface CompileOutput<T> {
  level: number;
  data: T;
  metadata: CompileMetadata;
  mapping: SourceMapping[];
}
