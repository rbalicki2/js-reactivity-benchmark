// The app: its client fields, the server's data, the screens a session navigates through, and the scenarios S1 to S14. Every value comes from a generator seeded per process, so the processes of one block do the same work under every engine.
import type * as E from 'engine';
import {
  createStore,
  deleteRecord,
  LEAF_ENTITY,
  makeAbsent,
  mount,
  normalize,
  resolverNodeAt,
  storeCounts,
  sweep,
  unmount,
  type ClientField,
  type Component,
  type CompositeValue,
  type LeafValue,
  type Link,
  type NodeKind,
  type OutputKind,
  type ResolverParam,
  type ResponseRecord,
  type Selection,
  type Store,
  type Variables,
} from './model';

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: Rng, items: ReadonlyArray<T>): T {
  return items[Math.floor(rng() * items.length)] as T;
}

/** A Zipf-distributed index below `count`: index r has weight 1 / (r + 1). */
function zipf(rng: Rng, count: number): number {
  let total = 0;
  for (let r = 0; r < count; r++) total += 1 / (r + 1);
  let target = rng() * total;
  for (let r = 0; r < count; r++) {
    target -= 1 / (r + 1);
    if (target <= 0) return r;
  }
  return count - 1;
}

function sample<T>(rng: Rng, items: ReadonlyArray<T>, count: number): Array<T> {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy.slice(0, count);
}

const SCALAR_KEYS = [
  'f0',
  'f1',
  'f2',
  'f3',
  'f4',
  'f5',
  'f6',
  'f7',
  'f8',
  'f9',
  'f10',
  'f11',
] as const;
const ROW_SCALAR_KEYS = SCALAR_KEYS.filter((field) => field !== 'f2');
/** The scalar fields that hold strings on every entity. f2 is a timestamp, f6 a kind, f7 a priority. */
const STRING_KEYS = ['f0', 'f1', 'f3', 'f4', 'f8', 'f9', 'f10', 'f11'] as const;
const WORDS = [
  'alpha',
  'beta',
  'gamma',
  'delta',
  'omega',
  'river',
  'stone',
  'cloud',
  'ember',
  'frost',
  'grove',
  'harbor',
  'island',
  'jungle',
  'kernel',
  'lantern',
  'meadow',
  'nectar',
  'orbit',
  'prairie',
  'quartz',
  'raven',
  'summit',
  'tundra',
  'umber',
  'valley',
  'willow',
  'xenon',
  'yonder',
  'zephyr',
  'anchor',
  'bramble',
];
const KIND_COUNT = 50;
const DAY_MS = 86_400_000;
const BASE_DAY = 20_000;
/** A resolver of FormattedDate throws for this priority, about 1 item in 200. */
const THROWING_PRIORITY = 13;

function scalar(field: string): Selection {
  return { kind: 'Scalar', field };
}
function linked(
  field: string,
  selections: ReadonlyArray<Selection>,
): Selection {
  return { kind: 'Linked', field, selections };
}
function resolver(alias: string, clientField: ClientField): Selection {
  return { kind: 'Resolver', alias, clientField };
}

/** Each resolver is its own function literal, compiled from source, as each client field of an app is. */
function literal(
  name: string,
  body: string,
): (param: ResolverParam) => unknown {
  return new Function(`return function ${name}(p) { ${body} };`)() as (
    param: ResolverParam,
  ) => unknown;
}

function field(
  parentEntityName: string,
  selectableName: string,
  readerAst: ReadonlyArray<Selection>,
  body: string,
  nodeKind: NodeKind,
  outputKind: OutputKind,
): ClientField {
  return {
    parentEntityName,
    selectableName,
    readerAst,
    resolver: literal(selectableName, body),
    nodeKind,
    outputKind,
  };
}

function component(
  parentEntityName: string,
  selectableName: string,
  readerAst: ReadonlyArray<Selection>,
): ClientField {
  return field(
    parentEntityName,
    selectableName,
    readerAst,
    'return p.data;',
    'Lazy',
    'WalkData',
  );
}

export type Fields = {
  readonly itemRow: ReadonlyArray<ClientField>;
  readonly userCard: ReadonlyArray<ClientField>;
  readonly sectionHeader: ReadonlyArray<ClientField>;
  readonly screenHeader: ReadonlyArray<ClientField>;
  readonly feedList: ClientField;
  readonly searchResults: ClientField;
  readonly thread: ClientField;
  readonly sectionSummary: ClientField;
  /** One per ItemRow, at the same index, reading the same resolver nodes as that row: the author's name, the date, and the badge. */
  readonly itemCard: ReadonlyArray<ClientField>;
};

