import {
  CalendarDays,
  Coffee,
  MessageCircle,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { createAssistantReply } from '../data/assistantEngine';

const welcome = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi, I’m Verdant Assistant. I can help you discover drinks from the current menu, compare options, customize a recommendation, manage your shared bag, or prepare a sample seat booking.',
  suggestions: ['Recommend something for me', 'I want something refreshing', 'I want something under ₹300', 'Book a seat'],
};

function RecommendationCard({ recommendation, onAdd, onCustomize }) {
  const { product, why } = recommendation;
  return (
    <div className="overflow-hidden rounded-xl border border-[#1A1A1A]/10 bg-[#F7F5F0]">
      <div className="flex items-start gap-3 p-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1E3932] text-[#D4E9E2]">
          <Coffee className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-display text-sm font-semibold leading-tight text-[#1E3932]">{product.name}</h4>
            <span className="tabular-nums shrink-0 text-xs font-semibold text-[#006241]">₹{product.price}</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">{why}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => onAdd(product)} className="min-h-[32px] rounded-md bg-[#006241] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#004C32]">Add Tall</button>
            <button type="button" onClick={() => onCustomize(product)} className="min-h-[32px] rounded-md border border-[#1A1A1A]/15 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1A1A1A] hover:bg-[#EBE6DC]">Customize</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingForm({ onComplete }) {
  const [details, setDetails] = useState({ date: '', time: '', guests: '2', seating: 'Indoor table' });
  const update = (key, value) => setDetails((prev) => ({ ...prev, [key]: value }));
  return (
    <div className="mt-3 rounded-xl border border-[#006241]/20 bg-white p-3">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#1E3932]"><CalendarDays className="h-4 w-4 text-[#006241]" /> Demo booking details</div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-[11px] text-[#57534E]">Date<input type="date" value={details.date} onChange={(e) => update('date', e.target.value)} className="mt-1 min-h-[36px] w-full rounded-md border border-[#1A1A1A]/15 bg-[#F7F5F0] px-2 text-xs text-[#1A1A1A]" /></label>
        <label className="text-[11px] text-[#57534E]">Time<select value={details.time} onChange={(e) => update('time', e.target.value)} className="mt-1 min-h-[36px] w-full rounded-md border border-[#1A1A1A]/15 bg-[#F7F5F0] px-2 text-xs text-[#1A1A1A]"><option value="">Choose</option><option>10:00 AM</option><option>1:00 PM</option><option>4:00 PM</option><option>7:00 PM</option></select></label>
        <label className="text-[11px] text-[#57534E]">People<select value={details.guests} onChange={(e) => update('guests', e.target.value)} className="mt-1 min-h-[36px] w-full rounded-md border border-[#1A1A1A]/15 bg-[#F7F5F0] px-2 text-xs text-[#1A1A1A]"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label>
        <label className="text-[11px] text-[#57534E]">Seating<select value={details.seating} onChange={(e) => update('seating', e.target.value)} className="mt-1 min-h-[36px] w-full rounded-md border border-[#1A1A1A]/15 bg-[#F7F5F0] px-2 text-xs text-[#1A1A1A]"><option>Indoor table</option><option>Window seat</option><option>Quiet corner</option></select></label>
      </div>
      <button type="button" disabled={!details.date || !details.time} onClick={() => onComplete(details)} className="mt-3 min-h-[38px] w-full rounded-md bg-[#006241] px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Prepare demo booking summary</button>
      <p className="mt-2 text-[10px] leading-relaxed text-[#57534E]">Sample availability only. No live seat check or real reservation is made.</p>
    </div>
  );
}

export default function VerdantAssistant({ onAddToCart, onSelectProduct, onOpenCart, cartCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([welcome]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [bookingMessageId, setBookingMessageId] = useState(null);
  const [preferences, setPreferences] = useState({});

  const messageCountLabel = useMemo(() => messages.filter((message) => message.role === 'user').length, [messages]);

  const sendMessage = (value) => {
    const trimmed = value.trim();
    if (!trimmed || isTyping) return;
    const userMessage = { id: `${Date.now()}-user`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    window.setTimeout(() => {
      const reply = createAssistantReply(trimmed, preferences);
      setPreferences(reply.preferences || preferences);
      setMessages((prev) => [...prev, { ...reply, id: `${Date.now()}-assistant`, role: 'assistant' }]);
      setIsTyping(false);
    }, 420);
  };

  const resetConversation = () => {
    setMessages([{ ...welcome, id: `${Date.now()}-welcome` }]);
    setPreferences({});
    setBookingMessageId(null);
  };

  const addTall = (product) => onAddToCart({ product, size: 'Tall', milk: 'Whole Dairy Milk', unitPrice: product.price, quantity: 1 });

  const completeBooking = (messageId, details) => {
    setBookingMessageId(messageId);
    setMessages((prev) => [...prev, {
      id: `${Date.now()}-booking`,
      role: 'assistant',
      text: `Demo booking summary: ${details.guests} ${Number(details.guests) === 1 ? 'person' : 'people'} on ${details.date} at ${details.time}, preference: ${details.seating}. This is a demonstration confirmation only; no real seat has been reserved.`,
      suggestions: ['Recommend a drink for the visit', 'Show my bag'],
    }]);
  };

  return (
    <>
      {isOpen && (
        <section className="fixed bottom-4 right-4 z-[60] flex h-[min(680px,calc(100vh-6rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#1A1A1A]/10 bg-[#F7F5F0] shadow-2xl" aria-label="Verdant Assistant chat">
          <header className="flex items-center justify-between bg-[#1E3932] px-4 py-3 text-white">
            <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#006241]"><Sparkles className="h-4 w-4" /></div><div><h2 className="font-display text-base font-semibold">Verdant Assistant</h2><p className="text-[10px] text-[#D4E9E2]">Menu guidance · shared bag support</p></div></div>
            <div className="flex items-center gap-1"><button type="button" onClick={resetConversation} aria-label="Restart conversation" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/75 hover:bg-white/10 hover:text-white"><RotateCcw className="h-4 w-4" /></button><button type="button" onClick={() => setIsOpen(false)} aria-label="Close Verdant Assistant" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/75 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button></div>
          </header>

          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 bg-white px-4 py-2 text-[11px] text-[#57534E]"><span>{messageCountLabel ? `${messageCountLabel} message${messageCountLabel === 1 ? '' : 's'} in this conversation` : 'Start with a question or suggestion'}</span><button type="button" onClick={onOpenCart} className="inline-flex items-center gap-1 font-semibold text-[#006241] hover:text-[#004C32]"><ShoppingBag className="h-3.5 w-3.5" />Bag ({cartCount})</button></div>

          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-4" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={`max-w-[92%] ${message.role === 'user' ? 'rounded-2xl rounded-br-sm bg-[#006241] text-white' : 'rounded-2xl rounded-bl-sm border border-[#1A1A1A]/10 bg-white text-[#1A1A1A]'} px-3.5 py-3`}>
                  <p className="text-xs leading-relaxed">{message.text}</p>
                  {message.comparison && <div className="mt-3 grid grid-cols-2 gap-2">{message.comparison.map((product) => <div key={product.id} className="rounded-lg bg-[#F7F5F0] p-2"><p className="font-display text-xs font-semibold text-[#1E3932]">{product.name}</p><p className="mt-1 text-[10px] text-[#57534E]">{product.category} · ₹{product.price}</p><button type="button" onClick={() => onSelectProduct(product)} className="mt-2 text-[10px] font-semibold text-[#006241]">Customize</button></div>)}</div>}
                  {message.recommendations && <div className="mt-3 space-y-2">{message.recommendations.map((recommendation) => <RecommendationCard key={recommendation.product.id} recommendation={recommendation} onAdd={addTall} onCustomize={onSelectProduct} />)}</div>}
                  {message.booking && !bookingMessageId && <BookingForm onComplete={(details) => completeBooking(message.id, details)} />}
                  {message.booking && bookingMessageId === message.id && <p className="mt-2 text-[10px] font-medium text-[#006241]">Summary added below.</p>}
                  {message.suggestions?.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{message.suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} className="rounded-full border border-[#006241]/25 bg-[#F7F5F0] px-2.5 py-1.5 text-[10px] font-semibold text-[#006241] hover:bg-[#EBE6DC]">{suggestion}</button>)}</div>}
                </div>
              </div>
            ))}
            {isTyping && <div className="flex justify-start"><div className="rounded-2xl rounded-bl-sm border border-[#1A1A1A]/10 bg-white px-4 py-3 text-xs text-[#57534E]"><span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#006241]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#006241] [animation-delay:120ms]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#006241] [animation-delay:240ms]" /> Thinking from the menu</span></div></div>}
          </div>

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(input); }} className="border-t border-[#1A1A1A]/10 bg-white p-3"><div className="flex items-center gap-2"><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about drinks, prices, or your bag…" aria-label="Message Verdant Assistant" className="min-h-[42px] min-w-0 flex-1 rounded-lg border border-[#1A1A1A]/15 bg-[#F7F5F0] px-3 text-xs text-[#1A1A1A] placeholder:text-[#57534E]/70 focus:border-[#006241] focus:outline-none" /><button type="submit" disabled={!input.trim() || isTyping} aria-label="Send message" className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#006241] text-white hover:bg-[#004C32] disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button></div><p className="mt-2 text-[10px] text-[#57534E]">Rule-based menu assistant · no AI API or real booking service required</p></form>
        </section>
      )}
      {!isOpen && <button type="button" onClick={() => setIsOpen(true)} aria-label="Open Verdant Assistant" className="fixed bottom-5 right-5 z-[55] inline-flex min-h-[56px] items-center gap-2 rounded-full bg-[#006241] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#004C32]"><MessageCircle className="h-5 w-5" /><span className="hidden sm:inline">Ask Verdant</span><span className="sr-only">Assistant</span></button>}
    </>
  );
}
