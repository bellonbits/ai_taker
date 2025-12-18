import React, { useState } from 'react';
import { MessageSquare, Search, Send, Bot, Phone, MoreVertical, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { gql, useMutation, useQuery } from '@apollo/client';

// GraphQL Queries (Matches Schema)
const GET_CONVERSATIONS = gql`
  query GetConversations {
    conversations {
      id
      customerPhone
      platform
      status
      lastMessage
      messages {
        id
        content
        senderType
        createdAt
      }
      cart {
        totalAmount
        items {
          name
          price
        }
      }
    }
  }
`;

const GENERATE_AI_RESPONSE = gql`
  mutation GenerateAIResponse($conversationId: ID!) {
    generateAIResponse(conversationId: $conversationId)
  }
`;

export const Dashboard: React.FC = () => {
    const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
    const [inputText, setInputText] = useState('');
    const [aiResponse, setAiResponse] = useState<string | null>(null);

    // Queries & Mutations
    const { data, loading, error, refetch } = useQuery(GET_CONVERSATIONS, {
        pollInterval: 5000 // Poll every 5s for new messages
    });

    const [sendMessage] = useMutation(gql`
    mutation SendMessage($conversationId: ID!, $content: String!) {
      sendMessage(conversationId: $conversationId, content: $content) {
        id
        content
        senderType
        createdAt
      }
    }
  `, {
        onCompleted: () => {
            setInputText('');
            refetch();
        }
    });

    const [generateAI, { loading: aiLoading }] = useMutation(GENERATE_AI_RESPONSE, {
        onCompleted: (data) => {
            setAiResponse(data.generateAIResponse);
        }
    });

    const conversations = data?.conversations || [];
    const activeConversation = conversations.find((c: any) => c.id === selectedConvId) || conversations[0];

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim() || !activeConversation) return;
        sendMessage({ variables: { conversationId: activeConversation.id, content: inputText } });
    };

    const handleGenerateAI = () => {
        if (!activeConversation) return;
        generateAI({ variables: { conversationId: activeConversation.id } });
    };

    if (loading) return <div className="h-screen flex items-center justify-center bg-dark-900 text-white">Loading Dashboard...</div>;
    if (error) return <div className="h-screen flex items-center justify-center bg-dark-900 text-red-400">Error loading dashboard: {error.message}</div>;

    return (
        <div className="h-screen pt-20 bg-dark-900 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-80 border-r border-white/10 flex flex-col bg-dark-800">
                <div className="p-4 border-b border-white/10">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full bg-dark-900 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {conversations.map((conv: any) => (
                        <div
                            key={conv.id}
                            onClick={() => setSelectedConvId(conv.id)}
                            className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${activeConversation?.id === conv.id ? 'bg-white/5 border-l-2 border-l-brand-500' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-medium text-white">{conv.customerPhone}</span>
                                <span className="text-xs text-gray-500">10:05 AM</span>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded ${conv.platform === 'WHATSAPP' ? 'bg-green-500/20 text-green-400' : 'bg-purple-500/20 text-purple-400'}`}>
                                    {conv.platform}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 truncate">{conv.lastMessage}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col bg-dark-900">
                {activeConversation ? (
                    <>
                        {/* Header */}
                        <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-dark-800/50 backdrop-blur">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-emerald-400 flex items-center justify-center text-white font-bold">
                                    {activeConversation.customerPhone[1]}
                                </div>
                                <div>
                                    <div className="text-white font-medium">{activeConversation.customerPhone}</div>
                                    <div className="text-xs text-brand-400 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" /> Online
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="sm"><Phone size={18} /></Button>
                                <Button variant="ghost" size="sm"><MoreVertical size={18} /></Button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {activeConversation.messages.map((msg: any) => (
                                <div key={msg.id} className={`flex ${msg.senderType === 'USER' ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[70%] p-4 rounded-2xl ${msg.senderType === 'USER' ? 'bg-dark-800 text-white rounded-tl-none' : 'bg-brand-600 text-white rounded-tr-none'}`}>
                                        <p className="text-sm">{msg.content}</p>
                                        <span className="text-[10px] opacity-50 mt-1 block">{msg.createdAt}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* AI Suggestion Area */}
                        {aiResponse && (
                            <div className="px-6 pb-2">
                                <div className="bg-gradient-to-r from-brand-900/40 to-dark-800 border border-brand-500/30 rounded-xl p-4 flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-brand-500/20 text-brand-400 mt-1">
                                        <Bot size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-medium text-brand-400 mb-1">AI Response Suggestion</h4>
                                        <p className="text-gray-300 text-sm mb-3">{aiResponse}</p>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="primary" onClick={() => { setInputText(aiResponse); setAiResponse(null); }}>Apply</Button>
                                            <Button size="sm" variant="ghost" onClick={() => setAiResponse(null)}>Dismiss</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/10 bg-dark-800">
                            <div className="flex items-center gap-2 mb-2">
                                <button
                                    onClick={handleGenerateAI}
                                    disabled={aiLoading}
                                    className="text-xs flex items-center gap-1.5 text-brand-400 hover:text-brand-300 transition-colors px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 disabled:opacity-50"
                                >
                                    <Bot size={14} /> {aiLoading ? 'Generating...' : 'Generate AI Reply'}
                                </button>
                            </div>
                            <form className="flex gap-4" onSubmit={handleSend}>
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500/50"
                                />
                                <Button variant="primary" className="px-6 rounded-xl"><Send size={18} /></Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                        Select a conversation to start chatting
                    </div>
                )}
            </div>

            {/* Right Sidebar (Customer Info) */}
            <div className="w-80 border-l border-white/10 bg-dark-800 p-6 hidden lg:block">
                {activeConversation ? (
                    <>
                        <div className="text-center mb-8">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white">
                                {activeConversation.customerPhone[1]}
                            </div>
                            <h3 className="text-white font-medium text-lg">{activeConversation.customerPhone}</h3>
                            <p className="text-gray-400 text-sm">{activeConversation.platform} Contact</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Conversation Status</h4>
                                <div className="bg-dark-900 p-4 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-400">Status</span>
                                        <span className={`text-xs px-2 py-1 rounded-full ${activeConversation.status === 'OPEN' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                                            {activeConversation.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Active Cart</h4>
                                {activeConversation.cart && activeConversation.cart.items && activeConversation.cart.items.length > 0 ? (
                                    <div className="bg-dark-900 p-4 rounded-xl border border-white/5 space-y-3">
                                        {activeConversation.cart.items.map((item: any, idx: number) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                                                    <ShoppingBag size={16} className="text-gray-400" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-white">{item.name}</div>
                                                    <div className="text-xs text-gray-500">${item.price.toFixed(2)}</div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="pt-2 border-t border-white/5 flex justify-between text-sm">
                                            <span className="text-gray-400">Total</span>
                                            <span className="text-white font-medium">${activeConversation.cart.totalAmount.toFixed(2)}</span>
                                        </div>
                                        <Button variant="outline" size="sm" className="w-full mt-2">Send Recovery Link</Button>
                                    </div>
                                ) : (
                                    <div className="bg-dark-900 p-4 rounded-xl border border-white/5 text-gray-500 text-sm text-center">
                                        No active cart
                                    </div>
                                )}
                            </div>

                            {/* Placeholder for future Cart/Order integration */}
                            <div>
                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Customer Details</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Phone</span>
                                        <span className="text-white">{activeConversation.customerPhone}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Platform</span>
                                        <span className="text-white">{activeConversation.platform}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-500 text-sm">
                        Select a conversation to view details
                    </div>
                )}
            </div>
        </div>
    );
};
