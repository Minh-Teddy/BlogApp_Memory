# 📱 Project "Memory" — Mô tả cho Figma

## Tổng quan

**Memory** là một ứng dụng web cho phép người dùng lưu giữ và chia sẻ các **kỷ niệm** (memories) theo dạng nhật ký đa phương tiện — bao gồm văn bản, hình ảnh, địa điểm và thời gian. Ứng dụng hướng đến trải nghiệm mang tính cá nhân, giống như một cuốn album ký ức kỹ thuật số có gắn định vị.

- **Tech stack Backend**: Spring Boot + JWT Auth + Cloudinary (lưu ảnh) + PostgreSQL/MySQL
- **Frontend dự kiến**: Angular (port 4200)
- **Kiến trúc**: REST API, Stateless JWT

---

## 👥 Người dùng & Vai trò

| Role | Mô tả |
|------|-------|
| `HOST` | Người tạo và sở hữu Memory |
| `GUEST` | Người dùng thường, xem và comment |
| `ADMIN` | Quản trị viên hệ thống |

---

## 🗃️ Mô hình dữ liệu (Data Model)

### 1. User (Người dùng)
| Trường | Kiểu | Ghi chú |
|--------|------|---------|
| id | Long | Auto-increment |
| email | String | Unique, bắt buộc |
| fullName | String | Tên đầy đủ |
| phoneNumber | String | Tùy chọn |
| password | String | Lưu dạng hash BCrypt |
| role | Enum | ADMIN / GUEST / HOST |

### 2. Memory (Kỷ niệm)
| Trường | Kiểu | Ghi chú |
|--------|------|---------|
| id | Long | Auto-increment |
| title | String | Tiêu đề, bắt buộc |
| content | Text | Nội dung mô tả dài |
| memoryDate | DateTime | Ngày kỷ niệm xảy ra |
| address | String | Địa chỉ cụ thể |
| city | String | Thành phố |
| country | String | Quốc gia |
| privacy | Enum | PUBLIC / PRIVATE |
| host | User | Người tạo (FK → User) |

### 3. MemoryImage (Hình ảnh kỷ niệm)
| Trường | Kiểu | Ghi chú |
|--------|------|---------|
| id | Long | Auto-increment |
| memory | Memory | FK → Memory |
| url | String | Link Cloudinary HTTPS |
| publicId | String | ID Cloudinary (để xóa) |
| createdAt | DateTime | Ngày upload |
| dateTaken | DateTime | Ngày chụp (từ EXIF) |
| latitude | Double | Tọa độ GPS (vĩ độ) |
| longitude | Double | Tọa độ GPS (kinh độ) |

### 4. Comment (Bình luận)
| Trường | Kiểu | Ghi chú |
|--------|------|---------|
| id | Long | Auto-increment |
| content | String | Nội dung bình luận |
| memory | Memory | FK → Memory |
| user | User | Ai comment |
| parent | Comment | Comment cha (null = gốc) |
| createAt | DateTime | Thời gian tạo |
| replies | List\<Comment\> | Danh sách reply con |

---

## 🔌 API Endpoints (Các màn hình cần thiết kế)

### 🔐 Authentication — `/api/auth`

| Method | Endpoint | Mô tả | Màn hình Figma |
|--------|----------|-------|---------------|
| POST | `/api/auth/register` | Đăng ký tài khoản | **Màn hình Đăng ký** |
| POST | `/api/auth/login` | Đăng nhập, trả về JWT token | **Màn hình Đăng nhập** |

