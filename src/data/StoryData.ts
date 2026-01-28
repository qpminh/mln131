export interface Choice {
  label: string;
  targetX: number;
  isCorrect: boolean;
  nextId: string;
  impact?: { awareness: number; year: number };
}

export interface NPC {
  id: string;
  x: number;
  type: "thanh" | "hanh" | "neighbor" | "spirit" | "worker";
  dialogue: string;
  mood?: "thoughtful" | "stern" | "kind" | "mystic";
}

export interface KnowledgeItem {
  text: string;
  image?: string;
}

// --- 1. TYPES & INTERFACES ---
export interface WorldNode {
  id: string;
  positionX: number;
  area: string;
  period: string;
  dialogue: string;
  choices: Choice[];
  knowledge?: string | KnowledgeItem[];
  image?: string;
  ambientColor: string;
  charactersInView: string[];
  weather?: "clear" | "rain" | "dust" | "mist";
  bgm: string; //Quản lý tên file nhạc
  showKnowledgeOn?: "always" | "correct" | "incorrect" | "never";
}

// --- 4. WORLD DATA ---
export const worldData: Record<string, WorldNode> = {
  start: {
    id: "start",
    area: "Chái Bếp Củi",
    period: "Kỷ nguyên Bao cấp",
    bgm: "The Climb.mp3", // Tên file nhạc trong public/sounds/
    ambientColor: "linear-gradient(to bottom, #2d1606, #050505)",
    dialogue: "Khói bếp mù sương quyện mùi rơm rạ. Dưới mái tranh này, lời gia huấn tổ tiên còn nặng hơn cả mâm cơm chiều.",
    charactersInView: ["thanh"],
    weather: "dust",
    positionX: 0,
    choices: [
      { label: "Vượt ngưỡng cửa gỗ", targetX: 1200, isCorrect: false, nextId: "porch" }
    ]
  },
  porch: {
    id: "porch",
    area: "Hiên Nhà Ngói",
    period: "Thập niên 60",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #4a1d0d, #1a202c)",
    dialogue: "Tiếng mõ tre vang xa tận cuối bãi. Hạnh đang vò gạo, còn những định kiến cũ kỹ đang vò nát giấc mơ của cô ấy.",
    charactersInView: ["thanh", "hanh"],
    weather: "mist",
    knowledge: "Định kiến là một bộ lọc cũ kỹ mà qua đó con người nhìn thế giới. Muốn thấy sự thật, phải dũng cảm tháo bỏ bộ lọc ấy.",
    positionX: 1200,
    choices: [
      { label: "Cầm lấy đôi đũa cả (Sẻ chia)", targetX: 2200, isCorrect: true, nextId: "awakening" },
      { label: "Ra quán nước đầu làng", targetX: 3000, isCorrect: false, nextId: "neighbors" }
    ]
  },
  neighbors: {
    id: "neighbors",
    area: "Gốc Đa Cổ Thụ",
    period: "Dư luận làng xã",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #1a2e21, #0a0a0a)",
    dialogue: "Ánh mắt của xóm giềng như những bản án vô hình. 'Nhập gia tùy tục', liệu anh có dám khác biệt?",
    charactersInView: ["thanh", "neighbor1"],
    weather: "clear",
    positionX: 3000,
    choices: [
      { label: "Đối mặt với sự phán xét", targetX: 1200, isCorrect: true, nextId: "porch" },
      { label: "Trôi theo dòng đời cũ", targetX: 0, isCorrect: false, nextId: "start" }
    ]
  },
  awakening: {
    id: "awakening",
    area: "Giếng Tâm Thức",
    period: "Không gian tư tưởng",
    bgm: "thanh-tinh.mp3",
    ambientColor: "rgba(185, 28, 28, 0.4)",
    dialogue: "Sự thay đổi không bắt đầu từ xã hội, nó bắt đầu từ căn bếp của chính anh.",
    knowledge: "Phủ định của phủ định: Không phải là xóa bỏ quá khứ, mà là gạn đục khơi trong, giữ lấy cái tình và bỏ đi cái xiềng xích.",
    charactersInView: ["thanh"],
    weather: "clear",
    positionX: 2200,
    choices: [
      { label: "Mở ra kỷ nguyên mới", targetX: 5000, isCorrect: true, nextId: "future" }
    ]
  }
};

