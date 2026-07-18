import { useState } from "react";
import useChat from "../../hooks/useChat";
import { uploadFile } from "../../services/fileservices";

export default function ChatInput() {
  const [text, setText] = useState("");
  const [uploadedFile, setUploadedFile] = useState("");

  const { sendMessage } = useChat();

  const handleSend = () => {
    if (!text.trim()) return;

    sendMessage(text);
    setText("");
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const result = await uploadFile(file);

      console.log(result);

      setUploadedFile(result.filename);

      alert(`${result.filename} uploaded successfully!`);
    } catch (error) {
      console.error(error);
      alert("File upload failed.");
    }
  };

  return (
    <div className="border-t border-gray-800 p-4">

      {/* Uploaded file preview */}
      {uploadedFile && (
        <div className="mb-2 rounded-lg bg-green-900/30 p-2 text-sm text-green-400">
          📄 {uploadedFile}
        </div>
      )}

      <div className="flex items-center rounded-xl bg-[#2b2b2b] p-3">

        {/* Upload Button */}
        <label
          htmlFor="file-upload"
          className="mr-3 cursor-pointer text-2xl hover:text-green-400"
          title="Upload PDF"
        >
          📎
        </label>

        <input
          id="file-upload"
          type="file"
          accept=".pdf"
          hidden
          onChange={handleFileUpload}
        />

        {/* Chat Input */}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Message MultiMind AI..."
          className="flex-1 bg-transparent outline-none"
        />

        {/* Send Button */}
        <button
          onClick={handleSend}
          className="ml-3 rounded-lg bg-white px-5 py-2 font-semibold text-black"
        >
          Send
        </button>
      </div>
    </div>
  );
}