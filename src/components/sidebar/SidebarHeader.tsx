import { Plus, RotateCcw } from "lucide-react";
import { useAddServerModalStore } from "@/stores/useAddServerModal";
import { CustomTooltip } from "@/components/CustomTooltip";

interface SidebarHeaderProps {
  isUpdating: boolean;
  onRefresh: () => void;
}

export const SidebarHeader = ({ isUpdating, onRefresh }: SidebarHeaderProps) => {
  const { setOpen } = useAddServerModalStore();

  return (
    <div className="flex items-center mb-2 justify-between">
      <div className="w-16 h-16 bg-gray rounded-full bg-postman-darkGreen flex justify-center items-center">
        <img src="/icon.png" alt="Logo" className="w-14 h-14 rounded-full" />
      </div>

      <div className="flex items-center gap-3">
        <CustomTooltip content="Refresh servers">
          <button
            onClick={onRefresh}
            disabled={isUpdating}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow border border-postman-border hover:bg-postman-primary hover:text-white transition-colors disabled:cursor-not-allowed"
          >
            <RotateCcw size={20} />
          </button>
        </CustomTooltip>

        <CustomTooltip content="Add new server">
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-5 py-4 bg-postman-primary hover:bg-postman-primaryLight transition text-white rounded-md shadow-md"
          >
            <Plus size={18} />
          </button>
        </CustomTooltip>
      </div>
    </div>
  );
};
