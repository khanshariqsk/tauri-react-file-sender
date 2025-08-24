import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type ToggleBarType = "active" | "all";

interface ServerToggleGroupProps {
  activeTab: ToggleBarType;
  setActiveTab: (value: ToggleBarType) => void;
}

export const ServerToggleGroup = ({
  activeTab,
  setActiveTab,
}: ServerToggleGroupProps) => (
  <ToggleGroup
    type="single"
    className="flex w-full rounded-lg bg-postman-backgroundLight mb-1 p-1"
    value={activeTab}
    onValueChange={(val:ToggleBarType) =>
      setActiveTab(val === "active" || val === "all" ? val : "active")
    }
  >
    <ToggleGroupItem
      value="active"
      className="flex-1 py-2 text-center rounded-md font-medium text-sm transition-colors duration-200
      data-[state=on]:bg-postman-primaryLight data-[state=on]:text-white data-[state=on]:shadow
      hover:bg-postman-primaryLight hover:text-white"
    >
      Active
    </ToggleGroupItem>

    <ToggleGroupItem
      value="all"
      className="flex-1 py-2 text-center rounded-md font-medium text-sm transition-colors duration-200
      data-[state=on]:bg-postman-primary data-[state=on]:text-white data-[state=on]:shadow
      hover:bg-postman-primaryLight hover:text-white"
    >
      All
    </ToggleGroupItem>
  </ToggleGroup>
);
