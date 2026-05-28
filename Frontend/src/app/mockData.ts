import { User, UserRole, Memory, Privacy, MemoryImage, Comment } from './types';

export const mockCurrentUser: User = {
  id: 1,
  email: 'user@example.com',
  fullName: 'Nguyễn Văn An',
  phoneNumber: '0912345678',
  role: UserRole.HOST
};

const mockUser2: User = {
  id: 2,
  email: 'mai@example.com',
  fullName: 'Trần Thị Mai',
  role: UserRole.GUEST
};

const mockUser3: User = {
  id: 3,
  email: 'hoang@example.com',
  fullName: 'Lê Văn Hoàng',
  role: UserRole.HOST
};

export const mockMemories: Memory[] = [
  {
    id: 1,
    title: 'Chuyến đi Đà Lạt mùa hoa dã quỳ',
    content: 'Một chuyến đi tuyệt vời cùng gia đình. Chúng tôi đã đi thăm thác Datanla, hồ Xuân Hương và thưởng thức những món ăn đặc sản tại chợ đêm. Thời tiết mát mẻ và phong cảnh thơ mộng khiến tôi không muốn rời xa nơi đây.',
    memoryDate: '2024-11-15T10:00:00Z',
    address: 'Hồ Xuân Hương',
    city: 'Đà Lạt',
    country: 'Việt Nam',
    privacy: Privacy.PUBLIC,
    host: mockCurrentUser,
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800',
        publicId: 'sample1',
        createdAt: '2024-11-15T10:00:00Z',
        dateTaken: '2024-11-15T09:30:00Z',
        latitude: 11.9404,
        longitude: 108.4583
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        publicId: 'sample2',
        createdAt: '2024-11-15T11:00:00Z'
      },
      {
        id: 20,
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
        publicId: 'sample20',
        createdAt: '2024-11-15T12:00:00Z'
      }
    ],
    commentsCount: 3
  },
  {
    id: 2,
    title: 'Sinh nhật bạn thân tại Hà Nội',
    content: 'Bữa tiệc sinh nhật đáng nhớ với những người bạn thân nhất. Chúng tôi đã cùng nhau ăn mừng tại một nhà hàng nhỏ ấm cúng gần Hồ Gươm.',
    memoryDate: '2024-10-20T18:00:00Z',
    address: 'Phố cổ Hà Nội',
    city: 'Hà Nội',
    country: 'Việt Nam',
    privacy: Privacy.PRIVATE,
    host: mockCurrentUser,
    images: [
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
        publicId: 'sample3',
        createdAt: '2024-10-20T18:00:00Z'
      },
      {
        id: 21,
        url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
        publicId: 'sample21',
        createdAt: '2024-10-20T18:30:00Z'
      },
      {
        id: 22,
        url: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800',
        publicId: 'sample22',
        createdAt: '2024-10-20T19:00:00Z'
      }
    ],
    commentsCount: 5
  },
  {
    id: 3,
    title: 'Phố cổ Hội An về đêm',
    content: 'Lần đầu tiên đến Hội An, tôi đã bị mê hoặc bởi vẻ đẹp cổ kính và lãng mạn của phố cổ về đêm. Những chiếc đèn lồng lung linh tạo nên khung cảnh như cổ tích.',
    memoryDate: '2024-09-05T20:00:00Z',
    address: 'Phố cổ Hội An',
    city: 'Hội An',
    country: 'Việt Nam',
    privacy: Privacy.PUBLIC,
    host: mockUser3,
    images: [
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800',
        publicId: 'sample4',
        createdAt: '2024-09-05T20:00:00Z',
        latitude: 15.8801,
        longitude: 108.3380
      },
      {
        id: 5,
        url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        publicId: 'sample5',
        createdAt: '2024-09-05T20:30:00Z'
      },
      {
        id: 6,
        url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
        publicId: 'sample6',
        createdAt: '2024-09-05T21:00:00Z'
      }
    ],
    commentsCount: 8
  },
  {
    id: 4,
    title: 'Biển Nha Trang xanh ngắt',
    content: 'Kỳ nghỉ hè tuyệt vời bên bờ biển. Nước biển trong xanh, cát trắng mịn và những buổi chiều ngắm hoàng hôn thật lãng mạn.',
    memoryDate: '2024-07-12T15:00:00Z',
    address: 'Bãi biển Trần Phú',
    city: 'Nha Trang',
    country: 'Việt Nam',
    privacy: Privacy.PUBLIC,
    host: mockUser2,
    images: [
      {
        id: 7,
        url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800',
        publicId: 'sample7',
        createdAt: '2024-07-12T15:00:00Z'
      },
      {
        id: 23,
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
        publicId: 'sample23',
        createdAt: '2024-07-12T16:00:00Z'
      },
      {
        id: 24,
        url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
        publicId: 'sample24',
        createdAt: '2024-07-12T17:00:00Z'
      }
    ],
    commentsCount: 2
  },
  {
    id: 5,
    title: 'Hà Giang mùa hoa tam giác mạch',
    content: 'Chuyến phượt đáng nhớ qua các cung đường quanh co. Những thửa ruộng bậc thang xanh mướt và hoa tam giác mạch hồng rực rỡ tạo nên bức tranh thiên nhiên tuyệt đẹp.',
    memoryDate: '2024-10-10T08:00:00Z',
    address: 'Cao nguyên đá Đồng Văn',
    city: 'Hà Giang',
    country: 'Việt Nam',
    privacy: Privacy.PUBLIC,
    host: mockUser3,
    images: [
      {
        id: 25,
        url: 'https://images.unsplash.com/photo-1523906630133-f6934a1ab2b9?w=800',
        publicId: 'sample25',
        createdAt: '2024-10-10T08:00:00Z'
      },
      {
        id: 26,
        url: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800',
        publicId: 'sample26',
        createdAt: '2024-10-10T09:00:00Z'
      }
    ],
    commentsCount: 7
  },
  {
    id: 6,
    title: 'Sài Gòn về đêm',
    content: 'Thành phố không ngủ với ánh đèn lung linh. Đi dạo bên bờ sông Sài Gòn, ngắm nhìn những tòa nhà cao tầng phản chiếu trên mặt nước.',
    memoryDate: '2024-08-25T20:00:00Z',
    address: 'Bến Bạch Đằng',
    city: 'TP. Hồ Chí Minh',
    country: 'Việt Nam',
    privacy: Privacy.PUBLIC,
    host: mockUser2,
    images: [
      {
        id: 27,
        url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
        publicId: 'sample27',
        createdAt: '2024-08-25T20:00:00Z'
      },
      {
        id: 28,
        url: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=800',
        publicId: 'sample28',
        createdAt: '2024-08-25T21:00:00Z'
      }
    ],
    commentsCount: 4
  }
];

export const mockComments: Comment[] = [
  {
    id: 1,
    content: 'Kỷ niệm đẹp quá! Mình cũng muốn đi Đà Lạt lắm 😍',
    user: mockUser2,
    createAt: '2024-11-16T08:00:00Z',
    replies: [
      {
        id: 2,
        content: 'Bạn nên đi vào mùa hoa dã quỳ nha, đẹp lắm!',
        user: mockCurrentUser,
        createAt: '2024-11-16T09:00:00Z',
        replies: []
      }
    ]
  },
  {
    id: 3,
    content: 'Ảnh chụp đẹp lắm bạn ơi!',
    user: mockUser3,
    createAt: '2024-11-17T10:00:00Z',
    replies: []
  }
];
