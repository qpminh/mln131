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
  // --- NODE 1: KHỞI ĐẦU (0px) ---
  start: {
    id: "start",
    area: "Chái Bếp Củi",
    period: "Lời Nói Đầu: Gia Đình Văn Hóa",
    bgm: "The Climb.mp3",
    ambientColor: "linear-gradient(to bottom, #2d1606, #050505)",
    dialogue:
      "Chào mừng đến với hành trình soi chiếu Gia đình Việt. Hãy cùng tìm về chiếc nôi của phong trào 'Gia đình văn hóa' - một phạm trù lịch sử biến đổi theo sự vận động của kinh tế xã hội.",
    charactersInView: ["thanh"],
    weather: "dust",
    positionX: 0,
    knowledge: [
      {
        text: "LỊCH SỬ: Năm 1962, thôn Ngọc Tỉnh (Hải Phòng) được công nhận là chiếc nôi phong trào. Xuất phát từ 6 gia đình tự giao ước thi đua về kinh tế, giáo dục, y tế và pháp luật.",
        image:
          "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?q=80&w=1000",
      },
      {
        text: "BẢN CHẤT: Gia đình văn hóa là sự phản ánh ý chí xây dựng gia đình tiêu biểu trong thời kỳ miền Bắc tiến lên xã hội chủ nghĩa, không đơn thuần chỉ là một danh hiệu thi đua.",
        image:
          "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Bắt đầu hành trình",
        targetX: 1200, // Khớp với porch.positionX
        isCorrect: true,
        nextId: "porch",
      },
    ],
  },

  // --- NODE 2: CHƯƠNG 1 (1200px) ---
  porch: {
    id: "porch",
    area: "Hiên Nhà Ngói",
    period: "Chương 1: Góc Nhìn Lý Luận",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #4a1d0d, #1a202c)",
    dialogue:
      "Thành đang đứng giữa ngã ba đường. Liệu anh có nhận ra 'Tồn tại xã hội' (Kinh tế, công nghệ) đang quyết định 'Ý thức xã hội' (Lối sống, tư tưởng) của gia đình mình?",
    charactersInView: ["thanh", "hanh"],
    weather: "mist",
    positionX: 1200,
    knowledge: [
      {
        text: "NGUYÊN LÝ MARX: Đời sống vật chất quyết định đời sống tinh thần. Kinh tế thị trường và đô thị hóa buộc gia đình phải đổi mới nếp sống, không thể chỉ hô hào đạo đức suông.",
        image:
          "https://www.nso.gov.vn/wp-content/uploads/2019/12/infographic-dan-so-2019.jpg",
      },
      {
        text: "HÌNH THÁI: Gia đình thuộc Kiến trúc thượng tầng. Khi Cơ sở hạ tầng (kinh tế) công nghiệp hóa, 'Đại gia đình' chuyển dịch sang 'Gia đình hạt nhân' để linh hoạt và thích ứng.",
        image:
          "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Sẻ chia việc nhà",
        targetX: 2500,
        isCorrect: true,
        nextId: "neighbors",
      },
      {
        label: "Giữ nếp cũ",
        targetX: 0,
        isCorrect: false,
        nextId: "start",
      },
    ],
  },

  // --- NODE 3: CHƯƠNG 2 (2500px) ---
  neighbors: {
    id: "neighbors",
    area: "Gốc Đa Cổ Thụ",
    period: "Chương 2: Bức Tranh Thực Tại",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #1a2e21, #0a0a0a)",
    dialogue:
      "Xã hội hiện đại mang đến tiện nghi nhưng cũng tạo ra những mâu thuẫn biện chứng gay gắt. Chúng ta đang tiến bộ hay đang tha hóa?",
    charactersInView: ["thanh", "neighbor1"],
    weather: "clear",
    positionX: 2500,
    knowledge: [
      {
        text: "MÂU THUẪN MỤC TIÊU: Chúng ta vất vả kiếm tiền để 'xây tổ ấm', nhưng lại quá bận rộn đến mức để 'ngọn lửa' trong đó nguội lạnh vì thiếu sự hiện diện của chính mình.",
        image:
          "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000",
      },
      {
        text: "THA HÓA: Hiện tượng 'Bảo mẫu công nghệ' làm lỏng lẻo liên kết huyết thống. 'Ly hôn xanh' nảy sinh do không đủ kiên nhẫn tích lũy Lượng (tình cảm) để duy trì Chất (hạnh phúc).",
        image:
          "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000",
      },
      {
        text: "XUNG ĐỘT THẾ HỆ: Mâu thuẫn giữa Cái cũ (bảo thủ) và Cái mới (cấp tiến). Cha mẹ muốn con 'tự chủ' nhưng lại vô thức áp đặt con theo lối mòn 'ổn định' của quá khứ.",
        image:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Tìm kiếm giải pháp (Đến Chương 3)",
        targetX: 4000, // Khớp với awakening.positionX
        isCorrect: true,
        nextId: "awakening",
      },
    ],
  },

  // --- NODE 4: CHƯƠNG 3 (4000px) ---
  awakening: {
    id: "awakening",
    area: "Giếng Tâm Thức",
    period: "Chương 3: Giải Pháp & Kiến Nghị",
    bgm: "thanh-tinh.mp3",
    ambientColor: "rgba(185, 28, 28, 0.4)",
    dialogue:
      "Vận dụng quy luật Phủ định của Phủ định: Không bài trừ công nghệ để quay về thời xưa, mà phát triển mới cao hơn để công nghệ phục vụ hạnh phúc thực chất.",
    positionX: 4000,
    charactersInView: ["thanh"],
    knowledge: [
      {
        text: "VI MÔ: Kiến tạo 'Nghi thức gia đình' hiện đại (Family Rituals). Ví dụ: Quy tắc hạn chế điện thoại trong bữa ăn hoặc dùng Group chat để sẻ chia tình cảm mỗi ngày.",
        image:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000",
      },
      {
        text: "VĨ MÔ: Đề xuất chính sách 'Quyền ngắt kết nối' sau giờ làm và quy hoạch không gian cộng đồng hấp dẫn để kéo các thành viên gia đình ra khỏi màn hình ảo.",
        image:
          "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Vào xem Tiểu phẩm & Thử thách",
        targetX: 5500, // Khớp với play_intro.positionX
        isCorrect: true,
        nextId: "play_intro",
      },
    ],
  },

  // --- NODE 5: TIỂU PHẨM (5500px) ---
  play_intro: {
    id: "play_intro",
    area: "Sân Khấu Kịch",
    period: "Phụ Lục: Tấm Biển Đỏ",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #780000, #1a202c)",
    dialogue:
      "Bối cảnh: Gia đình Thành mải mê chạy theo danh hiệu ảo 'Gia đình văn hóa' nhưng bên trong đầy rẫy sự rạn nứt. Cao trào bùng nổ khi đứa con đòi một bữa cơm không smartphone.",
    charactersInView: ["thanh", "hanh", "worker"],
    positionX: 5500,
    knowledge: [
      {
        text: "NHÂN VẬT: Thành (Sĩ diện, gia trưởng), Hạnh (Nghiện online), Nam (Gen Z cô đơn). Xung đột nảy sinh giữa cái 'Tôi' cá nhân ích kỷ và cái 'Ta' gia đình gắn kết.",
        image:
          "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Bắt đầu Thử thách 1",
        targetX: 7000, // Khớp với round1.positionX
        isCorrect: true,
        nextId: "round1",
      },
    ],
  },

  // --- NODE 6: ROUND 1 (7000px) ---
  round1: {
    id: "round1",
    area: "Bàn Ăn Gia Đình",
    period: "Thử Thách 1: Hiện Diện",
    bgm: "The Climb.mp3",
    ambientColor: "linear-gradient(to bottom, #1b4332, #050505)",
    dialogue:
      "Tin nhắn Zalo công việc rung lên liên hồi ngay trong bữa cơm. Thành sẽ chọn 'kết nối số' hay trọn vẹn hiện diện cùng vợ con?",
    charactersInView: ["thanh", "hanh"],
    positionX: 7000,
    knowledge: [
      {
        text: "TRIẾT LÝ: Sự Tha hóa xảy ra khi con người ưu tiên công cụ (internet) hơn bản thể (con người). Kết nối vạn vật nhưng lại ngắt kết nối với người thân.",
        image:
          "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Ưu tiên gia đình (Cái mới tích cực)",
        targetX: 8500, // Khớp với round2.positionX
        isCorrect: true,
        nextId: "round2",
      },
      {
        label: "Trả lời tin nhắn (Sự tha hóa)",
        targetX: 7000,
        isCorrect: false,
        nextId: "bad_end_1",
      },
    ],
  },

  // --- NODE 7: ROUND 2 (8500px) ---
  round2: {
    id: "round2",
    area: "Góc Học Tập",
    period: "Thử Thách 2: Trung Thực",
    bgm: "lang-que.mp3",
    ambientColor: "linear-gradient(to bottom, #005f73, #0a1214)",
    dialogue:
      "Nam bị điểm thấp môn Toán. Để bảo vệ danh hiệu 'Gia đình văn hóa' trước xóm giềng, Thành định ép con đi xin điểm khống.",
    charactersInView: ["thanh", "neighbor"],
    positionX: 8500,
    knowledge: [
      {
        text: "TRIẾT LÝ: Lỗi 'Bệnh hình thức' - coi trọng Hiện tượng (điểm số ảo) hơn Bản chất (năng lực thật). Lượng chưa đủ thì Chất không bao giờ đổi vững bền.",
        image:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Động viên con cố gắng (Thực chất)",
        targetX: 10000, // Khớp với round3.positionX
        isCorrect: true,
        nextId: "round3",
      },
      {
        label: "Ép con xin điểm (Hình thức)",
        targetX: 8500,
        isCorrect: false,
        nextId: "bad_end_2",
      },
    ],
  },

  // --- NODE 8: ROUND 3 (10000px) ---
  round3: {
    id: "round3",
    area: "Nhà Bếp Bừa Bộn",
    period: "Thử Thách 3: Sẻ Chia",
    bgm: "thanh-tinh.mp3",
    ambientColor: "linear-gradient(to bottom, #9b2226, #000000)",
    dialogue:
      "Vợ ốm nằm bẹp, nhà cửa bừa bộn. Thành đi nhậu về thấy vậy liền nổi giận vì cho rằng vợ lười biếng. Anh có chọn thay đổi tư duy?",
    charactersInView: ["thanh", "hanh"],
    positionX: 10000,
    knowledge: [
      {
        text: "TRIẾT LÝ: Tư duy gia trưởng là tàn dư của xã hội cũ. Sẻ chia việc nhà chính là biểu hiện của bình đẳng giới và giải phóng phụ nữ theo chủ nghĩa Marx.",
        image:
          "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000",
      },
    ],
    choices: [
      {
        label: "Cùng con dọn dẹp ",
        targetX: 11500, // Khớp với future.positionX
        isCorrect: true,
        nextId: "future",
      },
      {
        label: "Quát mắng vợ ",
        targetX: 10000,
        isCorrect: false,
        nextId: "bad_end_3",
      },
    ],
  },

  // --- NODE 9: KẾT THÚC (11500px) ---
  future: {
    id: "future",
    area: "Tổ Ấm Thực Sự",
    period: "Tương Lai: Hạnh Phúc",
    bgm: "thanh-tinh.mp3",
    ambientColor: "linear-gradient(to bottom, #f2e8cf, #386641)",
    dialogue:
      "Tắt nguồn điện thoại, Thành cùng vợ nấu bữa cơm thật sự. Gia đình văn hóa không nằm ở tấm biển đỏ, nó nằm ở hơi ấm của sự thấu hiểu và sẻ chia.",
    charactersInView: ["thanh", "hanh"],
    positionX: 11500,
    choices: [
      {
        label: "Hoàn thành hành trình",
        targetX: 0,
        isCorrect: true,
        nextId: "start",
      },
    ],
  },

  // --- CÁC KẾT THÚC XẤU ---
  bad_end_1: {
    id: "bad_end_1",
    area: "Hệ Lụy",
    period: "Cô Đơn Số",
    bgm: "The Climb.mp3",
    ambientColor: "#2b0000",
    dialogue:
      "Hệ lụy: Gia đình tan rã vì sự thờ ơ được công nghệ hóa. Mỗi người một thế giới, không còn tiếng nói chung.",
    charactersInView: ["thanh"],
    positionX: 7000,
    choices: [
      { label: "Làm lại", targetX: 0, isCorrect: false, nextId: "start" },
    ],
  },
  bad_end_2: {
    id: "bad_end_2",
    area: "Hệ Lụy",
    period: "Dối Trá",
    bgm: "The Climb.mp3",
    ambientColor: "#2b0000",
    dialogue:
      "Hệ lụy: Nam trượt dài trong các gian lận vì thói dối trá học được từ cha. Danh hiệu văn hóa giờ chỉ là sự mỉa mai.",
    charactersInView: ["thanh"],
    positionX: 8500,
    choices: [
      { label: "Làm lại", targetX: 0, isCorrect: false, nextId: "start" },
    ],
  },
  bad_end_3: {
    id: "bad_end_3",
    area: "Hệ Lụy",
    period: "Tan Vỡ",
    bgm: "The Climb.mp3",
    ambientColor: "#2b0000",
    dialogue:
      "Hệ lụy: Bà Hạnh ly hôn vì không chịu nổi sự gia trưởng. Thành sống cô độc tuổi già do không chịu thay đổi theo tiến trình văn minh.",
    charactersInView: ["thanh"],
    positionX: 10000,
    choices: [
      { label: "Làm lại", targetX: 0, isCorrect: false, nextId: "start" },
    ],
  },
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