//-------------
// export const worldData: Record<string, any> = {
//   start: {
//     id: "start",
//     area: "Chái Bếp Củi",
//     period: "Kỷ nguyên Bao cấp",
//     bgm: "The Climb.mp3",
//     ambientColor: "linear-gradient(to bottom, #2d1606, #050505)",
//     dialogue: "Khói bếp mù sương quyện mùi rơm rạ. Dưới mái tranh này, lời gia huấn tổ tiên còn nặng hơn cả mâm cơm chiều.",
//     charactersInView: ["thanh"],
//     weather: "dust",
//     positionX: 0,
//     choices: [
//       { label: "Vượt ngưỡng cửa gỗ", targetX: 1200, isCorrect: true, nextId: "porch" }
//     ]
//   },
//   porch: {
//     id: "porch",
//     area: "Hiên Nhà Ngói",
//     period: "Thập niên 60",
//     bgm: "lang-que.mp3",
//     dialogue: "Hạnh đang lầm lũi vò gạo. Bạn khuyên Thành nên đỡ lấy chậu gạo giúp vợ, nhưng liệu anh ta có vượt qua được cái 'sĩ' của đàn ông thời này?",
//     charactersInView: ["thanh", "hanh"],
//     choices: [
//       { label: "Khuyên Thành giúp vợ (Sẻ chia)", isCorrect: true, nextId: "porch_consequence" },
//       { label: "Mặc kệ (Theo nếp cũ)", isCorrect: false, nextId: "neighbors" }
//     ]
//   },
//   porch_consequence: {
//     id: "porch_consequence",
//     area: "Hiên Nhà Ngói",
//     period: "Thực tại nghiệt ngã",
//     dialogue: "Thành nghe lời bạn, định đưa tay đỡ chậu gạo. Nhưng tiếng cười khẩy của ông hàng xóm vọng vào: 'Gớm, nhà này đổi vai cho nhau à?'. Thành đỏ mặt, rụt tay lại, quát khẽ: 'Nấu nhanh lên!'.",
//     bgm: "lang-que.mp3",
//     // PHẦN KIẾN THỨC CÓ HÌNH VÀ PHÂN TRANG
//     knowledge: [
//       {
//         text: "PHÂN TÍCH: TỒN TẠI XÃ HỘI QUYẾT ĐỊNH Ý THỨC XÃ HỘI\n\nDù Ý thức (lời khuyên của bạn) là đúng đắn, nhưng Tồn tại xã hội (định kiến hàng xóm, nếp làng) quá nặng nề đã chi phối hành động của Thành.",
//         image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format"
//       },
//       {
//         text: "MÂU THUẪN BIỆN CHỨNG:\n\nSự tiến bộ của cá nhân luôn vấp phải lực cản của những thói quen cũ. Để thay đổi Thành, không chỉ cần lời khuyên, mà cần thay đổi cả môi trường sống chung quanh.",
//         image: "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?q=80&w=1000&auto=format"
//       }
//     ],
//     choices: [{ label: "Tìm hiểu thêm dư luận làng xã", targetX: 3000, isCorrect: true, nextId: "neighbors" }]
//   },
//   neighbors: {
//     id: "neighbors",
//     area: "Gốc Đa Cổ Thụ",
//     period: "Dư luận làng xã",
//     bgm: "lang-que.mp3",
//     dialogue: "Ánh mắt của xóm giềng như những bản án vô hình. 'Nhập gia tùy tục', liệu anh có dám khác biệt?",
//     charactersInView: ["thanh", "neighbor1"],
//     knowledge: [
//       {
//         text: "BẢN CHẤT CON NGƯỜI: Là tổng hòa các mối quan hệ xã hội. Thành không thể là chính mình khi 'cái tôi' bị nhấn chìm trong 'cái chúng ta' đầy khắt khe.",
//         image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format"
//       }
//     ],
//     choices: [
//       { label: "Đối mặt với sự phán xét", targetX: 2200, isCorrect: true, nextId: "awakening" }
//     ]
//   },
//   awakening: {
//     id: "awakening",
//     area: "Giếng Tâm Thức",
//     period: "Không gian tư tưởng",
//     bgm: "thanh-tinh.mp3",
//     dialogue: "Sự thay đổi không bắt đầu từ xã hội, nó bắt đầu từ căn bếp của chính anh.",
//     knowledge: [
//       {
//         text: "PHỦ ĐỊNH CỦA PHỦ ĐỊNH:\n\nKhông phải là xóa bỏ quá khứ, mà là gạn đục khơi trong, giữ lấy cái tình và bỏ đi cái xiềng xích định kiến.",
//         image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format"
//       }
//     ],
//     choices: [
//       { label: "Mở ra kỷ nguyên mới", targetX: 5000, isCorrect: true, nextId: "future" }
//     ]
//   }
// };

