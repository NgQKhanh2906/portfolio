export type SkillLevel = "Đã làm dự án" | "Cơ bản" | "Bổ trợ";

export type SkillItem = {
  name: string;
  icon?: string;
  proof?: string;
  level?: SkillLevel;
  techSlug?: string;
};

export type SkillGroup = {
  groupName: string;
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    groupName: "Frontend & Sáng tạo nội dung",
    skills: [
      {
        name: "React",
        level: "Đã làm dự án",
        techSlug: "react",
        proof: "/projects/pokenexus",
      },
      {
        name: "Tailwind CSS",
        level: "Đã làm dự án",
        techSlug: "tailwindcss",
        proof: "/projects/portfolio",
      },
      {
        name: "HTML5 / CSS3",
        level: "Đã làm dự án",
        techSlug: "html5",
        proof: "/projects/pokenexus",
      },
      {
        name: "Adobe Illustrator (Ấn phẩm truyền thông)",
        level: "Bổ trợ",
      },
      {
        name: "Edit Video (Dựng video truyền thông)",
        level: "Bổ trợ",
      },
    ],
  },
  {
    groupName: "Backend & API",
    skills: [
      {
        name: "Spring Boot",
        level: "Đã làm dự án",
        techSlug: "springboot",
        proof: "/projects/pokenexus",
      },
      {
        name: "Node.js / Express",
        level: "Đã làm dự án",
        techSlug: "nodejs",
      },
      {
        name: "Spring Security / JWT",
        level: "Cơ bản",
      },
      {
        name: "Spring Data JPA / Hibernate",
        level: "Cơ bản",
      },
      {
        name: "RESTful API Design",
        level: "Cơ bản",
        proof: "/projects/pokenexus",
      },
    ],
  },
  {
    groupName: "Ngôn ngữ lập trình",
    skills: [
      {
        name: "Java",
        level: "Đã làm dự án",
        techSlug: "java",
        proof: "/projects/pokenexus",
      },
      {
        name: "SQL",
        level: "Đã làm dự án",
        proof: "/projects/pokenexus",
      },
      {
        name: "C#",
        level: "Đã làm dự án",
      },
      {
        name: "JavaScript",
        level: "Cơ bản",
        techSlug: "javascript",
        proof: "/projects/portfolio",
      },
      {
        name: "Python",
        level: "Cơ bản",
      },
      {
        name: "C / C++",
        level: "Cơ bản",
      },
    ],
  },
  {
    groupName: "Cơ sở dữ liệu",
    skills: [
      {
        name: "MySQL",
        level: "Đã làm dự án",
        techSlug: "mysql",
        proof: "/projects/pokenexus",
      },
      {
        name: "SQL Server",
        level: "Cơ bản",
      },
    ],
  },
  {
    groupName: "DevOps & Công cụ",
    skills: [
      {
        name: "Git & GitHub",
        level: "Đã làm dự án",
        techSlug: "git",
        proof: "/projects/pokenexus",
      },
      {
        name: "Docker / Docker Compose",
        level: "Đã làm dự án",
        techSlug: "docker",
        proof: "/projects/pokenexus",
      },
      {
        name: "Postman",
        level: "Cơ bản",
        techSlug: "postman",
      },
      {
        name: "Linux / CLI",
        level: "Cơ bản",
      },
    ],
  },
  {
    groupName: "Ngoại ngữ & Kỹ năng mềm",
    skills: [
      {
        name: "Làm việc nhóm qua Git (Pull Request, Code Review)",
        level: "Đã làm dự án",
        proof: "/projects/portfolio",
      },
      {
        name: "Đọc hiểu tài liệu kỹ thuật tiếng Anh",
        level: "Bổ trợ",
      },
      {
        name: "Tin học văn phòng MOS (Excel, PowerPoint)",
        level: "Bổ trợ",
      },
    ],
  },
];
