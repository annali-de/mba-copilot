'use client';

import { useState } from 'react';
import { Compass, Timer, X } from 'lucide-react';

export type ToolMode = 'refresher' | 'apply';

export const TOOLS = {
  refresher: {
    title: 'Five-minute refresher',
    summary: 'Key ideas, formulas and common mistakes before a meeting.',
    icon: Timer,
    label: 'What topic do you need a refresher on?',
    placeholder: 'e.g. Bank valuation, or negotiation',
    action: 'Get my refresher',
    rows: 2,
  },
  apply: {
    title: 'Apply it to my situation',
    summary: 'Describe a challenge and get frameworks from your courses.',
    icon: Compass,
    label: 'What are you facing?',
    placeholder: 'e.g. I am about to lead a new team that has lost two senior people.',
    action: 'Suggest an approach',
    rows: 6,
  },
} as const;

export default function ToolModal({
  mode,
  onClose,
  onSubmit,
}: {
  mode: ToolMode;
  onClose: () => void;
  onSubmit: (text: string) => void;
}) {
  const [text, setText] = useState('');
  const tool = TOOLS[mode];
  const Icon = tool.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="tool-title"
        className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl p-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) onSubmit(text.trim());
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="tool-title" className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Icon className="w-5 h-5 text-columbia-500" />
            {tool.title}
          </h2>
          <button type="button" onClick={onClose} className="p-1 hover:bg-slate-100 rounded" aria-label="Close">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <label htmlFor="tool-text" className="block text-sm font-medium text-slate-700 mb-2">
          {tool.label}
        </label>
        <textarea
          id="tool-text"
          autoFocus
          rows={tool.rows}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={tool.placeholder}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-columbia-500"
        />
        <p className="mt-2 text-xs text-slate-500">
          This goes to outside AI services. Leave out employer and client names or confidential details.
        </p>
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-4 py-2 bg-columbia-600 text-white rounded-lg hover:bg-columbia-700 disabled:opacity-50"
          >
            {tool.action}
          </button>
        </div>
      </form>
    </div>
  );
}