**Response Login/Register:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9..."
}
```

---

### 👤 User — `/api/v1/users`

| Method | Endpoint | Mô tả | Màn hình Figma |
|--------|----------|-------|---------------|
| GET | `/api/v1/users?role=&page=0&size=10` | Danh sách người dùng (có phân trang, lọc theo role) | **Trang quản lý User (Admin)** |
| GET | `/api/v1/users/{id}` | Thông tin 1 người dùng | **Trang Profile** |

---

### 🧠 Memory — `/api/v1/memories`

| Method | Endpoint | Mô tả | Màn hình Figma |
|--------|----------|-------|---------------|
| POST | `/api/v1/memories/create` | Tạo memory mới | **Form Tạo Memory** |
| GET | `/api/v1/memories?page=0&size=10` | Danh sách tất cả memory (phân trang) | **Trang chủ / Feed** |
| GET | `/api/v1/memories/{id}` | Xem chi tiết 1 memory | **Trang chi tiết Memory** |

**Request tạo Memory:**
```json
{
  "title": "Chuyến đi Đà Lạt",
  "content": "Một chuyến đi tuyệt vời...",
  "address": "Hồ Xuân Hương",
  "city": "Đà Lạt",
  "country": "Việt Nam"
}
```

---

### 🖼️ Memory Images — `/api/v1/memories/{memoryId}/media`

| Method | Endpoint | Mô tả | Màn hình Figma |
|--------|----------|-------|---------------|
| POST | `/api/v1/memories/{memoryId}/media` | Upload ảnh cho memory (multipart/form-data) | **Tính năng Upload ảnh** |

**Response:**
```json
{
  "data": [
    { "id": 1, "imageUrl": "https://res.cloudinary.com/..." },
    { "id": 2, "imageUrl": "https://res.cloudinary.com/..." }
  ]
}
```

---

### 💬 Comment — `/api/v1/comment`

| Method | Endpoint | Mô tả | Màn hình Figma |
|--------|----------|-------|---------------|
| POST | `/api/v1/comment/create` | Tạo comment (hỗ trợ reply lồng nhau) | **Section bình luận** |

**Request Comment:**
```json
{
  "content": "Kỷ niệm đẹp quá!",
  "memoryId": 5,
  "parentId": null
}
```

---

## 🖼️ Các màn hình cần thiết kế trong Figma

### 1. 🔑 Màn hình xác thực
- **Đăng ký**: Form nhập Email, Họ tên, Số điện thoại, Mật khẩu
- **Đăng nhập**: Form nhập Email + Mật khẩu → nhận JWT token

### 2. 🏠 Trang chủ (Feed)
- Danh sách Memory theo dạng card/grid
- Mỗi card hiển thị: ảnh thumbnail, tiêu đề, địa điểm (city, country), ngày kỷ niệm, privacy badge (PUBLIC/PRIVATE)
- Phân trang (pagination)
- Nút "+ Tạo Memory"

### 3. 📝 Form Tạo Memory
- Input: Tiêu đề, Nội dung (textarea), Địa chỉ, Thành phố, Quốc gia
- (Sau khi tạo xong → upload ảnh riêng)
- Chọn quyền riêng tư: PUBLIC / PRIVATE

### 4. 🖼️ Upload Ảnh
- Drag & Drop hoặc chọn file
- Preview ảnh trước khi upload
- Hiển thị thông tin EXIF (ngày chụp, tọa độ GPS) nếu có
- Upload lên Cloudinary, trả về URL

### 5. 📄 Trang Chi tiết Memory
- Tiêu đề, nội dung đầy đủ
- Địa điểm với map view (latitude/longitude từ ảnh)
- Gallery ảnh (grid)
- Thông tin người tạo
- Section bình luận

### 6. 💬 Section Bình luận
- Danh sách comment dạng thread (cha → con reply)
- Form nhập comment mới
- Hiển thị tên người dùng + thời gian tạo

### 7. 👤 Trang Profile người dùng
- Avatar, Tên đầy đủ, Email, Số điện thoại
- Role badge (HOST / GUEST / ADMIN)
- Danh sách Memory của user đó

### 8. 🛠️ Trang Admin (quản lý User)
- Bảng danh sách người dùng
- Lọc theo Role (ADMIN / GUEST / HOST)
- Phân trang

---

## 🗺️ User Flow Diagram

```
[Chưa đăng nhập]
    ↓
[Đăng ký] hoặc [Đăng nhập]
    ↓
[Trang chủ - Feed]
    ├── Xem danh sách Memory
    ├── Click vào Memory → [Chi tiết Memory]
    │       ├── Xem gallery ảnh
    │       ├── Xem vị trí trên map
    │       └── Đọc & viết bình luận
    └── Click "+ Tạo" → [Form Tạo Memory]
            └── Tạo xong → [Upload ảnh cho Memory]
                    └── Hoàn thành → [Chi tiết Memory]
```

---

## 🎨 Gợi ý Design System cho Figma

| Thành phần | Gợi ý |
|-----------|-------|
| **Màu chủ đạo** | Warm tones (amber, rose, cream) — gợi cảm giác hoài niệm |
| **Typography** | Serif cho tiêu đề (Playfair Display), Sans-serif cho nội dung (Inter) |
| **Cards** | Bo góc lớn (16-20px), shadow nhẹ, ảnh thumbnail chiếm 60% |
| **Badge Privacy** | Chip nhỏ: 🔒 Private (xám) / 🌍 Public (xanh lá) |
| **Comment thread** | Indent lồng nhau, đường kẻ dọc nối cha-con |
| **Upload zone** | Dashed border, icon cloud-upload, hover highlight |