/** About 280 client fields, each with its own resolver literal. */
function makeFields(rng: Rng): Fields {
  const userName = Array.from({ length: 20 }, (_, v) =>
    field(
      'User',
      `UserName${v}`,
      [scalar('f0'), scalar('f1')],
      `return p.data.f0 + ${JSON.stringify(' ·'.repeat((v % 3) + 1))} + p.data.f1;`,
      'Selector',
      'Value',
    ),
  );
  const viewerName = field(
    'User',
    'ViewerName',
    [scalar('f0'), scalar('f1')],
    'return p.data.f1 + ", " + p.data.f0;',
    'Selector',
    'Value',
  );
  const formattedDate = Array.from({ length: 40 }, (_, v) =>
    field(
      'Item',
      `FormattedDate${v}`,
      [scalar('f2'), scalar('f7'), linked('l2', [scalar('f1')])],
      `const d = p.data; if (d.f7 === ${THROWING_PRIORITY}) { throw new Error('date ${v}'); } const t = d.f2 + (d.l2.f1 === 'UTC' ? 0 : ${(v % 12) + 1} * 3600000); return ${JSON.stringify(`d${v}:`)} + Math.floor(t / ${DAY_MS});`,
      'Selector',
      'Value',
    ),
  );
  const itemBadge = Array.from({ length: 40 }, (_, v) =>
    field(
      'Item',
      `ItemBadge${v}`,
      [scalar('f6'), linked('l2', [scalar('f5')])],
      `return p.data.l2.f5.indexOf(',k' + p.data.f6 + ',') === -1 ? '' : ${JSON.stringify(`badge${v}`)};`,
      'Selector',
      'Value',
    ),
  );
  const itemKey = field(
    'Item',
    'ItemKey',
    [scalar('f0'), scalar('f1')],
    'return p.data.f0.length + ":" + p.data.f1;',
    'Lazy',
    'Value',
  );
  const sectionTitle = Array.from({ length: 10 }, (_, v) =>
    field(
      'Section',
      `SectionTitle${v}`,
      [scalar('f0'), scalar('f1')],
      `return ${JSON.stringify(`${v}. `)} + p.data.f0.toUpperCase() + " " + p.data.f1;`,
      'Lazy',
      'Value',
    ),
  );
  const itemRow = Array.from({ length: 100 }, (_, v) => {
    // A row shows FormattedDate, not the raw timestamp f2.
    const own = sample(rng, ROW_SCALAR_KEYS, 8).map(scalar);
    const selections: Array<Selection> = [
      ...own,
      linked('l0', [
        ...sample(rng, SCALAR_KEYS, 4).map(scalar),
        resolver('name', pick(rng, userName)),
      ]),
      linked('l1', [
        ...sample(rng, SCALAR_KEYS, 4).map(scalar),
        linked('l0', sample(rng, SCALAR_KEYS, 2).map(scalar)),
      ]),
      resolver('date', pick(rng, formattedDate)),
    ];
    if (v % 3 !== 0) {
      selections.push(resolver('badge', pick(rng, itemBadge)));
    }
    return component('Item', `ItemRow${v}`, selections);
  });
  const userCard = Array.from({ length: 40 }, (_, v) =>
    component('User', `UserCard${v}`, [
      ...sample(rng, SCALAR_KEYS, 8).map(scalar),
      linked('l0', [scalar('f0'), scalar('f1'), scalar('f3')]),
      resolver('name', pick(rng, userName)),
    ]),
  );
  const sectionHeader = Array.from({ length: 20 }, (_, v) =>
    component('Section', `SectionHeader${v}`, [
      ...sample(rng, SCALAR_KEYS, 6).map(scalar),
      resolver('title', pick(rng, sectionTitle)),
      linked('l1', [scalar('f3')]),
    ]),
  );
  const screenHeader = Array.from({ length: 5 }, (_, v) =>
    component('Screen', `ScreenHeader${v}`, [
      ...sample(rng, SCALAR_KEYS, 6).map(scalar),
      linked('l0', [scalar('f0'), scalar('f1'), resolver('name', viewerName)]),
      linked('l1', [scalar('f0'), scalar('f1')]),
    ]),
  );
  const feedList = component('Section', 'FeedList', [
    linked('l0', [
      scalar('f0'),
      scalar('f1'),
      scalar('f2'),
      scalar('f3'),
      scalar('f4'),
      resolver('key', itemKey),
    ]),
  ]);
  const searchResults = field(
    'Section',
    'SearchResults',
    [linked('l0', [scalar('f0'), scalar('f1')])],
    'const q = p.parameters.query; const out = []; for (const item of p.data.l0) { if (item.f0.indexOf(q) !== -1) out.push(item.f1); } return out;',
    'Lazy',
    'Value',
  );
  const threadAst: Array<Selection> = [scalar('f0'), scalar('f1')];
  const thread = field(
    'Comment',
    'Thread',
    threadAst,
    'return p.data.l0 === null ? 1 : p.data.l0.thread + 1;',
    'Lazy',
    'Value',
  );
  threadAst.push(linked('l0', [resolver('thread', thread)]));
  // Created after every field that draws from rng, so the other fields are the same as without them.
  const itemEstimate = field(
    'Item',
    'ItemEstimate',
    [scalar('f6'), scalar('f7'), linked('l1', [scalar('f3')])],
    'return (p.data.f7 % 8) + (p.data.f6 % 5) + (p.data.l1.f3.length % 3);',
    'Lazy',
    'Value',
  );
  const sectionSummary = field(
    'Section',
    'SectionSummary',
    [scalar('f0'), linked('l0', [resolver('estimate', itemEstimate)])],
    'let total = 0; for (const item of p.data.l0) total += item.estimate; return p.data.f0 + " · " + p.data.l0.length + " items · " + total + " points";',
    'Lazy',
    'Value',
  );
  // Built from the rows without drawing from rng, so the other fields are the same as without them.
  const itemCard = itemRow.map((row, v) =>
    component('Item', `ItemCard${v}`, [
      scalar('f0'),
      scalar('f6'),
      ...row.readerAst.flatMap((selection): Array<Selection> => {
        switch (selection.kind) {
          case 'Resolver':
            return [selection];
          case 'Linked':
            return selection.field === 'l0'
              ? [
                  linked(
                    'l0',
                    selection.selections.filter(
                      (nested) => nested.kind === 'Resolver',
                    ),
                  ),
                ]
              : [];
          case 'Scalar':
            return [];
        }
      }),
    ]),
  );
  return {
    itemRow,
    userCard,
    sectionHeader,
    screenHeader,
    feedList,
    searchResults,
    thread,
    sectionSummary,
    itemCard,
  };
}

