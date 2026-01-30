'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Send, User, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navigateTo } from '@/ai/flows/chatbot-flow';
import { usePathname, useRouter } from 'next/navigation';

type Message = {
  sender: 'user' | 'bot';
  text: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: "Hello! How can I help you navigate the app today?" },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await navigateTo({ query: input, currentPage: pathname });
      
      let botMessage: Message;

      if(response.navigation) {
          botMessage = { sender: 'bot', text: `Navigating you to ${response.navigation.page}...` };
          router.push(response.navigation.path);
          setTimeout(() => setIsOpen(false), 1000);
      } else {
           botMessage = { sender: 'bot', text: response.response };
      }
      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      const errorMessage: Message = { sender: 'bot', text: "Sorry, I had trouble understanding that. Can you rephrase?" };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button size="icon" className="rounded-full w-14 h-14 shadow-lg">
              {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" align="end" className="w-80 p-0 rounded-lg overflow-hidden">
            <div className="flex flex-col h-[28rem]">
              <header className="p-4 bg-primary text-primary-foreground">
                <h3 className="font-semibold">Gatherly Guide</h3>
              </header>
              <ScrollArea className="flex-1 p-4 bg-muted/20">
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-end gap-2',
                        msg.sender === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {msg.sender === 'bot' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                      <div
                        className={cn(
                          'rounded-lg px-3 py-2 max-w-[85%]',
                          msg.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary'
                        )}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                       {msg.sender === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                    </div>
                  ))}
                   {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                      <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                      <div className="rounded-lg px-3 py-2 bg-secondary">
                        <div className="flex items-center space-x-1">
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse"></span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
              <div className="p-4 border-t">
                <div className="relative">
                  <Input
                    placeholder="e.g., Go to trivia"
                    className="pr-12"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    disabled={isLoading}
                  />
                  <Button
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={handleSend}
                    disabled={isLoading}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
