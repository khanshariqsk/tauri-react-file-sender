import { useState, useMemo } from "react";
import { useServerStore } from "@/stores/useServerStore";
import { useCheckAllServers } from "@/hooks/useCheckAllServers";
import { SidebarHeader } from "./SidebarHeader";
import { ServerToggleGroup } from "./ServerToggleGroup";
import { ServerList } from "./ServerList";
import { Search, X } from "lucide-react";
import { NoDataFound } from "../NoDataFound";
import { ServerOff } from "lucide-react";
import { SearchInput } from "./SearchInput";

export type ToggleBarType = "active" | "all";

export const Sidebar = () => {
  const [activeTab, setActiveTab] = useState<ToggleBarType>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const { servers } = useServerStore();
  const { isUpdating, updateServers } = useCheckAllServers();

  const filteredServers = useMemo(() => {
    return servers.filter((server) => {
      const matchesTab = activeTab === "all" || server.status === "online";
      const lowerSearch = searchTerm.toLowerCase();
      const matchesSearch =
        server.name.toLowerCase().includes(lowerSearch) ||
        server.ip.toLowerCase().includes(lowerSearch) ||
        server.port.toString().includes(lowerSearch);
      return matchesTab && matchesSearch;
    });
  }, [servers, activeTab, searchTerm]);

  return (
    <aside className="h-full w-full bg-white/80 shadow-xl border-r border-postman-border flex flex-col px-6 py-2">
      <SidebarHeader isUpdating={isUpdating} onRefresh={updateServers} />

      <h1 className="text-2xl font-extrabold text-postman-primary tracking-tight select-none mb-1 my-2">
        Servers List
      </h1>

      <ServerToggleGroup activeTab={activeTab} setActiveTab={setActiveTab} />

      <hr className="my-4 border-t border-postman-border" />

      <SearchInput
        placeholder="Search servers by name, IP, or port"
        value={searchTerm}
        onChange={setSearchTerm}
      />

      {searchTerm && filteredServers.length === 0 ? (
        <NoDataFound
          Icon={ServerOff}
          message={`No servers found matching the search: "${searchTerm}"`}
        />
      ) : (
        <ServerList servers={filteredServers} activeTab={activeTab} />
      )}
    </aside>
  );
};