export type Size = 'small' | 'reference' | 'large';

export const SCALE: Record<Size, number> = {
  small: 1 / 3,
  reference: 1,
  large: 3,
};

/** Relay's default release buffer holds 10 queries. */
export const RETAINED_SCREENS = 10;
const FEED_ITEMS = 50;
const SECTION_ITEMS = 23;
const PAGE_ITEMS = 25;

type Topology = readonly [CompositeValue, CompositeValue, CompositeValue];

type ScreenPlan = {
  readonly index: number;
  readonly root: Link;
  readonly sections: ReadonlyArray<Link>;
  readonly items: ReadonlyArray<Link>;
  /** Every record the screen's response creates that no other screen shares. */
  readonly own: ReadonlyArray<Link>;
  readonly users: ReadonlyArray<Link>;
  readonly components: ReadonlyArray<readonly [ClientField, Link]>;
};

type MountedScreen = {
  readonly plan: ScreenPlan;
  readonly components: Array<Component>;
};

export type PreparedEvent = {
  readonly label: string;
  readonly write: (batch: E.Batch) => void;
  readonly after: (() => void) | undefined;
  readonly cleanup: (() => void) | undefined;
};

function event(
  label: string,
  write: (batch: E.Batch) => void,
  after?: () => void,
  cleanup?: () => void,
): PreparedEvent {
  return { label, write, after, cleanup };
}

export class App {
  readonly store: Store = createStore();
  readonly rng: Rng;
  readonly scale: number;
  readonly fields: Fields;
  /** The server's values that differ from `defaultScalar`, by record and key. */
  readonly server = new Map<string, Map<string, LeafValue>>();
  readonly topology = new Map<string, Topology>();
  readonly viewer: Link = { entityName: 'User', id: 'viewer' };
  readonly workspace: Link = { entityName: 'Org', id: 'workspace' };
  readonly userPool: ReadonlyArray<Link>;
  /** Retained screens, oldest first. The last one is mounted. */
  readonly retained: Array<MountedScreen> = [];
  nextScreen = 0;
  version = 0;

  constructor(seed: number, size: Size) {
    this.rng = mulberry32(seed);
    this.scale = SCALE[size];
    this.fields = makeFields(mulberry32(seed ^ 0x5bd1e995));
    this.userPool = Array.from(
      { length: Math.round(1000 * this.scale) },
      (_, i): Link => ({ entityName: 'User', id: `u${i}` }),
    );
    this.topology.set(key(this.workspace), [null, null, null]);
    this.topology.set(key(this.viewer), [this.workspace, null, null]);
    for (const user of this.userPool) {
      this.topology.set(key(user), [this.workspace, null, null]);
    }
    this.setServer(this.workspace, 'f1', 'UTC');
    this.setServer(this.workspace, 'f5', flagsString(this.rng));
  }

  get mounted(): MountedScreen {
    const screen = this.retained[this.retained.length - 1];
    if (screen === undefined) {
      throw new Error('No screen is mounted.');
    }
    return screen;
  }

  setServer(link: Link, field: string, value: LeafValue): void {
    let values = this.server.get(key(link));
    if (values === undefined) {
      values = new Map();
      this.server.set(key(link), values);
    }
    values.set(field, value);
  }

  serverScalar(link: Link, field: string): LeafValue {
    return this.server.get(key(link))?.get(field) ?? defaultScalar(link, field);
  }

  record(
    link: Link,
    overrides?: ReadonlyMap<string, LeafValue>,
  ): ResponseRecord {
    const topology = this.topology.get(key(link));
    if (topology === undefined) {
      throw new Error(`No topology for ${key(link)}.`);
    }
    return {
      link: { entityName: link.entityName, id: link.id },
      scalars: SCALAR_KEYS.map((field): readonly [string, LeafValue] => [
        field,
        overrides?.get(field) ?? this.serverScalar(link, field),
      ]),
      links: [
        ['l0', copyLinks(topology[0])],
        ['l1', copyLinks(topology[1])],
        ['l2', copyLinks(topology[2])],
      ],
    };
  }

