// MODEL_SKIP false makes the store write every field it normalizes, equal or not, for the equal-write comparison.
declare const MODEL_SKIP: boolean;
// The Isograph runtime of refactors/pending/runtime/pico-runtime.md, reduced to what an event exercises: the record store of source nodes, normalize with its unchanged-value skip, the reader walk, resolver nodes stored in record containers, components, deleteRecord, and the garbage-collection sweep. Every engine runs this same code through the `engine` module.
import * as E from 'engine';

declare const COUNTING: boolean;

/** Totals that only the counting build increments. */
export const counters = {
  computations: 0,
  notifications: 0,
  renders: 0,
  writes: 0,
  skippedWrites: 0,
  resolverThrows: 0,
};

export type Link = { readonly entityName: string; readonly id: string };
export type LeafValue = string | number;
export type CompositeValue = Link | null | ReadonlyArray<Link>;
export type StoreValue = LeafValue | CompositeValue;

const MISSING: unique symbol = Symbol('Missing');
export type Missing = typeof MISSING;
export type Stored = StoreValue | Missing;

export const VALUE_KEY = '__value';
export const LEAF_ENTITY = 'String';

export type Presence = 'Present' | 'Absent';

export type RecordContainer = {
  presence: Presence;
  readonly sources: Map<string, E.Source<Stored>>;
  readonly derived: Map<string, ResolverNode>;
};

export type Store = Map<string, Map<string, RecordContainer>>;

export type ResolverNode = E.Derived<ResolverResult>;

export type Variables = Readonly<Record<string, string>>;
export type Data = Record<string, unknown>;

export type Selection =
  | { readonly kind: 'Scalar'; readonly field: string }
  | {
      readonly kind: 'Linked';
      readonly field: string;
      readonly selections: ReadonlyArray<Selection>;
    }
  | {
      readonly kind: 'Resolver';
      readonly alias: string;
      readonly clientField: ClientField;
    };

/** `Selector` fields are formatters that many components read and whose value rarely changes. pico-js creates their nodes with createEagerDerivedNode, and the other engines with their one kind of computed. */
export type NodeKind = 'Selector' | 'Lazy';

/** `WalkData` fields return the data object the walk assembled, as a component does; `Value` fields return their own value, which is compared with `===`. */
export type OutputKind = 'WalkData' | 'Value';

export type ResolverParam = {
  readonly data: Data;
  readonly parameters: Variables;
  readonly link: Link;
};

export type ClientField = {
  readonly parentEntityName: string;
  readonly selectableName: string;
  readonly readerAst: ReadonlyArray<Selection>;
  readonly resolver: (param: ResolverParam) => unknown;
  readonly nodeKind: NodeKind;
  readonly outputKind: OutputKind;
};

export type ReadMissingData = {
  readonly kind: 'MissingData';
  readonly reason: string;
  readonly recordLink: Link;
};
export type ReadResolverThrew = {
  readonly kind: 'ResolverThrew';
  readonly selectableName: string;
  readonly recordLink: Link;
  readonly error: unknown;
};
export type ResolverResult =
  | { readonly kind: 'Ok'; readonly origin: 'WalkData'; readonly value: Data }
  | {
      readonly kind: 'Ok';
      readonly origin: 'ResolverValue';
      readonly value: unknown;
    }
  | ReadMissingData
  | ReadResolverThrew;

type ReadOk<T> = { readonly kind: 'Ok'; readonly value: T };
type ReadResult<T> = ReadOk<T> | ReadMissingData | ReadResolverThrew;

type ReadHooks = {
  readonly readValue: (record: Link, key: string) => Stored;
  readonly readResolver: (
    field: ClientField,
    root: Link,
    variables: Variables,
  ) => ResolverResult;
};

function getOrInsert<K, V>(map: Map<K, V>, key: K, create: () => V): V {
  const existing = map.get(key);
  if (existing !== undefined) {
    return existing;
  }
  const created = create();
  map.set(key, created);
  return created;
}

export function createStore(): Store {
  return new Map();
}

export function containerAt(store: Store, link: Link): RecordContainer {
  return getOrInsert(
    getOrInsert(store, link.entityName, () => new Map()),
    link.id,
    (): RecordContainer => ({
      presence: 'Absent',
      sources: new Map(),
      derived: new Map(),
    }),
  );
}

export function presentContainerAt(store: Store, link: Link): RecordContainer {
  const container = containerAt(store, link);
  container.presence = 'Present';
  return container;
}

export function sourceNodeAt(
  store: Store,
  link: Link,
  key: string,
): E.Source<Stored> {
  return getOrInsert(containerAt(store, link).sources, key, () =>
    E.createSource<Stored>(MISSING),
  );
}

