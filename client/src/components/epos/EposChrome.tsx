type ChromeGlyphProps = {
  tone?: "default" | "on-dark";
};

function chromeStroke(tone: ChromeGlyphProps["tone"]) {
  return tone === "on-dark" ? "#ffffff" : "#1a1a1a";
}

export function IconChromeClose({ tone = "default" }: ChromeGlyphProps) {
  const stroke = chromeStroke(tone);
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true" className="epos-chrome-glyph">
      <path
        d="M2.2 2.2 8.8 8.8M8.8 2.2 2.2 8.8"
        stroke={stroke}
        strokeWidth="1.65"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconChromeCollapse({ tone = "default" }: ChromeGlyphProps) {
  const stroke = chromeStroke(tone);
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true" className="epos-chrome-glyph">
      <path d="M2 5.5h7" stroke={stroke} strokeWidth="1.65" strokeLinecap="square" />
    </svg>
  );
}

export function PanelChromeTools({ tone = "default" }: ChromeGlyphProps) {
  return (
    <span className="epos-panel-tools">
      <button type="button" className="epos-panel-tool" aria-label="Close panel">
        <IconChromeClose tone={tone} />
      </button>
      <button type="button" className="epos-panel-tool" aria-label="Collapse panel">
        <IconChromeCollapse tone={tone} />
      </button>
    </span>
  );
}

export function ModalChromeClose({
  onClick,
  label = "Close",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button type="button" className="epos-modal-close" onClick={onClick} aria-label={label}>
      <IconChromeClose tone="on-dark" />
    </button>
  );
}

export function DialogChromeClose({
  onClick,
  label = "Close",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button type="button" className="epos-dialog-close" onClick={onClick} aria-label={label}>
      <IconChromeClose />
    </button>
  );
}