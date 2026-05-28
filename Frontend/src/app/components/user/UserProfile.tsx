import { ArrowLeft, Mail, Phone, Shield } from 'lucide-react';
import { User, Memory, UserRole } from '../../types';
import { MemoryCard } from '../memory/MemoryCard';

interface UserProfileProps {
  user: User;
  memories: Memory[];
  onBack: () => void;
  onMemoryClick: (memory: Memory) => void;
}

export function UserProfile({ user, memories, onBack, onMemoryClick }: UserProfileProps) {
  const getRoleBadge = (role: UserRole) => {
    const badges = {
      [UserRole.ADMIN]: { text: 'Quản trị viên', color: 'bg-destructive text-destructive-foreground' },
      [UserRole.HOST]: { text: 'Người tạo', color: 'bg-primary text-primary-foreground' },
      [UserRole.GUEST]: { text: 'Khách', color: 'bg-secondary text-secondary-foreground' }
    };
    return badges[role];
  };

  const badge = getRoleBadge(user.role);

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

        <div className="bg-card rounded-[20px] p-8 border border-border shadow-md mb-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-3xl shrink-0">
              {user.fullName.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-foreground">{user.fullName}</h1>
                <span className={`text-xs px-3 py-1 rounded-full ${badge.color}`}>
                  {badge.text}
                </span>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>{user.email}</span>
                </div>
                {user.phoneNumber && (
                  <div className="flex items-center gap-2">
                    <Phone size={16} />
                    <span>{user.phoneNumber}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Shield size={16} />
                  <span>ID: {user.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-6">Kỷ niệm của {user.fullName} ({memories.length})</h2>
          {memories.length === 0 ? (
            <div className="bg-card rounded-[20px] p-12 border border-border text-center">
              <p className="text-muted-foreground">
                Người dùng này chưa có kỷ niệm nào
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {memories.map((memory) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  onClick={() => onMemoryClick(memory)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