  planScreen(index: number): ScreenPlan {
    const rng = mulberry32(index * 7919 + 17);
    const sectionCount = Math.max(3, Math.round(20 * this.scale));
    const root: Link = { entityName: 'Screen', id: `s${index}` };
    const sections: Array<Link> = [];
    const items: Array<Link> = [];
    const own: Array<Link> = [root];
    const users = new Set<Link>();
    const components: Array<readonly [ClientField, Link]> = [
      [pick(rng, this.fields.screenHeader), root],
    ];
    for (let s = 0; s < sectionCount; s++) {
      const section: Link = { entityName: 'Section', id: `s${index}c${s}` };
      const count = s === 0 ? FEED_ITEMS : SECTION_ITEMS;
      const sectionItems: Array<Link> = [];
      for (let n = 0; n < count; n++) {
        const id = `s${index}c${s}i${n}`;
        const item: Link = { entityName: 'Item', id };
        const detail: Link = { entityName: 'Detail', id: `${id}d` };
        const stats: Link = { entityName: 'Stats', id: `${id}t` };
        const author = pick(rng, this.userPool);
        users.add(author);
        this.topology.set(key(item), [author, detail, this.workspace]);
        this.topology.set(key(detail), [stats, null, null]);
        this.topology.set(key(stats), [null, null, null]);
        sectionItems.push(item);
        own.push(item, detail, stats);
        components.push([
          this.fields.itemRow[
            zipf(rng, this.fields.itemRow.length)
          ] as ClientField,
          item,
        ]);
      }
      this.topology.set(key(section), [sectionItems, this.workspace, null]);
      sections.push(section);
      items.push(...sectionItems);
      own.push(section);
      components.push([
        this.fields.sectionHeader[
          zipf(rng, this.fields.sectionHeader.length)
        ] as ClientField,
        section,
      ]);
      if (s === 0) {
        components.push([this.fields.feedList, section]);
      }
    }
    // The sidebar's users are the feed section's members (its l2), so the sweep reaches them.
    const members: Array<Link> = [];
    for (let n = 0; n < Math.round(118 * this.scale); n++) {
      const user = pick(rng, this.userPool);
      users.add(user);
      members.push(user);
      components.push([
        this.fields.userCard[
          zipf(rng, this.fields.userCard.length)
        ] as ClientField,
        user,
      ]);
    }
    const feed = sections[0] as Link;
    const feedTopology = this.topology.get(key(feed)) as Topology;
    this.topology.set(key(feed), [feedTopology[0], feedTopology[1], members]);
    this.topology.set(key(root), [this.viewer, this.workspace, sections]);
    return {
      index,
      root,
      sections,
      items,
      own,
      users: [...users],
      components,
    };
  }

  screenResponse(plan: ScreenPlan): Array<ResponseRecord> {
    return [
      ...plan.own.map((link) => this.record(link)),
      ...plan.users.map((link) => this.record(link)),
      this.record(this.viewer),
      this.record(this.workspace),
    ];
  }

  mountScreen(plan: ScreenPlan): MountedScreen {
    return {
      plan,
      components: plan.components.map(([clientField, root]) =>
        mount(this.store, clientField, root, {}),
      ),
    };
  }

  /** A navigation: the response is normalized while the old screen is mounted, then the new screen mounts and the old one unmounts. */
  navigate(): PreparedEvent {
    const plan = this.planScreen(this.nextScreen++);
    const response = this.screenResponse(plan);
    const previous = this.retained[this.retained.length - 1];
    return event(
      'navigate',
      (batch) => normalize(this.store, batch, response),
      () => {
        this.retained.push(this.mountScreen(plan));
        if (previous !== undefined) {
          previous.components.forEach(unmount);
        }
      },
    );
  }

  /** Releases the oldest retained screens beyond the buffer and deletes the records that only they reached. */
  evict(batch: E.Batch): void {
    while (this.retained.length > RETAINED_SCREENS) {
      const released = this.retained.shift() as MountedScreen;
      for (const link of released.plan.own) {
        deleteWithScalars(this.store, batch, link);
        this.topology.delete(key(link));
        this.server.delete(key(link));
      }
    }
  }

  /** The garbage-collection sweep over the retained screens' roots. */
  sweepEvent(): PreparedEvent {
    while (this.retained.length > RETAINED_SCREENS) {
      const released = this.retained.shift() as MountedScreen;
      for (const link of released.plan.own) {
        this.topology.delete(key(link));
        this.server.delete(key(link));
      }
    }
    const roots = this.retained.map((screen) => screen.plan.root);
    return event('sweep', (batch) => {
      sweep(this.store, batch, roots);
    });
  }

  run(
    prepared: PreparedEvent,
    runEvent: (handler: (batch: E.Batch) => void) => void,
  ): void {
    runEvent(prepared.write);
    prepared.after?.();
    prepared.cleanup?.();
  }

  freshString(link: Link, field: string): string {
    this.version++;
    return `${pick(this.rng, WORDS)} ${link.id}.${field}#${this.version}`;
  }

