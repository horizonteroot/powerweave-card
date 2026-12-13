/** One local day of 5-minute mean powers, in watts. */
export interface Day {
  /** Local midnight, in ms. */
  start: number;
  /** Number of slots that have data (up to "now"). */
  n: number;
  ids: string[];
  /** One array of 288 slots per id; NaN where there is no data. */
  data: Float32Array[];
}

/** What the card hands to the time machine chunk. */
export interface TimeApi {
  day: Day;
  /** Colour of each source, used for the dominant-origin stripes. */
  colors: string[];
  /** [index of the dominant source or -1, solar watts, forecast watts] of a slot. */
  slot(index: number): [number, number, number];
  /** Shows the flows of a slot; -1 goes back to live data. */
  scrub(index: number): void;
  t(key: string): string;
  /** Formats a timestamp as a time of day in the user's format. */
  time(stamp: number): string;
}

export interface TimeMachine {
  pause(): void;
  destroy(): void;
}

/** Totals of the day, from the 5-minute history. Energies in kWh. */
export interface Totals {
  solar: number;
  imp: number;
  exp: number;
  home: number;
  /** Energy covered by solar and battery. */
  self: number;
  cost: number;
  saved: number;
}

/** What the card hands to the focus view of one consumer. */
export interface FocusApi {
  title: string;
  icon: string;
  color: string;
  /** Row the view grows from. */
  from: DOMRect;
  lite: boolean;
  /** Current power, already formatted. */
  power(): string;
  /** Today's energy and solar share, already formatted ('' when unknown). */
  energy: string;
  solar: string;
  /** Today's power, one value per 5-minute slot. */
  series: ArrayLike<number>;
  /** Present when the consumer has a control entity. */
  control?: { on(): boolean; toggle(): void };
  moreInfo(): void;
  t(key: string): string;
  closed(): void;
}

export interface Overlay {
  update(): void;
  close(): void;
}