export function storeValue(store: Store, link: Link, key: string): Stored {
  const source = store.get(link.entityName)?.get(link.id)?.sources.get(key);
  return source === undefined ? MISSING : E.peekSource(source);
}

export function isMissing(value: Stored): value is Missing {
  return value === MISSING;
}

function leafUnchanged(stored: StoreValue, written: StoreValue): boolean {
  return stored === written;
}

function compositeUnchanged(stored: StoreValue, written: StoreValue): boolean {
  if (stored == null || written == null) {
    return stored === written;
  }
  if (Array.isArray(stored) || Array.isArray(written)) {
    return (
      Array.isArray(stored) &&
      Array.isArray(written) &&
      stored.length === written.length &&
      written.every((item: StoreValue, index) =>
        compositeUnchanged(stored[index] as StoreValue, item),
      )
    );
  }
  return (
    typeof stored === 'object' &&
    typeof written === 'object' &&
    (stored as Link).entityName === (written as Link).entityName &&
    (stored as Link).id === (written as Link).id
  );
}

export function writeValue(
  store: Store,
  batch: E.Batch,
  link: Link,
  key: string,
  value: StoreValue,
): void {
  const source = sourceNodeAt(store, link, key);
  const stored = E.peekSource(source);
  const unchanged = key === VALUE_KEY ? leafUnchanged : compositeUnchanged;
  if (MODEL_SKIP && stored !== MISSING && unchanged(stored, value)) {
    if (COUNTING) counters.skippedWrites++;
    return;
  }
  if (COUNTING) counters.writes++;
  E.writeSource(batch, source, value);
}

/** One record of a response, after the network layer parsed it. A scalar field is written as a link to its scalar record and that record's `__value`. */
export type ResponseRecord = {
  readonly link: Link;
  readonly scalars: ReadonlyArray<readonly [string, LeafValue]>;
  readonly links: ReadonlyArray<readonly [string, CompositeValue]>;
};

export function normalize(
  store: Store,
  batch: E.Batch,
  response: ReadonlyArray<ResponseRecord>,
): void {
  for (const record of response) {
    presentContainerAt(store, record.link);
    for (const [key, value] of record.scalars) {
      const leaf: Link = {
        entityName: LEAF_ENTITY,
        id: `${record.link.entityName}:${record.link.id}.${key}`,
      };
      presentContainerAt(store, leaf);
      writeValue(store, batch, leaf, VALUE_KEY, value);
      writeValue(store, batch, record.link, key, leaf);
    }
    for (const [key, value] of record.links) {
      writeValue(store, batch, record.link, key, value);
    }
  }
}

function stableCopy(value: Variables): Variables {
  const keys = Object.keys(value).sort();
  const copy: Record<string, string> = {};
  for (const key of keys) {
    copy[key] = value[key] as string;
  }
  return copy;
}

export function resolverStoreKey(
  field: ClientField,
  variables: Variables,
): string {
  return `${field.parentEntityName}.${field.selectableName}/${JSON.stringify(stableCopy(variables))}`;
}

export function resolverNodeAt(
  store: Store,
  field: ClientField,
  root: Link,
  variables: Variables,
): ResolverNode {
  return getOrInsert(
    containerAt(store, root).derived,
    resolverStoreKey(field, variables),
    () => {
      const computation = resolverComputation(store, field, root, variables);
      return field.nodeKind === 'Selector'
        ? E.createSelector(computation)
        : E.createDerived(computation);
    },
  );
}

function resolverComputation(
  store: Store,
  field: ClientField,
  root: Link,
  variables: Variables,
): (ctx: E.Ctx, previous: ResolverResult | undefined) => ResolverResult {
  return (ctx, previous) => {
    if (COUNTING) counters.computations++;
    const hooks: ReadHooks = {
      readValue: (record, key) =>
        E.readSource(ctx, sourceNodeAt(store, record, key)),
      readResolver: (nested, nestedRoot, nestedVariables) =>
        E.readDerived(
          ctx,
          resolverNodeAt(store, nested, nestedRoot, nestedVariables),
        ),
    };
    const data = readSelectionSet(hooks, field.readerAst, root, variables);
    const result: ResolverResult =
      data.kind === 'Ok'
        ? callResolver(field, root, data.value, variables)
        : data;
    return previous !== undefined &&
      resolverResultsEqual(field, previous, result)
      ? previous
      : result;
  };
}

