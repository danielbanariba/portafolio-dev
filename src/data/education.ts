export interface Education {
  title: string;
  institution: string;
  date: string;
  logoUrl: string;
  certificateUrl: string;
  iconUrl?: string;
  url?: string;
}

export const educations: Education[] = [
  {
    title: "Licenciatura en Artes Visuales",
    institution: "Universidad Nacional Autónoma de Honduras",
    date: "2027 - Actualidad",
    logoUrl: "icon/education/unah.svg",
    // Carrera en curso: todavía no hay certificado que enlazar.
    certificateUrl: "",
    iconUrl: "icon/education/certificate-off.svg",
    url: "https://www.unah.edu.hn/",
  },
  {
    title: "Ingeniería en Sistemas Computacionales — Cum Laude",
    institution: "Universidad Nacional Autónoma de Honduras",
    date: "2019 - 2026",
    logoUrl: "icon/education/unah.svg",
    certificateUrl: "/certificates/titulo-ingenieria-sistemas.pdf",
    iconUrl: "icon/education/certificate.svg",
    url: "https://www.unah.edu.hn/",
  },
  {
    title: "Oracle Next Education F2 T5 Back-end",
    institution: "Alura Latam",
    date: "2023 - 2023",
    logoUrl: "icon/education/alura.svg",
    certificateUrl:
      "https://app.aluracursos.com/program/certificate/0145c274-7455-4314-8489-428d66171743",
    iconUrl: "icon/education/file-certificate.svg",
    url: "https://www.aluracursos.com/",
  },
  {
    title: "Database Foundations",
    institution: "Oracle Academy",
    date: "2023 - 2023",
    logoUrl: "icon/education/oracle_academy.png",
    certificateUrl:
      "https://drive.google.com/file/d/1HfNX6xVt7whiO7zvQli6ixwIwKQXdWTq/view?usp=drive_link",
    iconUrl: "icon/education/certificate-2.svg",
    url: "https://academy.oracle.com/en/oa-web-overview.html",
  },
];
