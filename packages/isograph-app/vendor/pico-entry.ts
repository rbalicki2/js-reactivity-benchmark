export * from './pico/index';
// The measured Pico revision has no internal counters. The driver counts application work.
export const engineCounters: Record<string, number> = {};
