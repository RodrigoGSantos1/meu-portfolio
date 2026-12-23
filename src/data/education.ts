import type { EducationItem } from "@/types/content";

/**
 * Formal education, courses and certifications. Source: LinkedIn.
 * For certifications and courses with a single date, only `end` is set (the issue year).
 * An empty array hides the whole section and its navigation link.
 */
export const education: EducationItem[] = [
  {
    id: "fam-ads",
    placeholder: false,
    kind: "degree",
    institution: "Centro Universitário FAM",
    title: {
      pt: "Graduação em Análise e Desenvolvimento de Sistemas",
      en: "Degree in Systems Analysis and Development",
    },
    start: "2020",
    end: "2022",
  },
  {
    id: "etec-informatica",
    placeholder: false,
    kind: "degree",
    institution: "ETEC - Escola Técnica Estadual de São Paulo",
    title: {
      pt: "Ensino técnico em Informática integrado ao ensino médio",
      en: "Technical course in Informatics integrated with high school",
    },
    start: "2017",
    end: "2019",
  },
  {
    id: "frontin-2023",
    placeholder: false,
    kind: "certification",
    institution: "FRONTIN",
    title: {
      pt: "FRONTIN Sampa 2023 & Code In The Dark",
      en: "FRONTIN Sampa 2023 & Code In The Dark",
    },
    end: "2023",
  },
  {
    id: "udemy-react-redux",
    placeholder: false,
    kind: "course",
    institution: "Udemy",
    title: {
      pt: "Curso React + Redux",
      en: "React + Redux course",
    },
  },
  {
    id: "madcode-android",
    placeholder: false,
    kind: "course",
    institution: "MadCode Escola de Programação",
    title: {
      pt: "Desenvolvimento de Aplicativos Android (Kotlin)",
      en: "Android App Development (Kotlin)",
    },
    end: "2019",
  },
  {
    id: "cellep-english",
    placeholder: false,
    kind: "course",
    institution: "Cel.Lep Idiomas",
    title: {
      pt: "Encoding Essential Skills in English",
      en: "Encoding Essential Skills in English",
    },
    end: "2019",
  },
];
