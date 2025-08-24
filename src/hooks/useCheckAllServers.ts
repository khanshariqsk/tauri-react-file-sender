import { useServerStore } from "@/stores/useServerStore";
import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
import toast from "react-hot-toast";

export const useCheckAllServers = () => {
  const { servers, selectServer, selectedServer } = useServerStore();
  const updateServerStatus = useServerStore(
    (state) => state.updateServerStatus
  );

  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const updateServers = async () => {
    toast.loading("Checking servers...");
    setIsUpdating(true);
    await Promise.all(
      servers.map(async (server) => {
        try {
          const isOnline = await invoke<boolean>("is_server_online_async", {
            ip: server.ip,
            port: server.port,
          });

          updateServerStatus(
            server.ip,
            server.port,
            isOnline ? "online" : "offline"
          );
        } catch {
          updateServerStatus(server.ip, server.port, "offline");
        }
      })
    );

    if (selectedServer) {
      selectServer(selectedServer.ip, selectedServer.port);
    }

    toast.dismiss();
    toast.success("Server statuses updated!");
    setIsUpdating(false);
  };

  return {
    isUpdating,
    updateServers,
  };
};
