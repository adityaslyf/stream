// File: app/page.tsx

'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react'; // 1. Import useState

export default function Chat() {
  // 2. Destructure `sendMessage` instead of the old helpers
  const { messages, sendMessage, status } = useChat();

  // 3. Manage the input state yourself
  const [input, setInput] = useState('');

  // 4. Handle form submission manually
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      // Send the message to the AI
      sendMessage({ text: input });
      // Clear the input field
      setInput('');
    }
  };

  return (
    <div className="flex flex-col w-full max-w-xl py-24 mx-auto stretch">
      {/* Display the chat messages */}
      {messages.map(m => (
        <div key={m.id} className="whitespace-pre-wrap py-2">
          <span className="font-bold">
            {m.role === 'user' ? 'You: ' : 'Gemini: '}
          </span>
          {m.parts.map((part, i) => {
            if (part.type === 'text') {
              return <span key={i}>{part.text}</span>;
            }
          })}
        </div>
      ))}

      {/* The form for user input */}
      {/* 5. Wire up the form and input to your new state and handler */}
      <form onSubmit={handleSubmit} className="fixed bottom-0 w-full max-w-xl mb-8">
        <input
          className="w-full p-2 border border-gray-300 rounded shadow-xl"
          value={input}
          placeholder="Ask Gemini anything..."
          onChange={e => setInput(e.target.value)}
          disabled={status !== 'ready'}
        />
      </form>
    </div>
  );
}