import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Sidebar } from "./components/sidebar/Sidebar";
import { MainContent } from "./components/main-content/MainContent";

import Modal from "./modals/Modal";
import ToasterHandler from "./components/Toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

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