//-------------------------------
/*
export const worldData: Record<string, any> = {
  start: {
    id: "start",
    area: "KHỞI ĐẦU",
    period: "Lời Nói Đầu",
    bgm: "The Climb.mp3",
    dialogue: "Chào mừng đến với hành trình soi chiếu Gia đình Việt qua lăng kính Triết học Mác - Lênin.",
    charactersInView: ["thanh"],
    knowledge: [
      {
        text: "LỜI NÓI ĐẦU: 'GIA ĐÌNH VĂN HÓA'\nGia đình là một phạm trù lịch sử, biến đổi theo sự vận động của kinh tế và xã hội. Năm 1962, thôn Ngọc Tỉnh (Hải Phòng) được công nhận là chiếc nôi phong trào xây dựng gia đình văn hoá.",
        image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop" // Hình minh họa làng quê xưa
      }
    ],
    choices: [{ label: "Bắt đầu hành trình", isCorrect: true, nextId: "chapter1" }]
  },
  chapter1: {
    id: "chapter1",
    area: "CHƯƠNG 1",
    period: "Góc Nhìn Lý Luận",
    bgm: "lang-que.mp3",
    dialogue: "Tồn tại xã hội quyết định Ý thức xã hội. Muốn thay đổi nếp sống, phải thay đổi từ tư duy kinh tế.",
    charactersInView: ["thanh", "hanh"],
    knowledge: [
      {
        text: "1. NGUYÊN LÝ CỐT LÕI\nTheo C.Mác, đời sống vật chất (Kinh tế) quyết định đời sống tinh thần (Văn hóa). Sự tác động của CMCN 4.0 làm ý thức xã hội thay đổi: cởi mở hơn nhưng cũng thực dụng hơn.",
        image: "https://www.nso.gov.vn/wp-content/uploads/2019/12/infographic-dan-so-2019.jpg" // Dẫn chứng số liệu dân số
      },
      {
        text: "2. CƠ SỞ HẠ TẦNG & KIẾN TRÚC THƯỢNG TẦNG\nGia đình buộc phải chuyển từ 'Đại gia đình' sang 'Gia đình hạt nhân' để linh hoạt và dễ di chuyển hơn trong nền kinh tế thị trường.",
        image: "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    choices: [{ label: "Tiếp tục đến Chương 2", isCorrect: true, nextId: "chapter2" }]
  },
  chapter2: {
    id: "chapter2",
    area: "CHƯƠNG 2",
    period: "Bức Tranh Thực Tại",
    bgm: "lang-que.mp3",
    dialogue: "Mâu thuẫn biện chứng: Sự tiện nghi của công nghệ đang vô tình làm 'đứt gãy' sợi dây tình cảm gia đình.",
    charactersInView: ["thanh", "hanh", "neighbor"],
    knowledge: [
      {
        text: "MẶT TÍCH CỰC & TIÊU CỰC\nTiện nghi giúp giải phóng phụ nữ, nhưng smartphone lại tạo ra những 'Bảo mẫu công nghệ'. Chức năng tình cảm bị chuyển giao cho xã hội.",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop"
      },
      {
        text: "MÂU THUẪN CHỦ YẾU\nNghịch lý: Chúng ta vất vả kiếm tiền để 'xây tổ ấm', nhưng lại bận rộn đến mức để 'ngọn lửa' trong tổ ấm ấy nguội lạnh vì thiếu vắng chính mình.",
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    choices: [{ label: "Tìm hiểu Giải pháp (Chương 3)", isCorrect: true, nextId: "chapter3" }]
  },
  chapter3: {
    id: "chapter3",
    area: "CHƯƠNG 3",
    period: "Giải Pháp & Kiến Nghị",
    bgm: "thanh-tinh.mp3",
    dialogue: "Phủ định của phủ định: Không phải xóa bỏ công nghệ, mà là bắt công nghệ phục vụ hạnh phúc thực sự.",
    charactersInView: ["thanh", "hanh"],
    knowledge: [
      {
        text: "GIẢI PHÁP VI MÔ & VĨ MÔ\nKiến tạo 'Nghi thức gia đình' hiện đại và thực hiện chính sách 'Quyền ngắt kết nối' từ doanh nghiệp để trả lại thời gian cho gia đình.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    choices: [{ label: "Vào xem Tiểu phẩm", isCorrect: false, nextId: "play_intro" }]
  },
  play_intro: {
    id: "play_intro",
    area: "PHỤ LỤC",
    period: "Tiểu phẩm: Tấm biển đỏ",
    bgm: "lang-que.mp3",
    dialogue: "Bối cảnh: Một gia đình mải mê chạy theo danh hiệu ảo mà quên mất hơi ấm thực sự của bữa cơm chiều.",
    charactersInView: ["thanh", "hanh", "worker"],
    knowledge: [
      {
        text: "KỊCH BẢN: TẤM BIỂN ĐỎ VÀ BỮA CƠM LẠNH\nNhân vật: Ông Thành (Sĩ diện), Bà Hạnh (Nghiện online), Nam (Gen Z cô đơn). Cao trào: Nam vứt bỏ sự giả tạo, đòi hỏi một bữa cơm thật sự.",
        image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    choices: [{ label: "Bắt đầu Thử thách (Round 1)", isCorrect: true, nextId: "round1" }]
  },
  round1: {
    id: "round1",
    area: "THỬ THÁCH 1",
    period: "Bữa Cơm Công Nghệ",
    bgm: "The Climb.mp3",
    dialogue: "Bố vừa ngồi vào mâm cơm thì điện thoại báo tin nhắn công việc. Vợ định kể chuyện. Bố sẽ làm gì?",
    charactersInView: ["thanh", "hanh"],
    choices: [
      { label: "Vừa ăn vừa trả lời tin nhắn", isCorrect: false, nextId: "bad_end_1" },
      { label: "Úp điện thoại xuống, trò chuyện", isCorrect: true, nextId: "chapter2" }
    ],
    knowledge: [
      {
        text: "PHÂN TÍCH TRIẾT HỌC (ROUND 1)\nSai lầm ở đây là 'Tha hóa' (Alienation). Chúng ta trở thành nô lệ của công cụ. Sự kết nối internet tăng nhưng tình cảm lại đứt gãy.",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  bad_end_1: {
    id: "bad_end_1",
    area: "KẾT CỤC",
    period: "Sự Cô Đơn Số",
    bgm: "The Climb.mp3",
    dialogue: "5 năm sau, mỗi thành viên đều có một màn hình riêng. Không ai nói với ai câu nào. Hệ thống gia đình sụp đổ.",
    charactersInView: ["thanh"],
    choices: [{ label: "Làm lại từ đầu", isCorrect: false, nextId: "start" }]
  }
};
*/