function callResolver(
  field: ClientField,
  root: Link,
  data: Data,
  variables: Variables,
): ResolverResult {
  try {
    const value = field.resolver({ data, parameters: variables, link: root });
    return value === data
      ? { kind: 'Ok', origin: 'WalkData', value: data }
      : { kind: 'Ok', origin: 'ResolverValue', value };
  } catch (error: unknown) {
    if (COUNTING) counters.resolverThrows++;
    return {
      kind: 'ResolverThrew',
      selectableName: field.selectableName,
      recordLink: root,
      error,
    };
  }
}

function missingData(record: Link, key: string): ReadMissingData {
  return {
    kind: 'MissingData',
    reason: `No value for ${key} on ${record.entityName}:${record.id}`,
    recordLink: record,
  };
}

const EMPTY_VARIABLES: Variables = Object.freeze({});

function childVariables(_variables: Variables): Variables {
  return { ...EMPTY_VARIABLES };
}

function readSelectionSet(
  hooks: ReadHooks,
  selections: ReadonlyArray<Selection>,
  record: Link,
  variables: Variables,
): ReadResult<Data> {
  const data: Data = {};
  for (const selection of selections) {
    switch (selection.kind) {
      case 'Scalar': {
        const value = readScalar(hooks, record, selection.field);
        if (value.kind !== 'Ok') {
          return value;
        }
        data[selection.field] = value.value;
        break;
      }
      case 'Linked': {
        const value = readLinked(hooks, selection, record, variables);
        if (value.kind !== 'Ok') {
          return value;
        }
        data[selection.field] = value.value;
        break;
      }
      case 'Resolver': {
        const value = hooks.readResolver(
          selection.clientField,
          record,
          childVariables(variables),
        );
        if (value.kind !== 'Ok') {
          return value;
        }
        data[selection.alias] = value.value;
        break;
      }
    }
  }
  return { kind: 'Ok', value: data };
}

function readScalar(
  hooks: ReadHooks,
  record: Link,
  key: string,
): ReadResult<LeafValue | null> {
  const link = hooks.readValue(record, key);
  if (link === MISSING) {
    return missingData(record, key);
  }
  if (link == null) {
    return { kind: 'Ok', value: null };
  }
  const leaf = hooks.readValue(link as Link, VALUE_KEY);
  if (leaf === MISSING) {
    return missingData(link as Link, VALUE_KEY);
  }
  return { kind: 'Ok', value: leaf as LeafValue };
}

function readLinked(
  hooks: ReadHooks,
  selection: {
    readonly field: string;
    readonly selections: ReadonlyArray<Selection>;
  },
  record: Link,
  variables: Variables,
): ReadResult<Data | null | ReadonlyArray<Data>> {
  const value = hooks.readValue(record, selection.field);
  if (value === MISSING) {
    return missingData(record, selection.field);
  }
  if (value == null) {
    return { kind: 'Ok', value: null };
  }
  if (Array.isArray(value)) {
    const items: Array<Data> = [];
    for (const link of value as ReadonlyArray<Link>) {
      const item = readSelectionSet(
        hooks,
        selection.selections,
        link,
        variables,
      );
      if (item.kind !== 'Ok') {
        return item;
      }
      items.push(item.value);
    }
    return { kind: 'Ok', value: items };
  }
  return readSelectionSet(
    hooks,
    selection.selections,
    value as Link,
    variables,
  );
}

function resolverResultsEqual(
  field: ClientField,
  previous: ResolverResult,
  next: ResolverResult,
): boolean {
  switch (previous.kind) {
    case 'Ok':
      if (next.kind !== 'Ok') {
        return false;
      }
      switch (previous.origin) {
        case 'WalkData':
          return (
            next.origin === 'WalkData' &&
            selectionSetDataAreEqual(
              field.readerAst,
              previous.value,
              next.value,
            )
          );
        case 'ResolverValue':
          return (
            next.origin === 'ResolverValue' && previous.value === next.value
          );
      }
      return false;
    case 'MissingData':
      return (
        next.kind === 'MissingData' &&
        previous.reason === next.reason &&
        previous.recordLink.entityName === next.recordLink.entityName &&
        previous.recordLink.id === next.recordLink.id
      );
    case 'ResolverThrew':
      return next.kind === 'ResolverThrew' && previous.error === next.error;
  }
}

function selectionSetDataAreEqual(
  selections: ReadonlyArray<Selection>,
  delivered: Data,
  read: Data,
): boolean {
  for (const selection of selections) {
    switch (selection.kind) {
      case 'Scalar':
        if (delivered[selection.field] !== read[selection.field]) {
          return false;
        }
        break;
      case 'Resolver':
        if (delivered[selection.alias] !== read[selection.alias]) {
          return false;
        }
        break;
      case 'Linked':
        if (
          !linkedValuesAreEqual(
            selection.selections,
            delivered[selection.field],
            read[selection.field],
          )
        ) {
          return false;
        }
        break;
    }
  }
  return true;
}

