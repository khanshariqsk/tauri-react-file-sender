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
import { useAddServerModalStore } from "@/stores/useAddServerModal";
import { useServerStore } from "@/stores/useServerStore";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const AddServerDialog = () => {
  const { open, setOpen } = useAddServerModalStore();

  const resetForm = () => {
    setName("");
    setIp("");
    setPort("");
    setErrors({});
    setLoading(false);
  };

  useEffect(() => {
    if (!open) {
      resetForm();
    }
  }, [open]);

  const [loading, setLoading] = useState<boolean>(false);
  const [name, setName] = useState("");
  const [ip, setIp] = useState("");
  const [port, setPort] = useState("");
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const { addServer } = useServerStore();

  const validate = () => {
    const errs: { [k: string]: string } = {};
    if (!name.trim()) errs.name = "Server name is required.";
    if (!ip.trim()) {
      errs.ip = "IP address is required.";
    } else if (!/^([:.0-9a-fA-F]+)$/.test(ip.trim())) {
      errs.ip = "Invalid IP address format.";
    }
    if (!port.trim()) {
      errs.port = "Port is required.";
    } else if (!/^\d+$/.test(port.trim()) || +port < 1 || +port > 65535) {
      errs.port = "Port must be a number from 1 to 65535.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const isOnline = await invoke("is_server_online_async", {
        ip: ip,
        port: Number(port),
      });

      if (!isOnline) {
        toast("Warning: Created server is offline.", {
          icon: "⚠️",
          style: {
            background: "#78350f",
            color: "#fef3c7",
            borderRadius: "8px",
            fontWeight: "bold",
          },
          duration: 4000,
        });
      }

      addServer({
        ip,
        name,
        port: Number(port),
        status: isOnline ? "online" : "offline",
      });

      toast.success("Server added successfully.");
    } catch (error) {
      toast.error("Failed to add server. Please try again.");
    } finally {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md px-8 py-7 rounded-2xl border border-postman-border bg-white">
        <DialogHeader>
          <DialogTitle className="text-postman-primary text-xl font-bold">
            Add New Server
          </DialogTitle>
          <DialogDescription className="text-postman-mutedGray">
            Fill in the details to add a new server.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="flex flex-col gap-4 my-4">
            <div>
              <label className="text-sm font-semibold">Server Name</label>
              <input
                className="w-full rounded-lg border border-postman-border px-4 py-2 mt-1 bg-postman-backgroundLight focus:outline-none focus:ring-2 focus:ring-postman-primary transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Database Primary"
              />
              {errors.name && (
                <div className="text-xs text-postman-accentRed mt-1">
                  {errors.name}
                </div>
              )}
            </div>
            <div>
              <label className="text-sm font-semibold">IP Address</label>
              <input
                className="w-full rounded-lg border border-postman-border px-4 py-2 mt-1 bg-postman-backgroundLight focus:outline-none focus:ring-2 focus:ring-postman-primary transition"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="e.g., 192.168.1.10"
              />
              {errors.ip && (
                <div className="text-xs text-postman-accentRed mt-1">
                  {errors.ip}
                </div>
              )}
            </div>
            <div>
              <label className="text-sm font-semibold">Port</label>
              <input
                className="w-full rounded-lg border border-postman-border px-4 py-2 mt-1 bg-postman-backgroundLight focus:outline-none focus:ring-2 focus:ring-postman-primary transition"
                value={port}
                onChange={(e) => setPort(e.target.value)}
                placeholder="e.g., 8080"
                type="number"
                min={1}
                max={65535}
              />
              {errors.port && (
                <div className="text-xs text-postman-accentRed mt-1">
                  {errors.port}
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <button
              type="submit"
              className={cn(
                "px-6 py-2transition text-white rounded-md shadow font-semibold",
                loading
                  ? "bg-gray-400"
                  : " bg-postman-primary hover:bg-postman-primaryLight "
              )}
              disabled={loading}
            >
              Add Server
            </button>
            <DialogClose
              type="button"
              className="ml-2 px-4 py-2 text-gray-500 rounded border border-gray-300 bg-gray-100 hover:bg-gray-200 transition"
            >
              Cancel
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddServerDialog;
