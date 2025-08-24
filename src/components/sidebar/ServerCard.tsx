import { cn } from "@/lib/utils";
import { ServerCardProp } from "@/types/server-card";
import { X } from "lucide-react";

interface ServerCardProps {
  server: ServerCardProp;
  isSelected: boolean;
  onSelect: () => void;
  onDeleteClick: () => void;
}

export const ServerCard = ({
  server,
  isSelected,
  onSelect,
  onDeleteClick,
}: ServerCardProps) => {
  return (
    <div className="relative group/server-card">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDeleteClick();
        }}
        className="absolute -top-2 -right-2 opacity-0 group-hover/server-card:opacity-100 transition-opacity bg-red-600 rounded-full p-1 shadow-lg text-white hover:bg-red-700 focus:outline-none z-10"
        aria-label={`Delete server ${server.name}`}
        title="Delete server"
      >
        <X size={16} />
      </button>
      <div
        onClick={onSelect}
        className={cn(
          "relative shadow-md transition-all rounded-xl border px-5 py-6  cursor-pointer overflow-hidden",
          isSelected
            ? "border-orange-500 bg-orange-50 shadow-lg"
            : "border-gray-200 bg-white hover:shadow-xl"
        )}
      >
        {isSelected && (
          <span className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-orange-500" />
        )}

        <div className="flex items-center justify-between">
          <span
            className={cn(
              "text-base font-semibold",
              isSelected ? "text-orange-600" : "text-gray-900"
            )}
          >
            {server.name}
          </span>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-white text-xs font-bold",
              server.status === "online"
                ? "bg-postman-accentGreen"
                : "bg-postman-accentRed"
            )}
          >
            {server.status}
          </span>
        </div>

        <div className="mt-2 text-gray-600 text-xs">
          <div>
            <b>IP:</b> {server.ip}
          </div>
          <div>
            <b>Port:</b> {server.port}
          </div>
        </div>
      </div>
    </div>
  );
};
