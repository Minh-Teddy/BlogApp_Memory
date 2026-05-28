import { useEffect, useState } from 'react';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { MemoryFeed } from './components/memory/MemoryFeed';
import { CreateMemoryForm } from './components/memory/CreateMemoryForm';
import { MemoryDetail } from './components/memory/MemoryDetail';
import { UserProfile } from './components/user/UserProfile';
import { Navigation } from './components/Navigation';
import { Memory, User, Privacy, Comment } from './types';
import { api, clearAuthToken } from './api';

type Screen =
  | { type: 'login' }
  | { type: 'register' }
  | { type: 'feed' }
  | { type: 'create' }
  | { type: 'detail'; memory: Memory }
  | { type: 'profile'; user: User };

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [screen, setScreen] = useState<Screen>({ type: 'login' });
  const [memories, setMemories] = useState<Memory[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(api.hasToken());
  const [error, setError] = useState<string | null>(null);

  const loadMemories = async () => {
    const nextMemories = await api.getMemories();
    setMemories(nextMemories);
  };

  useEffect(() => {
    if (!api.hasToken()) {
      return;
    }

    const restoreSession = async () => {
      try {
        const user = await api.getCurrentUser();
        setCurrentUser(user);
        await loadMemories();
        setScreen({ type: 'feed' });
      } catch (err) {
        clearAuthToken();
        setError(err instanceof Error ? err.message : 'Khong the khoi phuc phien dang nhap');
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      setError(null);
      const user = await api.login(email, password);
      setCurrentUser(user);
      await loadMemories();
      setScreen({ type: 'feed' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dang nhap that bai');
    }
  };

  const handleRegister = async (email: string, fullName: string, phoneNumber: string, password: string) => {
    try {
      setError(null);
      const user = await api.register(email, fullName, phoneNumber, password);
      setCurrentUser(user);
      await loadMemories();
      setScreen({ type: 'feed' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dang ky that bai');
    }
  };

  const handleLogout = () => {
    clearAuthToken();
    setCurrentUser(null);
    setMemories([]);
    setComments([]);
    setScreen({ type: 'login' });
  };

  const handleCreateMemory = async (data: {
    title: string;
    content: string;
    address: string;
    city: string;
    country: string;
    privacy: Privacy;
    images: File[];
  }) => {
    try {
      setError(null);
      const newMemory = await api.createMemory(data);
      setMemories([newMemory, ...memories]);
      setComments([]);
      setScreen({ type: 'detail', memory: newMemory });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tao memory that bai');
    }
  };

  const openMemoryDetail = async (memory: Memory) => {
    setScreen({ type: 'detail', memory });
    try {
      setError(null);
      setComments(await api.getComments(memory.id));
    } catch (err) {
      setComments([]);
      setError(err instanceof Error ? err.message : 'Khong tai duoc binh luan');
    }
  };

  const handleAddComment = async (content: string, parentId?: number) => {
    if (screen.type !== 'detail') {
      return;
    }

    try {
      setError(null);
      await api.addComment(screen.memory.id, content, parentId);
      setComments(await api.getComments(screen.memory.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gui binh luan that bai');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
        Dang tai...
      </div>
    );
  }

  if (!currentUser) {
    if (screen.type === 'register') {
      return (
        <>
          <RegisterForm
            onRegister={handleRegister}
            onSwitchToLogin={() => setScreen({ type: 'login' })}
          />
          {error && <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-destructive text-destructive-foreground px-4 py-3 rounded-xl shadow-lg max-w-lg">{error}</div>}
        </>
      );
    }
    return (
      <>
        <LoginForm
          onLogin={handleLogin}
          onSwitchToRegister={() => setScreen({ type: 'register' })}
        />
        {error && <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-destructive text-destructive-foreground px-4 py-3 rounded-xl shadow-lg max-w-lg">{error}</div>}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        currentUser={currentUser}
        onNavigateHome={() => setScreen({ type: 'feed' })}
        onNavigateProfile={() => setScreen({ type: 'profile', user: currentUser })}
        onLogout={handleLogout}
      />

      {screen.type === 'feed' && (
        <MemoryFeed
          memories={memories}
          onMemoryClick={openMemoryDetail}
          onCreateClick={() => setScreen({ type: 'create' })}
        />
      )}

      {screen.type === 'create' && (
        <CreateMemoryForm
          onBack={() => setScreen({ type: 'feed' })}
          onSubmit={handleCreateMemory}
        />
      )}

      {screen.type === 'detail' && (
        <MemoryDetail
          memory={screen.memory}
          comments={comments}
          currentUser={currentUser}
          onBack={() => setScreen({ type: 'feed' })}
          onAddComment={handleAddComment}
        />
      )}

      {screen.type === 'profile' && (
        <UserProfile
          user={screen.user}
          memories={memories.filter(m => m.host.id === screen.user.id)}
          onBack={() => setScreen({ type: 'feed' })}
          onMemoryClick={openMemoryDetail}
        />
      )}

      {error && <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-destructive text-destructive-foreground px-4 py-3 rounded-xl shadow-lg max-w-lg">{error}</div>}
    </div>
  );
}
