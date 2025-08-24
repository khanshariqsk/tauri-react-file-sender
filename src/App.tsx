import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Sidebar } from "./components/sidebar/Sidebar";
import { MainContent } from "./components/main-content/MainContent";
import { ServerCardProp } from "./types/server-card";
import { useEffect } from "react";
import { useServerStore } from "./stores/useServerStore";
import Modal from "./modals/Modal";
import ToasterHandler from "./components/Toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// const servers: ServerCardProp[] = [
//   {
//     name: "Shariq Khan PC",
//     status: "online",
//     ip: "::1",
//     port: 5500,
//     lastActive: "just now",
//   },
//   {
//     name: "API Gateway",
//     status: "online",
//     ip: "192.168.1.1",
//     port: 8080,
//     lastActive: "just now",
//   },
//   {
//     name: "Authentication Server",
//     status: "offline",
//     ip: "192.168.1.2",
//     port: 9090,
//     lastActive: "5 mins ago",
//   },
//   {
//     name: "Database Primary",
//     status: "online",
//     ip: "192.168.1.3",
//     port: 3000,
//     lastActive: "10 mins ago",
//   },
//   {
//     name: "Cache Server",
//     status: "offline",
//     ip: "192.168.1.4",
//     port: 5000,
//     lastActive: "30 mins ago",
//   },
//   {
//     name: "Load Balancer",
//     status: "online",
//     ip: "192.168.1.5",
//     port: 443,
//     lastActive: "1 hr ago",
//   },
//   {
//     name: "Monitoring Server",
//     status: "online",
//     ip: "10.0.0.1",
//     port: 8000,
//     lastActive: "2 hrs ago",
//   },
//   {
//     name: "Backup Server",
//     status: "offline",
//     ip: "10.0.0.2",
//     port: 8081,
//     lastActive: "3 hrs ago",
//   },
//   {
//     name: "Email Server",
//     status: "online",
//     ip: "10.0.0.3",
//     port: 9000,
//     lastActive: "4 hrs ago",
//   },
//   {
//     name: "Logging Server",
//     status: "offline",
//     ip: "10.0.0.4",
//     port: 3500,
//     lastActive: "6 hrs ago",
//   },
//   {
//     name: "Analytics Server",
//     status: "online",
//     ip: "10.0.0.5",
//     port: 6000,
//     lastActive: "7 hrs ago",
//   },
//   {
//     name: "Web Server 1",
//     status: "online",
//     ip: "172.16.0.1",
//     port: 8082,
//     lastActive: "9 hrs ago",
//   },
//   {
//     name: "Web Server 2",
//     status: "offline",
//     ip: "172.16.0.2",
//     port: 9001,
//     lastActive: "10 hrs ago",
//   },
//   {
//     name: "API Server 1",
//     status: "online",
//     ip: "172.16.0.3",
//     port: 4025,
//     lastActive: "11 hrs ago",
//   },
//   {
//     name: "API Server 2",
//     status: "offline",
//     ip: "172.16.0.4",
//     port: 8085,
//     lastActive: "12 hrs ago",
//   },
//   {
//     name: "Database Replica",
//     status: "online",
//     ip: "172.16.0.5",
//     port: 8005,
//     lastActive: "14 hrs ago",
//   },
//   {
//     name: "File Storage",
//     status: "online",
//     ip: "192.168.2.1",
//     port: 3333,
//     lastActive: "15 hrs ago",
//   },
//   {
//     name: "DNS Server",
//     status: "offline",
//     ip: "192.168.2.2",
//     port: 4444,
//     lastActive: "16 hrs ago",
//   },
//   {
//     name: "Security Gateway",
//     status: "online",
//     ip: "192.168.2.3",
//     port: 5555,
//     lastActive: "17 hrs ago",
//   },
//   {
//     name: "Cache Backup",
//     status: "offline",
//     ip: "192.168.2.4",
//     port: 6666,
//     lastActive: "18 hrs ago",
//   },
//   {
//     name: "Load Balancer 2",
//     status: "online",
//     ip: "192.168.2.5",
//     port: 7777,
//     lastActive: "19 hrs ago",
//   },
// ];

const App = () => {
  return (
    <TooltipProvider>
      <div className="flex flex-col md:flex-row h-screen">
        <Modal />
        <ToasterHandler />
        <ResizablePanelGroup
          direction="horizontal"
          className="min-h-[200px] w-full rounded-lg border md:min-w-[450px]"
        >
          <ResizablePanel defaultSize={35} minSize={25} maxSize={40}>
            <Sidebar />
          </ResizablePanel>
          <ResizableHandle
            withHandle
            className="w-0.5 hover:bg-postman-primaryLight"
          />
          <ResizablePanel defaultSize={65}>
            <MainContent />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </TooltipProvider>
  );
};

export default App;
