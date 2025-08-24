import { Icon as LucideIcon, LucideProps } from "lucide-react";

interface NoDataFoundProps {
  message?: string;
  Icon?: React.FC<LucideProps> | null;
}

export const NoDataFound = ({
  message = "No data found.",
  Icon = null,
}: NoDataFoundProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4 text-gray-400 h-full">
      {Icon && <Icon size={48} className="text-gray-300" />}
      <p className="xs:text-xs sm:text-md lg:text-lg font-semibold">
        {message}
      </p>
    </div>
  );
};