  /** A mutation response: three fields of one item on the mounted screen change. */
  mutation(item: Link): PreparedEvent {
    for (const field of ['f0', 'f1', 'f3']) {
      this.setServer(item, field, this.freshString(item, field));
    }
    const response = [this.record(item)];
    return event('mutation', (batch) => normalize(this.store, batch, response));
  }

  /** A mutation of the workspace record's flags, which every ItemBadge reads. */
  hotMutation(): PreparedEvent {
    const flags = String(this.serverScalar(this.workspace, 'f5'));
    const kind = Math.floor(this.rng() * KIND_COUNT);
    const token = `,k${kind},`;
    this.setServer(
      this.workspace,
      'f5',
      flags.includes(token) ? flags.replace(token, ',') : `${flags}k${kind},`,
    );
    const response = [this.record(this.workspace)];
    return event('hotMutation', (batch) =>
      normalize(this.store, batch, response),
    );
  }

  randomMountedItem(): Link {
    return pick(this.rng, this.mounted.plan.items);
  }

  /** A record of a random retained screen, or a user. */
  randomRecord(): Link {
    if (this.rng() < 0.15) {
      return pick(this.rng, this.userPool);
    }
    return pick(this.rng, pick(this.rng, this.retained).plan.own);
  }

  liveRecords(count: number): Array<ResponseRecord> {
    return Array.from({ length: count }, () => {
      const link = this.randomRecord();
      const fields = this.rng() < 0.5 ? 1 : 2;
      for (let f = 0; f < fields; f++) {
        const field = pick(this.rng, STRING_KEYS);
        this.setServer(link, field, this.freshString(link, field));
      }
      return this.record(link);
    });
  }
}

function key(link: Link): string {
  return `${link.entityName}:${link.id}`;
}

function copyLinks(value: CompositeValue): CompositeValue {
  if (value == null) return null;
  if (Array.isArray(value)) {
    return (value as ReadonlyArray<Link>).map((link) => ({
      entityName: link.entityName,
      id: link.id,
    }));
  }
  const link = value as Link;
  return { entityName: link.entityName, id: link.id };
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function defaultScalar(link: Link, field: string): LeafValue {
  const h = hash(`${link.id}.${field}`);
  switch (field) {
    case 'f2':
      return (
        (BASE_DAY + (h % 30)) * DAY_MS + 12 * 3_600_000 + (h % 3600) * 1000
      );
    case 'f6':
      return h % KIND_COUNT;
    case 'f7':
      return h % 200;
    default:
      return `${WORDS[h % WORDS.length] as string} ${WORDS[(h >>> 8) % WORDS.length] as string} ${link.id}`;
  }
}

function flagsString(rng: Rng): string {
  let flags = ',';
  for (let kind = 0; kind < KIND_COUNT; kind++) {
    if (rng() < 0.3) flags += `k${kind},`;
  }
  return flags;
}

function deleteWithScalars(store: Store, batch: E.Batch, link: Link): void {
  deleteRecord(store, batch, link);
  for (const field of SCALAR_KEYS) {
    deleteRecord(store, batch, {
      entityName: LEAF_ENTITY,
      id: `${link.entityName}:${link.id}.${field}`,
    });
  }
}

/**
 * When the driver calls `E.collectGarbage`: after every `events`-th timed event, and after that event's untimed cleanup, or never during the timed events. The driver also calls it after setup.
 */
export type CollectCadence =
  | { readonly kind: 'EveryEvents'; readonly events: number }
  | { readonly kind: 'Never' };

const EVERY_EVENT: CollectCadence = { kind: 'EveryEvents', events: 1 };

export type Scenario = {
  readonly name: string;
  readonly description: string;
  /** How many events the process times, including the cold event. */
  readonly events: number;
  readonly collect: CollectCadence;
  readonly sizes: ReadonlyArray<Size>;
  readonly setup: (app: App, runEvent: RunEvent) => void;
  readonly next: (app: App, index: number, runEvent: RunEvent) => PreparedEvent;
};

export type RunEvent = (handler: (batch: E.Batch) => void) => void;

export const COLD_EVENTS = 1;
export const MEASURED_EVENTS = 200;
const STANDARD_EVENTS = COLD_EVENTS + MEASURED_EVENTS;
const ALL_SIZES: ReadonlyArray<Size> = ['small', 'reference', 'large'];

/** The session every scenario but S1 and S12 starts from: 10 navigations, so 10 screens are retained and the last is mounted. */
function session(app: App, runEvent: RunEvent): void {
  for (let i = 0; i < RETAINED_SCREENS; i++) {
    app.run(app.navigate(), runEvent);
  }
}

function pagination(name: string, placement: 'Append' | 'Prepend'): Scenario {
  return {
    name,
    description: `Pagination: 25 items ${placement === 'Append' ? 'appended to' : 'prepended to'} the 50-item feed list. One list source changes, FeedList recomputes, and 25 rows mount. The page is deleted again after the event, untimed.`,
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app, index, runEvent) => {
      const plan = app.mounted.plan;
      const section = plan.sections[0] as Link;
      const original = plan.items.slice(0, FEED_ITEMS);
      const page: Array<Link> = [];
      const pageRecords: Array<Link> = [];
      for (let n = 0; n < PAGE_ITEMS; n++) {
        const id = `${section.id}p${index}n${n}`;
        const item: Link = { entityName: 'Item', id };
        const detail: Link = { entityName: 'Detail', id: `${id}d` };
        const stats: Link = { entityName: 'Stats', id: `${id}t` };
        app.topology.set(key(item), [
          pick(app.rng, app.userPool),
          detail,
          app.workspace,
        ]);
        app.topology.set(key(detail), [stats, null, null]);
        app.topology.set(key(stats), [null, null, null]);
        page.push(item);
        pageRecords.push(item, detail, stats);
      }
      const sectionTopology = app.topology.get(key(section)) as Topology;
      app.topology.set(key(section), [
        placement === 'Append'
          ? [...original, ...page]
          : [...page, ...original],
        sectionTopology[1],
        sectionTopology[2],
      ]);
      const response = [
        ...pageRecords.map((link) => app.record(link)),
        app.record(section),
      ];
      const rows: Array<Component> = [];
      return event(
        name,
        (batch) => normalize(app.store, batch, response),
        () => {
          for (const item of page) {
            rows.push(
              mount(
                app.store,
                app.fields.itemRow[
                  zipf(app.rng, app.fields.itemRow.length)
                ] as ClientField,
                item,
                {},
              ),
            );
          }
        },
        () => {
          rows.forEach(unmount);
          app.topology.set(key(section), sectionTopology);
          const restore = [app.record(section)];
          // The list is restored in one batch and the page deleted in a later one, as an app deletes records in a collection after the response that unlinked them, so no reader of the page's records still reads them when they are deleted.
          runEvent((batch) => normalize(app.store, batch, restore));
          runEvent((batch) => {
            for (const link of pageRecords) {
              deleteWithScalars(app.store, batch, link);
              app.topology.delete(key(link));
            }
          });
        },
      );
    },
  };
}

