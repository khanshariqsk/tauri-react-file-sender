import { useServerStore } from "@/stores/useServerStore";

export const MainHeader = () => {
  const { selectedServer } = useServerStore();

  return (
    <div className="border-b border-gray-200 pb-4 mb-8 flex gap-4 items-center">
      <span className="w-1 h-14 rounded bg-orange-500"></span>
      <div>
        <h2 className="text-2xl font-bold text-orange-500 leading-none mb-1">
          {selectedServer?.name}
        </h2>
        <div className="text-gray-400 text-sm">
          {selectedServer?.ip}:{selectedServer?.port} •{" "}
          <span
            className={
              selectedServer?.status === "online"
                ? "text-green-500"
                : "text-red-500"
            }
          >
            {selectedServer?.status}
          </span>
        </div>
      </div>
    </div>
  );
};
