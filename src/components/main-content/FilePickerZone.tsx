import { useState } from "react";
import { open } from "@tauri-apps/plugin-dialog";
import { UploadCloud } from "lucide-react";

interface FilePickerZoneProps {
  setFilePath: (path: string) => void;
}

export default function FilePickerZone({ setFilePath }: FilePickerZoneProps) {
  const [isDragging] = useState(false);

  // Open native dialog to pick file path
  async function pickFile() {
    try {
      const selected = await open({
        multiple: false,
        directory: false,
      });
      if (typeof selected === "string") {
        setFilePath(selected);
        console.log("Selected file path:", selected);
      }
    } catch (error) {
      console.error("Failed to pick file:", error);
    }
  }

  // // Drag events trigger pickFile, but only on drop
  // const handleDrop = (e: React.DragEvent) => {
  //   console.log("file gets called");
  //   e.preventDefault();
  //   e.stopPropagation();
  //   setIsDragging(false);
  //   // Always launch file dialog for full path
  //   pickFile();
  // };

  // const handleDragOver = (e: React.DragEvent) => {
  //   e.preventDefault();
  //   setIsDragging(true);
  // };

  // const handleDragLeave = (e: React.DragEvent) => {
  //   e.preventDefault();
  //   setIsDragging(false);
  // };

  return (
    <div className="flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
      <div
        className={`relative flex flex-col items-center justify-center w-full min-h-[220px] border-4 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ease-in-out
          ${
            isDragging
              ? "border-postman-primary bg-postman-primaryLight/10 shadow-lg scale-[1.02]"
              : "border-postman-border bg-postman-backgroundLight hover:shadow-md"
          }`}
        onClick={pickFile}
        // onDrop={handleDrop}
        // onDragOver={handleDragOver}
        // onDragLeave={handleDragLeave}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => (e.key === "Enter" || e.key === " ") && pickFile()}
      >
        <UploadCloud
          size={48}
          className={`mb-2 transition-colors duration-300
            ${
              isDragging
                ? "text-postman-primary animate-bounce"
                : "text-postman-primary"
            }`}
        />
        <div className="flex items-center gap-2">
          <span className=" text-postman-foreground text-xs lg:text-base">
            {isDragging
              ? "Release to pick file…"
              : "Click to pick any file type—transfer anything, anytime."}
          </span>
        </div>
      </div>
    
    </div>
  );
}
