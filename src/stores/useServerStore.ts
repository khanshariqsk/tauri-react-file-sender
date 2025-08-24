import { ServerCardProp } from "@/types/server-card";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ServerState {
  servers: ServerCardProp[];
  selectedServer: ServerCardProp | null;

  selectServer: (ip: string, port: number) => void;
  addServer: (server: ServerCardProp) => void;
  updateServerStatus: (
    ip: string,
    port: number,
    status: ServerCardProp["status"]
  ) => void;
  removeServer: (ip: string, port: number) => void;
}

export const useServerStore = create<ServerState>()(
  persist(
    (set, get) => ({
      servers: [],
      selectedServer: null,

      selectServer: (ip, port) => {
        const foundServer = get().servers.find(
          (server) => server.ip === ip && server.port === port
        );

        set(() => ({
          selectedServer: foundServer || null,
        }));
      },

      updateServerStatus: (ip, port, status) => {
        const servers = get().servers;
        set(() => ({
          servers: servers.map((s) =>
            s.ip === ip && s.port === port ? { ...s, status } : s
          ),
        }));
      },

      removeServer: (ip, port) => {
        const { servers, selectedServer } = get();
        set(() => ({
          servers: servers.filter((s) => s.ip !== ip && s.port !== port),
          selectedServer:
            selectedServer?.ip === ip && selectedServer?.port === port
              ? null
              : selectedServer,
        }));
      },
      addServer: (server) => {
        const servers = get().servers;
        if (
          !servers.find((s) => s.ip === server.ip && s.port === server.port)
        ) {
          set(() => ({
            servers: [server, ...servers],
            selectedServer: server,
          }));
        } else {
          set(() => {
            const updatedServers = servers.map((s) =>
              s.ip === server.ip ? server : s
            );
            return { servers: updatedServers, selectedServer: server };
          });
        }
      },
    }),
    {
      name: "servers-data-v1",
    }
  )
);