function linkedValuesAreEqual(
  selections: ReadonlyArray<Selection>,
  delivered: unknown,
  read: unknown,
): boolean {
  if (delivered == null || read == null) {
    return delivered === read;
  }
  if (Array.isArray(delivered) || Array.isArray(read)) {
    return (
      Array.isArray(delivered) &&
      Array.isArray(read) &&
      delivered.length === read.length &&
      delivered.every((item: Data, index) =>
        selectionSetDataAreEqual(selections, item, read[index] as Data),
      )
    );
  }
  return selectionSetDataAreEqual(selections, delivered as Data, read as Data);
}

const UNRENDERED: unique symbol = Symbol('Unrendered');

/** A data-reading component: one subscription to its client field's node, and the value of its last render. */
export type Component = {
  readonly node: ResolverNode;
  last: ResolverResult | typeof UNRENDERED;
  subscription: E.Subscription | undefined;
};

export function mount(
  store: Store,
  field: ClientField,
  root: Link,
  variables: Variables,
): Component {
  const node = resolverNodeAt(store, field, root, variables);
  const component: Component = {
    node,
    last: UNRENDERED,
    subscription: undefined,
  };
  component.subscription = E.subscribe(node, (value: ResolverResult) => {
    if (COUNTING) counters.notifications++;
    if (value !== component.last) {
      if (COUNTING && component.last !== UNRENDERED) counters.renders++;
      component.last = value;
    }
  });
  return component;
}

export function unmount(component: Component): void {
  if (component.subscription !== undefined) {
    E.unsubscribe(component.subscription);
    component.subscription = undefined;
  }
}

export function deleteRecord(store: Store, batch: E.Batch, link: Link): void {
  const containers = store.get(link.entityName);
  const container = containers?.get(link.id);
  if (containers === undefined || container === undefined) {
    return;
  }
  container.sources.forEach((source) => {
    if (E.peekSource(source) !== MISSING) {
      E.writeSource(batch, source, MISSING);
    }
  });
  container.derived.forEach((node) => E.disposeDerived(batch, node));
  containers.delete(link.id);
  if (containers.size === 0) {
    store.delete(link.entityName);
  }
}

/** Writes `MISSING` to every source of the record and keeps its container, so readers that hold its source nodes see the record arrive again. */
export function makeAbsent(store: Store, batch: E.Batch, link: Link): void {
  const container = store.get(link.entityName)?.get(link.id);
  if (container === undefined) {
    return;
  }
  container.presence = 'Absent';
  container.sources.forEach((source) => {
    if (E.peekSource(source) !== MISSING) {
      E.writeSource(batch, source, MISSING);
    }
  });
}

/** The garbage-collection sweep: marks every record that a retained root reaches through stored links, then deletes the rest. Returns the number of deleted records. */
export function sweep(
  store: Store,
  batch: E.Batch,
  roots: ReadonlyArray<Link>,
): number {
  const reached = new Map<string, Set<string>>();
  const worklist: Array<Link> = [...roots];
  for (;;) {
    const link = worklist.pop();
    if (link === undefined) {
      break;
    }
    const ids = getOrInsert(reached, link.entityName, () => new Set<string>());
    if (ids.has(link.id)) {
      continue;
    }
    ids.add(link.id);
    const container = store.get(link.entityName)?.get(link.id);
    if (container === undefined || container.presence === 'Absent') {
      continue;
    }
    container.sources.forEach((source) => {
      const value = E.peekSource(source);
      if (typeof value !== 'object' || value == null) {
        return;
      }
      if (Array.isArray(value)) {
        for (const item of value as ReadonlyArray<Link>) worklist.push(item);
      } else {
        worklist.push(value as Link);
      }
    });
  }
  let deleted = 0;
  store.forEach((containers, entityName) => {
    const kept = reached.get(entityName);
    containers.forEach((_container, id) => {
      if (kept?.has(id) !== true) {
        deleteRecord(store, batch, { entityName, id });
        deleted++;
      }
    });
  });
  return deleted;
}

export function storeCounts(store: Store): {
  records: number;
  sources: number;
  derived: number;
} {
  let records = 0;
  let sources = 0;
  let derived = 0;
  store.forEach((containers) =>
    containers.forEach((container) => {
      records++;
      sources += container.sources.size;
      derived += container.derived.size;
    }),
  );
  return { records, sources, derived };
}
