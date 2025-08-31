import { useChat } from "@/contexts/ChatContext";
import { KeyboardEvent, useState } from "react";

type Props = {
  name: string;
};
export const ChatInput = ({ name }: Props) => {
  const chatCtx = useChat();
  const [textInput, setTextInput] = useState("");
  const handleKeyUpAction = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.code.toLocaleLowerCase() === "enter") {
      chatCtx?.addMessage(name, textInput.trim());
      setTextInput("");
    }
  };

  return (
    <input
      type="text"
      placeholder={`${name}, digite uma mensagem  (e aperte enter)`}
      className="w-full bg-transparent text-white text-md outline-none"
      value={textInput}
      onChange={(e) => setTextInput(e.target.value)}
      onKeyUp={handleKeyUpAction}
    />
  );
};
