export interface ProfileStat {
  icon: "Calendar" | "FolderGit2" | "CheckCircle2" | "Github" | "Award";
  value: string;
  label: string;
  subtext: string;
}

export const profile: {
  about: readonly string[];
  stats: readonly ProfileStat[];
} = {
  about: [
    "Mình là sinh viên năm 3 ngành Công nghệ Thông tin tại Học viện Công nghệ Bưu chính Viễn thông (PTIT, khóa 2024 - 2029), hiện đang tìm kiếm cơ hội Thực tập sinh hoặc Part-time Web Developer.",
    "Thế mạnh của mình là nghiên cứu chuyên sâu mảng Frontend (React, Tailwind CSS) và phối hợp làm việc nhóm bài bản qua quy trình Git Pull Request / Code Review. Bên cạnh đó, mình có nền tảng phát triển Backend với Java Spring Boot, Node.js / Express, MySQL cùng kỹ năng bổ trợ về dựng video và thiết kế ấn phẩm truyền thông bằng Adobe Illustrator.",
    "Ngoài giờ lập trình, mình yêu thích các môn thể thao như cầu lông và bơi lội để duy trì năng lượng. Trong công việc cũng như các dự án nhóm, mình luôn giữ tinh thần nhiệt tình, chủ động học hỏi và trách nhiệm cao với từng đầu việc.",
  ],
  stats: [
    {
      icon: "Calendar",
      value: "Năm 3",
      label: "Sinh viên CNTT (PTIT)",
      subtext: "Theo học chính quy khóa 2024 - 2029",
    },
    {
      icon: "FolderGit2",
      value: "2",
      label: "Dự án công khai",
      subtext: "PokeNexus (Full-stack) và Portfolio Web Application",
    },
    {
      icon: "Award",
      value: "MOS",
      label: "Học bổng & Chứng chỉ",
      subtext: "Học bổng KKHT năm nhất và MOS Excel, PowerPoint",
    },
    {
      icon: "Github",
      value: "Git",
      label: "Làm việc nhóm chuẩn",
      subtext: "Quy trình Pull Request, Code Review và Docker cơ bản",
    },
  ],
};
