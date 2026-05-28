import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import {
  CalendarDays,
  Globe,
  Heart,
  Lock,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
} from 'lucide-react';
import { Memory, Privacy } from '../../types';

interface MemoryCardProps {
  memory: Memory;
  onClick: () => void;
}

function getActionCount(seed: number, base: number) {
  return Math.max(1, (seed * 17 + base) % 900);
}

export function MemoryCard({ memory, onClick }: MemoryCardProps) {
  const postedAgo = formatDistanceToNow(new Date(memory.memoryDate), {
    addSuffix: true,
    locale: vi,
  });
  const visibleImages = memory.images.slice(0, 4);
  const extraImages = memory.images.length - visibleImages.length;

  return (
    <article
      onClick={onClick}
      className="group cursor-pointer border-b border-border px-4 py-5 transition-colors hover:bg-muted/35"
    >
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
            {memory.host.fullName.charAt(0).toUpperCase()}
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-card text-card-foreground">
            +
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h2 className="font-semibold text-card-foreground">{memory.host.fullName}</h2>
                <span className="text-sm text-muted-foreground">{postedAgo}</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  {memory.privacy === Privacy.PRIVATE ? <Lock size={13} /> : <Globe size={13} />}
                  {memory.privacy === Privacy.PRIVATE ? 'Riêng tư' : 'Công khai'}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-semibold leading-snug text-card-foreground">
                {memory.title}
              </h3>
            </div>

            <button
              onClick={(event) => event.stopPropagation()}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-card-foreground"
              aria-label="Tùy chọn"
            >
              <MoreHorizontal size={20} />
            </button>
          </div>

          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-7 text-card-foreground">
            {memory.content}
          </p>

          <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} />
              {new Date(memory.memoryDate).toLocaleDateString('vi-VN')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} />
              {memory.city}, {memory.country}
            </span>
          </div>

          {visibleImages.length > 0 && (
            <div
              className={`mt-4 grid overflow-hidden rounded-lg border border-border ${
                visibleImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
              } gap-0.5 bg-border`}
            >
              {visibleImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`relative bg-muted ${
                    visibleImages.length === 1 ? 'aspect-[16/10]' : 'aspect-square'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={memory.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {extraImages > 0 && index === visibleImages.length - 1 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-xl font-semibold text-white">
                      +{extraImages}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center gap-6 text-muted-foreground">
            <button
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full transition-colors hover:text-rose-500"
            >
              <Heart size={20} />
              <span className="text-sm">{getActionCount(memory.id, 31)}</span>
            </button>
            <button
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full transition-colors hover:text-card-foreground"
            >
              <MessageCircle size={20} />
              <span className="text-sm">{memory.commentsCount ?? 0}</span>
            </button>
            <button
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full transition-colors hover:text-card-foreground"
            >
              <Repeat2 size={20} />
              <span className="text-sm">{getActionCount(memory.id, 7)}</span>
            </button>
            <button
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full transition-colors hover:text-card-foreground"
            >
              <Send size={20} />
              <span className="text-sm">{getActionCount(memory.id, 13)}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
