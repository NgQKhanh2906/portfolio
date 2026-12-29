export type TimelineEntry = {
  type: "work" | "education" | "award";
  period: string;
  title: string;
  organization: string;
  highlights: string[];
};

export const experienceTimeline: TimelineEntry[] = [
  {
    type: "award",
    period: "2024 - 2025",
    title: "Học bổng Khuyến khích Học tập",
    organization: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
    highlights: [
      "Đạt Học bổng Khuyến khích Học tập năm nhất đại học ngành Công nghệ Thông tin",
      "Rèn luyện nền tảng thuật toán, cấu trúc dữ liệu và lập trình hướng đối tượng (OOP)",
    ],
  },
  {
    type: "award",
    period: "2024",
    title: "Chứng chỉ Tin học Văn phòng Quốc tế MOS",
    organization: "Certiport",
    highlights: [
      "Chứng chỉ Microsoft Office Specialist (MOS) nội dung Excel và PowerPoint",
      "Thành thạo xử lý bảng tính, trực quan hóa số liệu và chuẩn bị tài liệu trình bày",
    ],
  },
  {
    type: "education",
    period: "2024 - 2029",
    title: "Sinh viên năm 3 ngành Công nghệ Thông tin",
    organization: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
    highlights: [
      "Theo học chương trình đào tạo chính quy ngành Công nghệ Thông tin (khóa 2024 - 2029)",
      "Định hướng Web & Full-stack Developer với thế mạnh Frontend (React, Tailwind CSS) và nền tảng Backend (Java Spring Boot, Node.js/Express, MySQL)",
    ],
  },
];
