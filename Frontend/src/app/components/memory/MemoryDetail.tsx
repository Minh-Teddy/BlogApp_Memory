import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ArrowLeft, MapPin, Calendar, Lock, Globe, User } from 'lucide-react';
import { Memory, Comment } from '../../types';
import { CommentSection } from './CommentSection';

interface MemoryDetailProps {
  memory: Memory;
  comments: Comment[];
  currentUser: Memory['host'];
  onBack: () => void;
  onAddComment: (content: string, parentId?: number) => void;
}

export function MemoryDetail({ memory, comments, currentUser, onBack, onAddComment }: MemoryDetailProps) {
  const formattedDate = format(new Date(memory.memoryDate), 'EEEE, dd MMMM yyyy', { locale: vi });

  const hasLocation = memory.images.some(img => img.latitude && img.longitude);
  const firstLocationImage = memory.images.find(img => img.latitude && img.longitude);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Quay lại
        </button>

        <div className="space-y-6">
          <div className="bg-card rounded-[20px] p-8 border border-border shadow-md">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="text-foreground flex-1">{memory.title}</h1>
              {memory.privacy === 'PRIVATE' ? (
                <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground text-sm px-3 py-1.5 rounded-full">
                  <Lock size={14} />
                  Riêng tư
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-accent text-accent-foreground text-sm px-3 py-1.5 rounded-full">
                  <Globe size={14} />
                  Công khai
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar size={16} />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={16} />
                <span>
                  {memory.address && `${memory.address}, `}
                  {memory.city}, {memory.country}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <User size={16} />
                <span>{memory.host.fullName}</span>
              </div>
            </div>

            <p className="text-foreground whitespace-pre-wrap leading-relaxed">
              {memory.content}
            </p>
          </div>

          {memory.images.length > 0 && (
            <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
              <h2 className="mb-4">Hình ảnh ({memory.images.length})</h2>
              <div className={`grid gap-4 ${
                memory.images.length === 1 ? 'grid-cols-1' :
                memory.images.length === 2 ? 'grid-cols-2' :
                'grid-cols-2 md:grid-cols-3'
              }`}>
                {memory.images.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.url}
                      alt="Memory"
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                    {image.dateTaken && (
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                        {format(new Date(image.dateTaken), 'dd/MM/yyyy HH:mm')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasLocation && firstLocationImage && (
            <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
              <h2 className="mb-4">Vị trí</h2>
              <div className="bg-muted rounded-xl p-4 text-center">
                <MapPin size={32} className="mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Tọa độ: {firstLocationImage.latitude?.toFixed(4)}, {firstLocationImage.longitude?.toFixed(4)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  (Map view sẽ được tích hợp sau)
                </p>
              </div>
            </div>
          )}

          <CommentSection
            comments={comments}
            currentUser={currentUser}
            onAddComment={onAddComment}
          />
        </div>
      </div>
    </div>
  );
}
