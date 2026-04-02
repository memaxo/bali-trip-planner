import { useState } from "react";
import { Layout } from "./components/Layout";
import { IdentityPicker } from "./components/IdentityPicker";
import { PresenceBar } from "./components/PresenceBar";
import { ScheduleTab } from "./components/schedule/ScheduleTab";
import { BookingsTab } from "./components/bookings/BookingsTab";
import { CostsTab } from "./components/costs/CostsTab";
import { WhatsAppTab } from "./components/whatsapp/WhatsAppTab";
import { NotesTab } from "./components/notes/NotesTab";
import { useIdentity } from "./hooks/useIdentity";
import { usePresence } from "./hooks/usePresence";
import type { TabId } from "./lib/constants";

function App() {
  const [activeTab, setActiveTab] = useState<TabId>("schedule");
  const { identity, setIdentity, clearIdentity } = useIdentity();

  if (!identity) {
    return <IdentityPicker onSelect={setIdentity} />;
  }

  return (
    <AppContent
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      identity={identity}
      onClearIdentity={clearIdentity}
    />
  );
}

function AppContent({
  activeTab,
  setActiveTab,
  identity,
  onClearIdentity,
}: {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  identity: NonNullable<ReturnType<typeof useIdentity>["identity"]>;
  onClearIdentity: () => void;
}) {
  const onlineUsers = usePresence(identity);

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      identity={identity}
      onChangeIdentity={onClearIdentity}
    >
      <PresenceBar onlineUsers={onlineUsers} />
      {activeTab === "schedule" && <ScheduleTab identity={identity} />}
      {activeTab === "bookings" && <BookingsTab identity={identity} />}
      {activeTab === "costs" && <CostsTab />}
      {activeTab === "notes" && <NotesTab identity={identity} />}
      {activeTab === "whatsapp" && <WhatsAppTab />}
    </Layout>
  );
}

export default App;
