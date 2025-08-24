import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { useServerStore } from "@/stores/useServerStore";
import FilePickerZone from "./FilePickerZone";
import { MainHeader } from "./MainHeader";
import { NoDataFound } from "../NoDataFound";
import { Server, WifiOff } from "lucide-react";
import toast from "react-hot-toast";
import { FileUploadSection } from "./FileUploadSection";
import Footer from "../Footer";

export const MainContent = () => {
  const [filePath, setFilePath] = useState<null | string>(null);
  const [progress, setProgress] = useState<number>(0);
  const { selectedServer } = useServerStore();

  const isUploading = progress > 0 && progress < 100;

  useEffect(() => {
    const unlistenProgress = listen<number>("upload-progress", (event) => {
      setProgress(event.payload);
    });

    const unlistenComplete = listen("upload-complete", () => {
      setProgress(100);
      toast.success("File uploaded successfully!");
      setFilePath(null);
      setProgress(0);
    });

    return () => {
      unlistenProgress.then((fn) => fn());
      unlistenComplete.then((fn) => fn());
    };
  }, []);

  const handleUpload = async () => {
    if (!filePath || !selectedServer) return;

    try {
      await invoke("send_file", {
        filePath,
        ip: selectedServer.ip,
        port: selectedServer.port,
      });
    } catch (err) {
      toast.error("Upload failed. Please try again.");
      console.error("Upload failed:", err);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <main className="w-full p-8 flex flex-col flex-1 select-none">
        {selectedServer ? (
          <>
            <section className="h-20">
              <MainHeader />
            </section>
            <section className="flex-1 flex flex-col justify-center items-center w-full transition-all duration-300">
              {selectedServer.status === "online" ? (
                <>
                  <FilePickerZone setFilePath={setFilePath} />
                  <FileUploadSection
                    filePath={filePath}
                    progress={progress}
                    isUploading={isUploading}
                    onUpload={handleUpload}
                  />
                </>
              ) : (
                <NoDataFound
                  message="Selected server is offline."
                  Icon={WifiOff}
                />
              )}
            </section>
          </>
        ) : (
          <NoDataFound
            message="There is no server selected at the moment."
            Icon={Server}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};
