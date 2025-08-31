import { useUser } from "@/contexts/UserContext";
import { Nameinput } from "./NameInput";
import { ChatInput } from "./ChatInput";
import { ChatMessages } from "./ChatMessages";

export const Chat = () => {
  const userCtx = useUser();
  if (!userCtx) return null;
  if (!userCtx.user) return <Nameinput />;

  return (
    <div className="border border-white/30 rounded-md">
      <div className="h-96 p-3 overflow-y-scroll">
        <ChatMessages />
      </div>
      <div className="border-t border-t-white/30">
        <ChatInput name={userCtx.user} />
      </div>
      <div className="border-t border-t-white/30">
        <ChatInput name="bot" />
      </div>
    </div>
  );
};
