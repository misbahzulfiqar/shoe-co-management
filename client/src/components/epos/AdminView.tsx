import { Panel } from "./Panel";

export function AdminView() {
  return (
    <Panel title="Admin" className="h-full">
      <div style={{ padding: 12 }}>
        Users, settings, terminals, backup, and layout options will be managed here.
      </div>
    </Panel>
  );
}
