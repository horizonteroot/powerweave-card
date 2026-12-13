/**
 * Keeps a list ordered by power without letting it jump around: two neighbours only
 * swap when the lower one has been clearly bigger (by `pct`) for at least `hold` ms.
 */
export class StableSorter {
  order: string[] = [];
  private since = new Map<string, number>();

  constructor(
    public pct = 0.15,
    public hold = 10000,
    public floor = 5,
  ) {}

  /** Updates the order; returns true when it changed. */
  update(ids: string[], power: (id: string) => number, now: number): boolean {
    const wanted = new Set(ids);
    let order = this.order.filter((id) => wanted.has(id));
    let changed = order.length !== this.order.length;
    const sort = () => {
      const value = new Map(ids.map((id) => [id, power(id) || 0]));
      order = [...ids].sort((a, b) => value.get(b)! - value.get(a)!);
      this.since.clear();
      changed = true;
    };

    if (order.length !== ids.length) {
      sort();
    } else {
      let due = false;
      const active = new Set<string>();
      for (let i = 0; i + 1 < order.length; i++) {
        const upper = power(order[i]) || 0;
        const lower = power(order[i + 1]) || 0;
        if (lower - upper > Math.max(this.floor, this.pct * lower)) {
          const key = order[i] + '|' + order[i + 1];
          active.add(key);
          let start = this.since.get(key);
          if (start === undefined) this.since.set(key, (start = now));
          if (now - start >= this.hold) due = true;
        }
      }
      for (const key of this.since.keys()) if (!active.has(key)) this.since.delete(key);
      if (due) sort();
    }
    this.order = order;
    return changed;
  }
}
