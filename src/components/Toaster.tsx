import { Toaster } from "react-hot-toast";

const ToasterHandler = () => {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "8px",
          background: "#333",
          color: "#fff",
          fontWeight: "bold",
          fontSize: "14px",
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.2)",
        },
        success: {
          iconTheme: {
            primary: "#4ADE80",
            secondary: "#000",
          },
          style: {
            background: "#155e75",
            color: "#d1fae5",
          },
        },
        error: {
          iconTheme: {
            primary: "#F87171",
            secondary: "#000",
          },
          style: {
            background: "#7f1d1d",
            color: "#fee2e2",
          },
        },
      }}
    />
  );
};

export default ToasterHandler;
