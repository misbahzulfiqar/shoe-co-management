type IconProps = { color?: string };

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      {children}
    </svg>
  );
}

export function IconDashboard() {
  return (
    <Svg>
      <rect x="4" y="4" width="10" height="10" fill="#4f81bd" />
      <rect x="18" y="4" width="10" height="10" fill="#c0504d" />
      <rect x="4" y="18" width="10" height="10" fill="#9bbb59" />
      <rect x="18" y="18" width="10" height="10" fill="#f79646" />
    </Svg>
  );
}

export function IconPeople({ color = "#3d7eb8" }: IconProps) {
  return (
    <Svg>
      <circle cx="12" cy="11" r="4" fill={color} />
      <circle cx="21" cy="12" r="3.2" fill="#7aa7d4" />
      <path d="M4 26c1-6 5-8 8-8s7 2 8 8" fill={color} />
      <path d="M16 26c.6-4 3-6 5.5-6 2.4 0 4.8 1.6 5.5 6" fill="#7aa7d4" />
    </Svg>
  );
}

export function IconCart() {
  return (
    <Svg>
      <path d="M5 8h3l2 12h14l3-9H11" fill="none" stroke="#3d7eb8" strokeWidth="2" />
      <circle cx="13" cy="24" r="2" fill="#3d7eb8" />
      <circle cx="22" cy="24" r="2" fill="#3d7eb8" />
    </Svg>
  );
}

export function IconCash() {
  return (
    <Svg>
      <rect x="4" y="8" width="24" height="16" rx="2" fill="#6aa84f" />
      <circle cx="16" cy="16" r="4" fill="#d9ead3" />
    </Svg>
  );
}

export function IconPrint() {
  return (
    <Svg>
      <rect x="8" y="4" width="16" height="8" fill="#ddd" stroke="#666" />
      <rect x="5" y="12" width="22" height="10" rx="1" fill="#5b7ea6" />
      <rect x="9" y="20" width="14" height="8" fill="#fff" stroke="#666" />
    </Svg>
  );
}

export function IconSave() {
  return (
    <Svg>
      <rect x="6" y="5" width="20" height="22" rx="1" fill="#3d7eb8" />
      <rect x="10" y="5" width="12" height="8" fill="#d6e6f5" />
      <rect x="10" y="18" width="12" height="7" fill="#fff" />
    </Svg>
  );
}

export function IconRestore() {
  return (
    <Svg>
      <path d="M8 16a8 8 0 1 0 2-5.3" fill="none" stroke="#3d7eb8" strokeWidth="2" />
      <path d="M8 7v6h6" fill="none" stroke="#3d7eb8" strokeWidth="2" />
    </Svg>
  );
}

export function IconDisconnect() {
  return (
    <Svg>
      <rect x="6" y="10" width="20" height="12" rx="2" fill="#777" />
      <path d="M8 8l16 16" stroke="#c00" strokeWidth="2" />
    </Svg>
  );
}

export function IconAdd() {
  return (
    <Svg>
      <circle cx="16" cy="16" r="11" fill="#6aa84f" />
      <path d="M16 9v14M9 16h14" stroke="#fff" strokeWidth="3" />
    </Svg>
  );
}

export function IconEdit() {
  return (
    <Svg>
      <path d="M7 23l2-7 12-12 5 5-12 12z" fill="#f1c232" stroke="#b58b00" />
    </Svg>
  );
}

export function IconDelete() {
  return (
    <Svg>
      <circle cx="16" cy="16" r="11" fill="#cc4125" />
      <path d="M11 11l10 10M21 11L11 21" stroke="#fff" strokeWidth="3" />
    </Svg>
  );
}

export function IconSearch() {
  return (
    <Svg>
      <circle cx="14" cy="14" r="7" fill="none" stroke="#3d7eb8" strokeWidth="2" />
      <path d="M19 19l7 7" stroke="#3d7eb8" strokeWidth="2" />
    </Svg>
  );
}

export function IconBarcode() {
  return (
    <Svg>
      <rect x="5" y="8" width="2" height="16" fill="#222" />
      <rect x="9" y="8" width="1" height="16" fill="#222" />
      <rect x="12" y="8" width="3" height="16" fill="#222" />
      <rect x="17" y="8" width="1" height="16" fill="#222" />
      <rect x="20" y="8" width="2" height="16" fill="#222" />
      <rect x="24" y="8" width="3" height="16" fill="#222" />
    </Svg>
  );
}

export function IconBox() {
  return (
    <Svg>
      <path d="M6 12l10-6 10 6-10 6z" fill="#c9a36a" />
      <path d="M6 12v10l10 6V18z" fill="#a67c42" />
      <path d="M26 12v10l-10 6V18z" fill="#8b6432" />
    </Svg>
  );
}

export function IconReport() {
  return (
    <Svg>
      <rect x="8" y="4" width="16" height="24" fill="#fff" stroke="#3d7eb8" />
      <path d="M11 12h10M11 16h10M11 20h7" stroke="#3d7eb8" />
    </Svg>
  );
}

export function IconPayment() {
  return (
    <Svg>
      <rect x="4" y="9" width="24" height="14" rx="2" fill="#3d7eb8" />
      <rect x="4" y="13" width="24" height="3" fill="#1f4e79" />
    </Svg>
  );
}

export function IconCancel() {
  return (
    <Svg>
      <circle cx="16" cy="16" r="11" fill="#cc4125" />
      <path d="M11 11l10 10M21 11L11 21" stroke="#fff" strokeWidth="3" />
    </Svg>
  );
}

export function IconInvoice() {
  return (
    <Svg>
      <rect x="8" y="4" width="16" height="24" fill="#fff" stroke="#666" />
      <path d="M11 10h10M11 14h10M11 18h8" stroke="#666" />
    </Svg>
  );
}
