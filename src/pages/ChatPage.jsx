import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useChatStore } from '@/store/useChatStore';
import Header from '@/components/layout/Header';
import ChatArea from '@/components/chat/ChatArea';

export default function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setActiveConversation, conversations } = useChatStore();

  useEffect(() => {
    if (id) {
      const exists = conversations.find(c => c.id === id);
      if (exists) {
        setActiveConversation(id);
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [id]);

  return (
    <>
      <Header />
      <ChatArea />
    </>
  );
}
