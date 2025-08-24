import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";

type ConsentType = "warning" | "success" | "error" | "info";

interface ConsentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: ConsentType;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  loading?: boolean;
}

const iconMap = {
  warning: AlertTriangle,
  success: CheckCircle,
  error: XCircle,
  info: AlertTriangle,
};

export const ConsentModal = ({
  open,
  onOpenChange,
  type,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}: ConsentModalProps) => {
  const Icon = iconMap[type];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md px-8 py-7 rounded-2xl border border-postman-border bg-white">
        <DialogHeader className="flex flex-col items-center gap-3 text-center">
          <Icon
            size={48}
            className={cn({
              "text-yellow-500": type === "warning",
              "text-green-500": type === "success",
              "text-red-600": type === "error",
              "text-blue-500": type === "info",
            })}
          />
          <DialogTitle className="text-postman-primary text-xl font-bold">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-postman-mutedGray">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        <DialogFooter className="flex justify-center gap-4">
          <button
            disabled={loading}
            onClick={() => {
              onConfirm();
              // You can close modal here or handle externally
            }}
            className={cn(
              "rounded-md px-6 py-2 font-semibold transition-colors",
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-postman-primary hover:bg-postman-primaryLight text-white"
            )}
          >
            {loading ? "Processing..." : confirmText}
          </button>
          <DialogClose asChild>
            <button
              onClick={() => {
                if (onCancel) onCancel();
              }}
              className="rounded-md px-6 py-2 border border-gray-300 hover:bg-gray-100 transition"
            >
              {cancelText}
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
