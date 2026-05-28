import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';

export interface Entry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: string;
}

interface JournalEntryProps {
  entry: Entry;
  onDelete: (id: string) => void;
}

export function JournalEntry({ entry, onDelete }: JournalEntryProps) {
  const formattedDate = format(new Date(entry.date), 'EEEE, MMMM d, yyyy');
  const formattedTime = format(new Date(entry.date), 'h:mm a');

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-foreground mb-1">{entry.title}</h3>
          <p className="text-muted-foreground text-sm">
            {formattedDate} at {formattedTime}
          </p>
        </div>
        <button
          onClick={() => onDelete(entry.id)}
          className="text-muted-foreground hover:text-destructive transition-colors p-2 rounded-md hover:bg-accent"
          aria-label="Delete entry"
        >
          <Trash2 size={18} />
        </button>
      </div>
      {entry.mood && (
        <div className="mb-3">
          <span className="inline-block bg-accent text-accent-foreground text-sm px-3 py-1 rounded-full">
            {entry.mood}
          </span>
        </div>
      )}
      <p className="text-foreground whitespace-pre-wrap">{entry.content}</p>
    </div>
  );
}
