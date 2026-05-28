import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { mockMemories } from '../../mockData';

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
  onSwitchToRegister: () => void;
}

// Lấy tất cả ảnh từ memories
const allImages = mockMemories.flatMap(memory => memory.images.map(img => img.url));

// Chia ảnh thành 3 cột và nhân đôi để tạo vòng lặp
const column1 = [...allImages.filter((_, i) => i % 3 === 0), ...allImages.filter((_, i) => i % 3 === 0)];
const column2 = [...allImages.filter((_, i) => i % 3 === 1), ...allImages.filter((_, i) => i % 3 === 1)];
const column3 = [...allImages.filter((_, i) => i % 3 === 2), ...allImages.filter((_, i) => i % 3 === 2)];

function ScrollingColumn({ images, speed }: { images: string[]; speed: number }) {
  return (
    <div className="flex-1 overflow-hidden relative">
      <div
        className="flex flex-col gap-4"
        style={{
          animation: `scroll ${speed}s linear infinite`,
        }}
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Memory ${index}`}
            className="w-full h-64 object-cover rounded-lg shadow-md"
          />
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
      `}</style>
    </div>
  );
}

export function LoginForm({ onLogin, onSwitchToRegister }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, password);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-2/3 relative overflow-hidden bg-linear-to-br from-amber-50 to-rose-50">
        <div className="absolute inset-0 flex gap-4 p-4">
          <ScrollingColumn images={column1} speed={30} />
          <ScrollingColumn images={column2} speed={40} />
          <ScrollingColumn images={column3} speed={35} />
        </div>

        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-transparent" />

        <div className="absolute bottom-12 left-12 text-white z-10 max-w-xl">
          <h2 className="text-4xl mb-4">Lưu giữ kỷ niệm của bạn</h2>
          <p className="text-lg text-white/90">
            Ghi lại những khoảnh khắc đáng nhớ, chia sẻ câu chuyện của bạn
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/3 flex items-center justify-center px-6 py-12 bg-background">
        <div className="container">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-foreground mb-2">Memory</h1>
              <p className="text-muted-foreground">Đăng nhập vào tài khoản của bạn</p>
            </div>
          

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block mb-1 text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-input-background rounded-xl px-3 py-4 focus:outline-none focus:ring-2 focus:ring-ring shadow-md"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 text-sm">
                Mật khẩu
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full  rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring shadow-md"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground rounded-xl py-3 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md"
            >
              <LogIn size={20} />
              Đăng nhập
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              Chưa có tài khoản?{' '}
              <button
                onClick={onSwitchToRegister}
                className="text-primary hover:underline font-medium"
              >
                Đăng ký ngay
              </button>
            </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
