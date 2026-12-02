import type { MutableDerivedNode } from '../graph/nodes';
import { FLUSH_IDLE, type FLUSH_RUNNING } from '../state';

export const flushState: {
  phase: typeof FLUSH_IDLE | typeof FLUSH_RUNNING;
  // A nested pull can refresh a node before its turn and add its readers to
  // this queue. The flush clears it before delivering callbacks.
  refreshQueue: Array<MutableDerivedNode<unknown>> | undefined;
} = { phase: FLUSH_IDLE, refreshQueue: undefined };
