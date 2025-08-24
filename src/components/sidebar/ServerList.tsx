import { useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { ServerCard } from "./ServerCard";
import { NoDataFound } from "../NoDataFound";
import { Settings } from "lucide-react";
import { ServerCardProp } from "@/types/server-card";
import { ConsentModal } from "@/modals/ConsentModal";
import { useServerStore } from "@/stores/useServerStore";
import { ToggleBarType } from "./Sidebar";

interface ServerListProps {
  servers: ServerCardProp[];
  activeTab: ToggleBarType;
}

export const ServerList = ({ servers, activeTab }: ServerListProps) => {
  const { selectServer, selectedServer, removeServer } = useServerStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [serverToDelete, setServerToDelete] = useState<ServerCardProp | null>(
    null
  );

  const openDeleteModal = (server: ServerCardProp) => {
    setServerToDelete(server);
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (serverToDelete) {
      removeServer(serverToDelete.ip, serverToDelete.port);
    }
    setModalOpen(false);
    setServerToDelete(null);
  };

  return (
    <>
      <ConsentModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type="warning"
        title="Delete Server?"
        description={`Are you sure you want to delete the server '${serverToDelete?.name}'? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => setModalOpen(false)}
      />

      {servers.length ? (
        <ScrollArea className="h-full">
          <div className="h-full flex flex-col gap-4 px-4 my-2">
            {servers.map((server) => (
              <ServerCard
                key={server.ip}
                server={server}
                isSelected={
                  selectedServer?.ip === server.ip &&
                  selectedServer?.port === server.port
                }
                onSelect={() => selectServer(server.ip, server.port)}
                onDeleteClick={() => openDeleteModal(server)}
              />
            ))}
          </div>
        </ScrollArea>
      ) : (
        <NoDataFound
          message={
            activeTab === "all"
              ? "No servers have been configured yet."
              : "No active servers available right now."
          }
          Icon={Settings}
        />
      )}
    </>
  );
};
