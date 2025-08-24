import { ReactNode } from "react";
import { Tooltip as RadixTooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface CustomTooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
}

export const CustomTooltip = ({
  content,
  children,
  side = "top",
  align = "center",
}: CustomTooltipProps) => {
  return (
    <RadixTooltip delayDuration={500}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side}
        align={align}
        className={cn(
          "bg-postman-darkGreen text-white rounded-md px-2 py-1 text-sm shadow-lg",
          "select-none"
        )}
        sideOffset={10}
      >
        {content}
      </TooltipContent>
    </RadixTooltip>
  );
};
