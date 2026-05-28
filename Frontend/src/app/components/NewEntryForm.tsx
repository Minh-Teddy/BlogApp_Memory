import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

interface NewEntryFormProps {
  onAddEntry: (title: string, content: string, mood: string) => void;
}

export function NewEntryForm({ onAddEntry }: NewEntryFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onAddEntry(title, content, mood);
      setTitle('');
      setContent('');
      setMood('');
      setIsExpanded(false);
    }
  };

  const moods = ['😊 Happy', '😔 Sad', '😌 Peaceful', '😤 Frustrated', '🤔 Thoughtful', '😴 Tired', '🎉 Excited'];

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full bg-primary text-primary-foreground rounded-lg p-4 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
      >
        <PlusCircle size={20} />
        New Journal Entry
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6">
      <h3 className="mb-4">New Entry</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block mb-2 text-sm">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your entry a title..."
            className="w-full bg-input-background rounded-md px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
          />
        </div>
        <div>
          <label htmlFor="mood" className="block mb-2 text-sm">
            Mood (optional)
          </label>
          <div className="flex flex-wrap gap-2">
            {moods.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m === mood ? '' : m)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  mood === m
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent text-accent-foreground hover:bg-muted'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="content" className="block mb-2 text-sm">
            What's on your mind?
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts..."
            rows={6}
            className="w-full bg-input-background rounded-md px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-primary text-primary-foreground rounded-md px-4 py-2 hover:opacity-90 transition-opacity"
          >
            Save Entry
          </button>
          <button
            type="button"
            onClick={() => {
              setIsExpanded(false);
              setTitle('');
              setContent('');
              setMood('');
            }}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-muted transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
