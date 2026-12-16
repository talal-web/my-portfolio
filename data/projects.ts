export type Project = {
  id: number;
  name: string;
  slug: string;
  category: "Full Stack" | "Frontend" | "AI" | "Tools";
  description: string;
  longDescription: string;
  tech: string[];
  thumbnail: string;
  images: string[];
  githubUrl: string;
  liveUrl?: string; // add a deployed URL to show a "Live Demo" button
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Security Management System",
    slug: "security-management-system",
    category: "Full Stack",
    description:
      "A full-stack security workforce management platform for employees, attendance, locations, payroll, and administrative operations.",
    longDescription:
      "The Security Management System is a full-stack business application built to streamline security company operations through a centralized management platform. It provides role-based dashboards, employee management, attendance tracking, sector and location management, payroll processing, salary history, advances, fines, deductions, and reporting. The system includes secure authentication, REST APIs, MongoDB data management, Cloudinary uploads, automated payroll calculations, and responsive administrative interfaces. Built with Next.js, TypeScript, Node.js, Express.js, MongoDB, and Tailwind CSS, the platform is designed for real-world operational workflows, scalability, and maintainability.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT",
      "Cloudinary",
      "TanStack Query",
      "Redux Toolkit",
    ],
    thumbnail: "/projects/security/security-main.jpg",
    images: [
      "/projects/security/security-1.jpg",
      "/projects/security/security-2.jpg",
      "/projects/security/security-3.jpg",
      "/projects/security/security-4.jpg",
      "/projects/security/security-5.jpg",
    ],
    githubUrl: "https://github.com/talal-web/security-system",
  },
  {
    id: 2,
    name: "College Management System",
    slug: "college-management-system",
    category: "Full Stack",
    description:
      "A full-stack system for managing students, assignments, events, and academic records.",
    longDescription:
      "The College Management System is a full-stack web application designed to streamline academic and administrative processes within educational institutions. It enables efficient management of students, faculty, assignments, events, and academic records through a centralized platform. The system includes secure authentication, role-based access control, and a responsive dashboard for administrators. Built using modern technologies like Next.js and TypeScript, the platform ensures scalability, performance, and a seamless user experience across devices.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
    ],
    thumbnail: "/projects/college/college-main.jpg",
    images: [
      "/projects/college/college-1.jpg",
      "/projects/college/college-2.jpg",
      "/projects/college/college-3.jpg",
      "/projects/college/college-4.jpg",
      "/projects/college/college-5.jpg",
      "/projects/college/college-6.jpg",
      "/projects/college/college-7.jpg",
      "/projects/college/college-8.jpg",
    ],
    githubUrl: "https://github.com/talal-web/college-api",
  },

  {
    id: 3,
    name: "E-Commerce Platform",
    slug: "ecommerce-platform",
    category: "Frontend",
    description:
      "A responsive Amazon-inspired e-commerce frontend with modern UI components.",
    longDescription:
      "The E-Commerce Platform is a responsive web application inspired by Amazon's user interface and layout. It features a dynamic homepage, product listings, shopping cart interface, and a fully responsive navigation system. The project focuses on clean UI design, structured layouts, and mobile-first responsiveness using Bootstrap. This project demonstrates strong front-end development fundamentals, layout structuring, and user interface design principles.",
    tech: ["HTML", "CSS", "Bootstrap"],
    thumbnail: "/projects/ecommerce/ecommerce-main.jpg",
    images: [
      "/projects/ecommerce/ecommerce-1.jpg",
      "/projects/ecommerce/ecommerce-2.jpg",
      "/projects/ecommerce/ecommerce-3.jpg",
    ],
    githubUrl: "https://github.com/talal-web/amazon-clone",
  },

  {
    id: 4,
    name: "Hotel Website",
    slug: "hotel-website",
    category: "Frontend",
    description:
      "A modern and responsive hotel website with booking interface and gallery.",
    longDescription:
      "The Hotel Website is a modern and fully responsive web application designed to showcase a luxury hotel brand. It includes an interactive homepage, room listings, amenities section, image gallery, and a booking interface. The design emphasizes user experience, clean layouts, and visual appeal. Built with Next.js, Tailwind CSS, and React, the project highlights responsive design principles, interactive UI components, and structured front-end architecture suitable for hospitality businesses.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    thumbnail: "/projects/hotel/hotel-main.jpg",
    images: [
      "/projects/hotel/hotel-1.jpg",
      "/projects/hotel/hotel-2.jpg",
      "/projects/hotel/hotel-3.jpg",
    ],
    githubUrl: "https://github.com/talal-web/hotel-website",
  },
];
