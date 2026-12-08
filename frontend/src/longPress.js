let timer;
let fired = false;

export const longPress = (onLong, onTap, ms = 600) => ({
  onPointerDown: () => {
    fired = false;
    timer = setTimeout(() => { fired = true; onLong(); }, ms);
  },
  onPointerUp: () => clearTimeout(timer),
  onPointerLeave: () => clearTimeout(timer),
  onPointerCancel: () => clearTimeout(timer),
  onClick: () => { if (!fired) onTap(); },
  onContextMenu: (e) => e.preventDefault(),
});