export const SCENARIOS: ReadonlyArray<Scenario> = [
  {
    name: 'S1',
    description:
      'Initial load: one response of about 1.25 screens of records (the first screen and the whole user pool) into an empty store, then the first screen mounts. Measured once per process, cold.',
    events: 1,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: () => {},
    next: (app) => {
      const plan = app.planScreen(app.nextScreen++);
      const users = new Set(plan.users);
      const response = [
        ...app.screenResponse(plan),
        ...app.userPool
          .filter((user) => !users.has(user))
          .map((user) => app.record(user)),
      ];
      return event(
        'initialLoad',
        (batch) => normalize(app.store, batch, response),
        () => {
          app.retained.push(app.mountScreen(plan));
        },
      );
    },
  },
  {
    name: 'S2',
    description:
      'Navigation: the mounted screen unmounts, a response of one screen arrives (about 30% of its records already exist with equal values), and the new screen mounts. After the event, untimed, the screen that leaves the 10-screen buffer has its records deleted.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app, _index, runEvent) => {
      const prepared = app.navigate();
      return event(prepared.label, prepared.write, prepared.after, () =>
        runEvent((batch) => app.evict(batch)),
      );
    },
  },
  pagination('S3a', 'Append'),
  pagination('S3b', 'Prepend'),
  {
    name: 'S4a',
    description:
      'Mutation response: three string fields of one item on the mounted screen change. Its row re-renders.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => app.mutation(app.randomMountedItem()),
  },
  {
    name: 'S4b',
    description:
      'Hot-record mutation: the workspace flags field changes. Every ItemBadge in every retained screen reads it; about 2% of the mounted badges change.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => app.hotMutation(),
  },
  {
    name: 'S5a',
    description:
      'Optimistic update and rollback: events alternate between an optimistic write of three fields of a mounted item and the rollback to the server values.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: optimistic('Rollback'),
  },
  {
    name: 'S5b',
    description:
      'Optimistic update and confirmation: events alternate between an optimistic write of three fields of a mounted item and the server response, which equals the optimistic values and writes nothing.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: optimistic('Confirm'),
  },
  {
    name: 'S6a',
    description:
      'Live updates, one event per message: each message changes 1 or 2 string fields of a random retained record. About 10% of records are on the mounted screen.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => {
      const response = app.liveRecords(1);
      return event('live', (batch) => normalize(app.store, batch, response));
    },
  },
  {
    name: 'S6b',
    description:
      'Live updates coalesced per frame: 10 messages per second with Poisson arrivals, grouped by 16.7 ms frame; each event is one frame with at least one message.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => {
      // Messages in a frame that has at least one: 1 + Poisson(10 / 60) beyond the first.
      const threshold = Math.exp(-10 / 60);
      let count = 1;
      let product = app.rng();
      while (product > threshold) {
        count++;
        product *= app.rng();
      }
      const response = app.liveRecords(count);
      return event('liveFrame', (batch) =>
        normalize(app.store, batch, response),
      );
    },
  },
  {
    name: 'S7',
    description:
      "Refetch that changes nothing: the mounted screen's query is fetched again and every value equals the store.",
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => {
      const response = app.screenResponse(app.mounted.plan);
      return event('refetch', (batch) => normalize(app.store, batch, response));
    },
  },
  {
    name: 'S8',
    description:
      'Write whose readers all cut off: a response changes the timestamp of 500 items by one second within the same day. Every FormattedDate that reads it recomputes to the same string; no row renders.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app) => {
      const count = Math.round(500 * app.scale);
      const targets: Array<Link> = [];
      for (
        let s = app.retained.length - 1;
        s >= 0 && targets.length < count;
        s--
      ) {
        targets.push(
          ...(app.retained[s] as MountedScreen).plan.items.slice(
            0,
            count - targets.length,
          ),
        );
      }
      for (const item of targets) {
        app.setServer(
          item,
          'f2',
          (app.serverScalar(item, 'f2') as number) + 1000,
        );
      }
      const response = targets.map((item) => app.record(item));
      return event('timestamps', (batch) =>
        normalize(app.store, batch, response),
      );
    },
  },
  {
    name: 'S9a',
    description:
      'Typing into React state: each keystroke is an event in which the graph receives nothing.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: () => event('keystroke', () => {}),
  },
  {
    name: 'S9b',
    description:
      'Search as you type: each keystroke changes the variables of SearchResults on the feed section, so the component moves to a new resolver node under a new store key. The previous node stays in its record container. A search restarts after 8 characters.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: (app, runEvent) => {
      session(app, runEvent);
      searches.set(app, { mounted: undefined, query: '' });
    },
    next: (app) => {
      const state = searches.get(app) as {
        mounted: Component | undefined;
        query: string;
      };
      state.query =
        state.query.length >= 8
          ? ''
          : state.query +
            pick(app.rng, ['a', 'e', 'i', 'o', 'r', 's', 't', 'n']);
      const section = app.mounted.plan.sections[0] as Link;
      const variables: Variables = { query: state.query };
      return event(
        'searchKeystroke',
        () => {},
        () => {
          const previous = state.mounted;
          state.mounted = mount(
            app.store,
            app.fields.searchResults,
            section,
            variables,
          );
          if (previous !== undefined) unmount(previous);
        },
      );
    },
  },
  {
    name: 'S10',
    description:
      'Disposal: the garbage-collection sweep after the oldest screen leaves the buffer. It marks from the 10 retained roots and deletes every unreached record, about one screen of composite records and their scalar records. Before each event, untimed, a navigation adds a screen.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: session,
    next: (app, _index, runEvent) => {
      app.run(app.navigate(), runEvent);
      return app.sweepEvent();
    },
  },
  {
    name: 'S13',
    description:
      'MissingData to Ok: 25 items of the mounted screen point at detail records that are absent, so their rows read MissingData. A response delivers the 25 details. After the event, untimed, the details become absent again.',
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: (app, runEvent) => {
      session(app, runEvent);
      const details = app.mounted.plan.items
        .slice(0, PAGE_ITEMS)
        .map((item) => (app.topology.get(key(item)) as Topology)[1] as Link);
      absentDetails.set(app, details);
      runEvent((batch) =>
        details.forEach((detail) => makeAbsent(app.store, batch, detail)),
      );
    },
    next: (app, _index, runEvent) => {
      const details = absentDetails.get(app) as ReadonlyArray<Link>;
      const response = details.map((detail) => app.record(detail));
      return event(
        'detailsArrive',
        (batch) => normalize(app.store, batch, response),
        undefined,
        () =>
          runEvent((batch) =>
            details.forEach((detail) => makeAbsent(app.store, batch, detail)),
          ),
      );
    },
  },
  {
    name: 'S14',
    description:
      "Move between groups: the mounted screen's sections are the columns of a board, and each column's header, SectionSummary, shows its item count and the sum of ItemEstimate over its items. Each event is a drag that moves one item from a random column to a random position in another column. The mutation response holds both columns, in board order, with their new item lists. Both headers recompute, and the moved item's ItemEstimate node, which only the headers read, loses its reader in the source column and gains one in the destination column.",
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect: EVERY_EVENT,
    setup: (app, runEvent) => {
      session(app, runEvent);
      for (const section of app.mounted.plan.sections) {
        mount(app.store, app.fields.sectionSummary, section, {});
      }
    },
    next: (app) => {
      const sections = app.mounted.plan.sections;
      const itemsOf = (section: Link) =>
        (app.topology.get(key(section)) as Topology)[0] as ReadonlyArray<Link>;
      const sources = sections.filter((section) => itemsOf(section).length > 1);
      const source = pick(app.rng, sources);
      const destination = pick(
        app.rng,
        sections.filter((section) => section !== source),
      );
      const sourceItems = [...itemsOf(source)];
      const [item] = sourceItems.splice(
        Math.floor(app.rng() * sourceItems.length),
        1,
      );
      const destinationItems = [...itemsOf(destination)];
      destinationItems.splice(
        Math.floor(app.rng() * (destinationItems.length + 1)),
        0,
        item as Link,
      );
      for (const [section, items] of [
        [source, sourceItems],
        [destination, destinationItems],
      ] as const) {
        const topology = app.topology.get(key(section)) as Topology;
        app.topology.set(key(section), [items, topology[1], topology[2]]);
      }
      const response = sections
        .filter((section) => section === source || section === destination)
        .map((section) => app.record(section));
      return event('moveItem', (batch) =>
        normalize(app.store, batch, response),
      );
    },
  },
  routeSwitch('S15a', EVERY_EVENT),
  routeSwitch('S15b', { kind: 'Never' }),
];

