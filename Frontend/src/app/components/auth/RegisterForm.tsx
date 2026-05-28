import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { mockMemories } from '../../mockData';

interface RegisterFormProps {
  onRegister: (email: string, fullName: string, phoneNumber: string, password: string) => void;
  onSwitchToLogin: () => void;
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

export function RegisterForm({ onRegister, onSwitchToLogin }: RegisterFormProps) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không khớp!');
      return;
    }
    if (email && fullName && password) {
      onRegister(email, fullName, phoneNumber, password);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-2/3 relative overflow-hidden bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="absolute inset-0 flex gap-4 p-4">
          <ScrollingColumn images={column1} speed={30} />
          <ScrollingColumn images={column2} speed={40} />
          <ScrollingColumn images={column3} speed={35} />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

        <div className="absolute bottom-12 left-12 text-white z-10 max-w-xl">
          <h2 className="text-4xl mb-4">Khởi đầu hành trình kỷ niệm</h2>
          <p className="text-lg text-white/90">
            Tham gia cộng đồng để lưu giữ và chia sẻ những khoảnh khắc đáng nhớ nhất
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/3 flex items-center justify-center px-6 py-12 bg-background">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-foreground mb-2">Memory</h1>
            <p className="text-muted-foreground">Tạo tài khoản mới</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block mb-2 text-sm">
                Họ và tên
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label htmlFor="phoneNumber" className="block mb-2 text-sm">
                Số điện thoại (tùy chọn)
              </label>
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0912345678"
                className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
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
                className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block mb-2 text-sm">
                Xác nhận mật khẩu
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground rounded-xl py-3 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md mt-6"
            >
              <UserPlus size={20} />
              Đăng ký
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              Đã có tài khoản?{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-primary hover:underline font-medium"
              >
                Đăng nhập
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
