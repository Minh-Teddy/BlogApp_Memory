import { useState } from 'react';
import { ArrowLeft, Upload, X, Lock, Globe } from 'lucide-react';
import { Privacy } from '../../types';

interface CreateMemoryFormProps {
  onBack: () => void;
  onSubmit: (data: {
    title: string;
    content: string;
    address: string;
    city: string;
    country: string;
    privacy: Privacy;
    images: File[];
  }) => void;
}

export function CreateMemoryForm({ onBack, onSubmit }: CreateMemoryFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Việt Nam');
  const [privacy, setPrivacy] = useState<Privacy>(Privacy.PUBLIC);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages([...images, ...files]);

    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && content && city && country) {
      onSubmit({ title, content, address, city, country, privacy, images });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Quay lại
        </button>

        <h1 className="text-foreground mb-8">Tạo kỷ niệm mới</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
            <h3 className="mb-4">Thông tin cơ bản</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block mb-2 text-sm">
                  Tiêu đề *
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Chuyến đi Đà Lạt mùa hoa dã quỳ"
                  className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
              </div>

              <div>
                <label htmlFor="content" className="block mb-2 text-sm">
                  Nội dung *
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Kể về kỷ niệm của bạn..."
                  rows={6}
                  className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
            <h3 className="mb-4">Địa điểm</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="address" className="block mb-2 text-sm">
                  Địa chỉ cụ thể
                </label>
                <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ví dụ: Hồ Xuân Hương"
                  className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block mb-2 text-sm">
                    Thành phố *
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ví dụ: Đà Lạt"
                    className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block mb-2 text-sm">
                    Quốc gia *
                  </label>
                  <input
                    id="country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Ví dụ: Việt Nam"
                    className="w-full bg-input-background rounded-xl px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
            <h3 className="mb-4">Hình ảnh</h3>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                  <p className="text-foreground mb-1">Tải ảnh lên</p>
                  <p className="text-sm text-muted-foreground">
                    Chọn hoặc kéo thả ảnh vào đây
                  </p>
                </label>
              </div>

              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full aspect-square object-cover rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
            <h3 className="mb-4">Quyền riêng tư</h3>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setPrivacy(Privacy.PUBLIC)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                  privacy === Privacy.PUBLIC
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <Globe size={20} />
                Công khai
              </button>
              <button
                type="button"
                onClick={() => setPrivacy(Privacy.PRIVATE)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                  privacy === Privacy.PRIVATE
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <Lock size={20} />
                Riêng tư
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl hover:opacity-90 transition-opacity"
          >
            Tạo kỷ niệm
          </button>
        </form>
      </div>
    </div>
  );
}