/** The board route of a screen: the list route's ScreenHeader and UserCards, a SectionSummary per section, and an ItemCard per item, which reads the same resolver nodes as the item's row. */
function boardRoute(
  fields: Fields,
  plan: ScreenPlan,
): ReadonlyArray<readonly [ClientField, Link]> {
  return plan.components.flatMap(
    ([field, link]): Array<readonly [ClientField, Link]> => {
      const row = fields.itemRow.indexOf(field);
      if (row !== -1) {
        return [[fields.itemCard[row] as ClientField, link]];
      }
      if (fields.sectionHeader.includes(field)) {
        return [[fields.sectionSummary, link]];
      }
      if (field === fields.feedList) {
        return [];
      }
      return [[field, link]];
    },
  );
}

type RouteState = {
  route: 'List' | 'Board';
  mounted: ReadonlyArray<Component>;
};

const routes = new WeakMap<App, RouteState>();

function routeSwitch(name: string, collect: CollectCadence): Scenario {
  return {
    name,
    description: `Route navigation between two routes over the mounted screen's records, whose data is in the store, so no response arrives: the list route (the screen's components) and the board route (the same ScreenHeader and UserCards, a SectionSummary per section, and an ItemCard per item that reads the item's FormattedDate, ItemBadge, and author UserName nodes, which its row reads too). Each event unmounts every component of the current route, then mounts every component of the other route. ${collect.kind === 'Never' ? 'collectGarbage is never called during the timed events.' : `collectGarbage runs after every ${collect.events === 1 ? '' : `${collect.events}th `}event.`}`,
    events: STANDARD_EVENTS,
    sizes: ALL_SIZES,
    collect,
    setup: (app, runEvent) => {
      session(app, runEvent);
      routes.set(app, { route: 'List', mounted: app.mounted.components });
    },
    next: (app) => {
      const state = routes.get(app) as RouteState;
      const plan = app.mounted.plan;
      const target = state.route === 'List' ? 'Board' : 'List';
      const components =
        target === 'List' ? plan.components : boardRoute(app.fields, plan);
      return event(
        target === 'List' ? 'toList' : 'toBoard',
        () => {},
        () => {
          state.mounted.forEach(unmount);
          state.mounted = components.map(([clientField, root]) =>
            mount(app.store, clientField, root, {}),
          );
          state.route = target;
        },
      );
    },
  };
}

