import Sidebar from "./components/sidebar/sidebar";
import Header from "./components/header/header";
import ChatWindow from "./components/chat/chatwindow";
import ChatInput from "./components/input/chatinput";

function App() {
  return (
    <div className="flex h-screen bg-[#212121] text-white">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <Header />

        <ChatWindow />

        <ChatInput />

      </div>

    </div>
  );
}

export default App;