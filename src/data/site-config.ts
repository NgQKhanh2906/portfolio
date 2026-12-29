export const siteConfig = {
  name: "Nguyễn Quốc Khánh",
  shortName: "NgKhnh",
  role: "Web Developer",
  tagline:
    "Sinh viên năm 3 ngành Công nghệ Thông tin tại PTIT, định hướng Web & Full-stack Developer với thế mạnh nghiên cứu Frontend (React, Tailwind CSS) và xây dựng Backend (Java Spring Boot, MySQL).",
  url: "https://nqkhanh.dev",
  email: "nguyenqkhanhlc2006@gmail.com",
  location: "Hà Nội, Việt Nam",
  openToWork: true,
  openToWorkLabel: "Đang tìm cơ hội Intern / Part-time Web Developer",
  avatarPath: "/images/avatar.jpg",
  workModes: ["Onsite", "Hybrid", "Remote"] as const,
  resumePath: "/resume.pdf",
  resumeFileName: "CV-Nguyen-Quoc-Khanh-Intern.pdf",
  social: {
    github: "https://github.com/NgQKhanh2906",
    linkedin:
      "https://www.linkedin.com/in/nguy%E1%BB%85n-qu%E1%BB%91c-kh%C3%A1nh-6a77bb414/",
    facebook: "https://www.facebook.com/nguyen.khanh.76624",
  },
  githubUsername: "NgQKhanh2906",
  repoUrl: "https://github.com/NgQKhanh2906/portfolio",
  timezone: "Asia/Ho_Chi_Minh",
  locale: "vi-VN",
  navItems: [
    { label: "Trang chủ", href: "/" },
    { label: "Dự án", href: "/projects" },
    { label: "Liên hệ", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