const searches = new WeakMap<
  App,
  { mounted: Component | undefined; query: string }
>();
const absentDetails = new WeakMap<App, ReadonlyArray<Link>>();

function optimistic(
  resolution: 'Rollback' | 'Confirm',
): (app: App, index: number) => PreparedEvent {
  let item: Link | undefined;
  let values: Map<string, LeafValue> | undefined;
  return (app, index) => {
    if (index % 2 === 0 || item === undefined || values === undefined) {
      const target = app.randomMountedItem();
      const optimisticValues = new Map<string, LeafValue>(
        ['f0', 'f1', 'f3'].map((field) => [
          field,
          app.freshString(target, field),
        ]),
      );
      item = target;
      values = optimisticValues;
      const response = [app.record(target, optimisticValues)];
      return event('optimistic', (batch) =>
        normalize(app.store, batch, response),
      );
    }
    const target = item;
    if (resolution === 'Confirm') {
      values.forEach((value, field) => app.setServer(target, field, value));
    }
    const response = [app.record(target)];
    return event(resolution === 'Confirm' ? 'confirm' : 'rollback', (batch) =>
      normalize(app.store, batch, response),
    );
  };
}

/** S12: a recursive client field pulled for the first time at each depth, through the same walk. */
export const RECURSION_DEPTHS: ReadonlyArray<number> = [50, 200, 1000];

export function recursionChain(
  app: App,
  depth: number,
  runEvent: RunEvent,
): Link {
  const comments = Array.from(
    { length: depth },
    (_, i): Link => ({
      entityName: 'Comment',
      id: `c${i}`,
    }),
  );
  comments.forEach((comment, i) => {
    app.topology.set(key(comment), [comments[i + 1] ?? null, null, null]);
  });
  const response = comments.map((comment) => app.record(comment));
  runEvent((batch) => normalize(app.store, batch, response));
  return comments[0] as Link;
}

export function pullThread(
  app: App,
  root: Link,
  pullDerived: (node: ReturnType<typeof resolverNodeAt>) => unknown,
): unknown {
  return pullDerived(resolverNodeAt(app.store, app.fields.thread, root, {}));
}

export function graphCounts(app: App): {
  records: number;
  sources: number;
  derived: number;
} {
  return storeCounts(app.store);
}
