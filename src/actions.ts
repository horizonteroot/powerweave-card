import type { NodeConfig } from './types';

function fire(node: HTMLElement, type: string, detail: unknown): void {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

/** Runs the tap or hold action of a node; more-info is the default. */
export function runAction(node: HTMLElement, config: NodeConfig, hold: boolean): void {
  const action = hold ? config.hold_action : config.tap_action;
  const kind = action?.action ?? 'more-info';
  if (kind === 'none') return;
  if (kind === 'more-info') {
    const entityId = (action?.entity as string | undefined) ?? config.entity;
    if (entityId) fire(node, 'hass-more-info', { entityId });
    return;
  }
  // Every other standard action is handled by Home Assistant itself.
  fire(node, 'hass-action', {
    config: { entity: config.entity, tap_action: action, hold_action: action },
    action: hold ? 'hold' : 'tap',
  });
}
