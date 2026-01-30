'use client';

import { useState, useEffect, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Send, Loader2, Phone, User as UserIcon } from 'lucide-react';
import { useUser, useFirestore, useMemoFirebase, useCollection, useFirebaseApp, useDoc, addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, limit, serverTimestamp, doc } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { toast } from '@/hooks/use-toast';
import { moderateChatMessage } from '@/ai/flows/moderate-chat-message';
import { Skeleton } from '@/components/ui/skeleton';
import { VoiceHuddle } from '@/components/voice-huddle';

interface ChatMessage {
  id: string;
  uid: string;
  text: string;
  createdAt: any;
  displayName?: string;
  photoURL?: string;
}

interface UserProfile {
    isPremium?: boolean;
}

export default function ChatPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const firebaseApp = useFirebaseApp();
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  const [huddleConfig, setHuddleConfig] = useState<{ channel: string, token: string } | null>(null);
  const [isJoiningHuddle, setIsJoiningHuddle] = useState(false);

  // For this MVP, we use a single, global chat room.
  const chatRoomId = 'global';

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile } = useDoc<UserProfile>(userProfileRef);

  const messagesRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'chats', chatRoomId, 'messages');
  }, [firestore]);

  const messagesQuery = useMemoFirebase(() => {
    if (!messagesRef || !user) return null;
    return query(messagesRef, orderBy('createdAt', 'asc'), limit(100));
  }, [messagesRef, user]);

  const { data: messages, isLoading: isLoadingMessages } = useCollection<ChatMessage>(messagesQuery);
  
  // Ensure the global chat document exists so rules can pass on read.
  useEffect(() => {
    if (!firestore || !user) return;
    const chatDocRef = doc(firestore, 'chats', chatRoomId);
    setDocumentNonBlocking(chatDocRef, { name: 'Global Chat' }, { merge: true });
  }, [firestore, user]);
  
  useEffect(() => {
    if (scrollAreaRef.current && !huddleConfig) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, huddleConfig]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user || !messagesRef) return;

    setIsSending(true);
    try {
      const moderationResult = await moderateChatMessage({ message: input });
      if (moderationResult.isProfane) {
        toast({
          variant: 'destructive',
          title: 'Message Blocked',
          description: 'Your message was flagged for inappropriate content.',
        });
        return;
      }

      addDocumentNonBlocking(messagesRef, {
        text: input,
        uid: user.uid,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
      });
      setInput('');
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not send your message.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const startHuddle = async () => {
    setIsJoiningHuddle(true);
    try {
        const functions = getFunctions(firebaseApp);
        const generateAgoraToken = httpsCallable<{ channelName: string }, { token: string }>(functions, 'generateAgoraToken');
        const result = await generateAgoraToken({ channelName: chatRoomId });
        setHuddleConfig({ channel: chatRoomId, token: result.data.token });
    } catch (error: any) {
        console.error("Error getting Agora token:", error);
        toast({
            variant: "destructive",
            title: "Could not start call",
            description: error.message || "You may not have permission to start calls."
        });
    } finally {
        setIsJoiningHuddle(false);
    }
  };
  
  const onLeaveHuddle = () => {
    setHuddleConfig(null);
  };
  
  if (isUserLoading) {
    return <div className="flex h-full items-center justify-center">Loading Chat...</div>;
  }

  if (!user) {
    return (
      <div className="flex h-full items-center justify-center text-center">
        <div>
          <h2 className="text-2xl font-bold">Please log in</h2>
          <p className="text-muted-foreground">You need to be logged in to join the chat.</p>
        </div>
      </div>
    );
  }
  
  if (huddleConfig) {
      return (
        <VoiceHuddle
            channelName={huddleConfig.channel}
            token={huddleConfig.token}
            onLeave={onLeaveHuddle}
        />
      )
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col border rounded-lg">
      <div className="p-4 border-b flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <Bot className="h-8 w-8 text-primary" />
            <div>
                <h3 className="text-lg font-semibold">Global Chat</h3>
                <p className="text-sm text-muted-foreground">Talk to everyone in Gatherly!</p>
            </div>
        </div>
        {userProfile?.isPremium && (
            <Button onClick={startHuddle} disabled={isJoiningHuddle}>
                {isJoiningHuddle ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Phone className="mr-2 h-4 w-4"/>}
                Start Voice Huddle
            </Button>
        )}
      </div>
      <ScrollArea className="flex-1 p-4 bg-muted/20" ref={scrollAreaRef}>
        <div className="space-y-4">
          {isLoadingMessages && !messages ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-12 w-1/2 ml-auto" />
              <Skeleton className="h-16 w-2/3" />
            </div>
          ) : (
            messages?.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${msg.uid === user.uid ? 'justify-end' : 'justify-start'}`}
              >
                {msg.uid !== user.uid && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={msg.photoURL} alt={msg.displayName || 'User avatar'} />
                    <AvatarFallback>{msg.displayName?.charAt(0).toUpperCase() || 'G'}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`rounded-lg px-4 py-2 max-w-xs lg:max-w-md ${
                    msg.uid === user.uid ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  }`}
                >
                  {msg.uid !== user.uid && <p className="text-xs font-bold mb-1">{msg.displayName || 'Guest'}</p>}
                  <p>{msg.text}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSend} className="relative">
          <Input
            placeholder="Type a message..."
            className="pr-12 h-12"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isSending}
          />
          <Button size="icon" type="submit" className="absolute right-2 top-1/2 -translate-y-1/2" disabled={isSending || !input.trim()}>
            {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
