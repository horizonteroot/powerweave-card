interface Dialog {
  update(hass: unknown): void;
  close(): void;
}

const CSS =
  'position:fixed;left:0;top:0;width:100%;height:100%;z-index:8;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);opacity:0;transition:opacity .15s linear';
const BOX =
  'position:relative;box-sizing:border-box;width:min(980px,100% - 24px);max-height:calc(100% - 24px);overflow:auto;border-radius:16px;-webkit-overflow-scrolling:touch';
const BUTTON =
  'display:block;width:44px;height:44px;margin:0 0 8px auto;border:0;border-radius:22px;font:inherit;font-size:20px;line-height:1;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color)';

/**
 * Opens the wide view of the card over the page. The card element is already
 * registered by the entry file, so it is created by tag name and never imported.
 */
export function openDialog(
  config: unknown,
  hass: unknown,
  closeLabel: string,
  closed: () => void,
): Dialog {
  const back = document.createElement('div');
  const box = document.createElement('div');
  const button = document.createElement('button');
  const card = document.createElement('powerweave-card') as HTMLElement & {
    setConfig(config: unknown): void;
    hass: unknown;
  };
  back.style.cssText = CSS;
  box.style.cssText = BOX;
  button.style.cssText = BUTTON;
  button.textContent = '×';
  button.title = closeLabel;
  button.setAttribute('aria-label', closeLabel);
  back.setAttribute('role', 'dialog');
  back.setAttribute('aria-modal', 'true');
  card.setConfig(config);
  card.hass = hass;
  box.append(button, card);
  back.append(box);

  let open = true;
  const close = (): void => {
    if (!open) return;
    open = false;
    document.removeEventListener('keydown', onKey);
    back.remove();
    closed();
  };
  const onKey = (ev: KeyboardEvent): void => {
    if (ev.key === 'Escape') close();
  };
  back.addEventListener('click', (ev) => {
    if (ev.target === back || ev.target === button) close();
  });
  document.addEventListener('keydown', onKey);
  document.body.append(back);
  // Read a layout value so the opacity transition starts from zero.
  void back.offsetWidth;
  back.style.opacity = '1';
  button.focus();

  return {
    update: (next) => {
      if (open) card.hass = next;
    },
    close,
  };
}
