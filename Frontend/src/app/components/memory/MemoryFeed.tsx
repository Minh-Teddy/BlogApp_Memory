import { useMemo, useState } from 'react';
import { Edit3, Plus, Search } from 'lucide-react';
import { Memory, Privacy } from '../../types';
import { MemoryCard } from './MemoryCard';

interface MemoryFeedProps {
  memories: Memory[];
  onMemoryClick: (memory: Memory) => void;
  onCreateClick: () => void;
}

type FeedTab = 'for-you' | 'following' | 'private' | 'blogs';

const tabs: { id: FeedTab; label: string }[] = [
  { id: 'for-you', label: 'Dành cho bạn' },
  { id: 'following', label: 'Đang theo dõi' },
  { id: 'private', label: 'Bài viết riêng tư' },
  { id: 'blogs', label: 'Memorythreads' },
];

export function MemoryFeed({ memories, onMemoryClick, onCreateClick }: MemoryFeedProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>('for-you');
  const [query, setQuery] = useState('');

  const filteredMemories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return memories.filter((memory) => {
      const matchesQuery =
        !normalizedQuery ||
        memory.title.toLowerCase().includes(normalizedQuery) ||
        memory.content.toLowerCase().includes(normalizedQuery) ||
        memory.host.fullName.toLowerCase().includes(normalizedQuery) ||
        memory.city.toLowerCase().includes(normalizedQuery);

      if (!matchesQuery) {
        return false;
      }

      if (activeTab === 'private') {
        return memory.privacy === Privacy.PRIVATE;
      }

      return true;
    });
  }, [activeTab, memories, query]);

  const featuredHosts = useMemo(() => {
    const uniqueHosts = new Map<number, Memory['host']>();
    memories.forEach((memory) => uniqueHosts.set(memory.host.id, memory.host));
    return Array.from(uniqueHosts.values()).slice(0, 4);
  }, [memories]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-0 md:grid-cols-[1fr_320px] md:px-4 lg:grid-cols-[220px_minmax(0,640px)_280px]">
        <aside className="hidden pt-6 lg:block">
          <div className="sticky top-20 space-y-2">
            <button className="w-full rounded-lg bg-foreground px-4 py-3 text-left text-sm text-background">
              Memory
            </button>
            <button className="w-full rounded-lg px-4 py-3 text-left text-sm text-muted-foreground hover:bg-muted">
              Khám phá
            </button>
            <button className="w-full rounded-lg px-4 py-3 text-left text-sm text-muted-foreground hover:bg-muted">
              Đã lưu
            </button>
          </div>
        </aside>

        <section className="min-h-screen border-x border-border bg-card">
          <div className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur">
            <div className="flex items-center justify-between px-4 py-3">
              <h1 className="text-lg font-semibold text-card-foreground">Memory</h1>
              <button
                onClick={onCreateClick}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85"
                aria-label="Tạo memory"
              >
                <Plus size={20} />
              </button>
            </div>

            <div className="grid grid-cols-4 text-sm font-medium text-muted-foreground">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-12 px-2 py-3 transition-colors hover:bg-muted/70 ${
                    activeTab === tab.id ? 'text-card-foreground' : ''
                  }`}
                >
                  <span className="line-clamp-1">{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-12 -translate-x-1/2 rounded-full bg-card-foreground" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="border-b border-border px-4 py-4">
            <button
              onClick={onCreateClick}
              className="flex w-full items-start gap-3 rounded-lg text-left transition-colors hover:bg-muted/60"
            >
              <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Edit3 size={18} />
              </div>
              <div className="flex-1 py-1">
                <p className="text-sm text-muted-foreground">Hôm nay bạn muốn ghi lại điều gì?</p>
                <p className="mt-2 text-base text-card-foreground">Viết một memory mới...</p>
              </div>
            </button>
          </div>

          <div className="border-b border-border px-4 py-3">
            <label className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
              <Search size={17} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm theo tiêu đề, nội dung, tác giả hoặc địa điểm"
                className="min-w-0 flex-1 bg-transparent text-card-foreground outline-none placeholder:text-muted-foreground"
              />
            </label>
          </div>

          {filteredMemories.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-card-foreground">Chưa có bài memory nào trong luồng này.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tạo bài đầu tiên để bắt đầu một thread ký ức của bạn.
              </p>
              <button
                onClick={onCreateClick}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-opacity hover:opacity-85"
              >
                <Plus size={18} />
                Tạo memory
              </button>
            </div>
          ) : (
            <div>
              {filteredMemories.map((memory) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  onClick={() => onMemoryClick(memory)}
                />
              ))}
            </div>
          )}
        </section>

        <aside className="hidden pt-6 md:block">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <h2 className="text-sm font-semibold text-card-foreground">Tác giả nổi bật</h2>
              <div className="mt-4 space-y-3">
                {featuredHosts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Chưa có tác giả nào.</p>
                ) : (
                  featuredHosts.map((host) => (
                    <div key={host.id} className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-semibold text-card-foreground">
                        {host.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-card-foreground">{host.fullName}</p>
                        <p className="truncate text-xs text-muted-foreground">{host.email}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h2 className="text-sm font-semibold text-card-foreground">Blogthreads</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Memory giờ được trình bày như một luồng blog ngắn: dễ đọc, dễ phản hồi và tập trung vào câu chuyện.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
