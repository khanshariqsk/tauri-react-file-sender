import { cn } from "@/lib/utils";

interface FileUploadSectionProps {
  filePath: string | null;
  progress: number;
  isUploading: boolean;
  onUpload: () => void;
}

export const FileUploadSection = ({
  filePath,
  progress,
  isUploading,
  onUpload,
}: FileUploadSectionProps) => {
  return (
    <div
      className={cn(
        "mt-6 w-full max-w-xl rounded-lg border border-gray-300 bg-gray-50 px-6 py-5 shadow-sm transition-shadow",
        isUploading ? "shadow-lg" : "hover:shadow-md"
      )}
      aria-live="polite"
    >
      {filePath ? (
        <>
          <p
            className="truncate text-center text-gray-700 font-medium select-text"
            title={filePath}
          >
            {filePath}
          </p>
          <div className="mt-4 flex justify-center">
            <button
              onClick={onUpload}
              disabled={isUploading}
              className={cn(
                "px-6 py-2 rounded-md font-semibold transition-colors duration-300",
                isUploading
                  ? "bg-slate-500 cursor-not-allowed"
                  : "bg-postman-primary hover:bg-postman-primaryLight text-white"
              )}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </button>
          </div>
          {progress > 0 && (
            <div className="mt-5 flex flex-col items-center">
              <div className="relative w-full h-3 bg-gray-300 rounded-full overflow-hidden">
                <div
                  className="h-3 bg-postman-primary transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="mt-1 text-sm font-semibold text-postman-primary">
                {progress.toFixed(2)}%
              </span>
            </div>
          )}
        </>
      ) : (
        <p className="text-center text-gray-400 italic select-none">
          No file selected yet
        </p>
      )}
    </div>
  );
};
