import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'id' | 'en' | 'ko';

interface Translations {
  // Navigation
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  // Hero
  hero: {
    greeting: string;
    name: string;
    role: string;
    headline: string;
    cta: string;
    status: string;
  };
  // About
  about: {
    title: string;
    intro: string;
    description: string;
    funFacts: {
      title: string;
      items: string[];
    };
  };
  // Skills
  skills: {
    title: string;
    webDev: string;
    uiux: string;
    tools: string;
  };
  // Experience
  experience: {
    title: string;
    items: {
      period: string;
      title: string;
      description: string;
    }[];
  };
  // Projects
  projects: {
    title: string;
    viewProject: string;
    role: string;
    tech: string;
    items: {
      title: string;
      subtitle: string;
      description: string;
      role: string;
    }[];
  };
  // Contact
  contact: {
    title: string;
    subtitle: string;
    email: string;
    connect: string;
    downloadCV: string;
  };
  // CV Game
  cvGame: {
    title: string;
    instruction: string;
    hint: string;
    wrongPin: string;
    success: string;
    download: string;
    close: string;
  };
  // Footer
  footer: {
    madeWith: string;
    copyright: string;
  };
}

const translations: Record<Language, Translations> = {
  id: {
    nav: {
      about: 'Tentang',
      skills: 'Keahlian',
      experience: 'Pengalaman',
      projects: 'Proyek',
      contact: 'Kontak',
    },
    hero: {
      greeting: 'Halo! Aku',
      name: 'Yolan',
      role: 'Web Developer & UI/UX Designer',
      headline: 'Mengubah ide 8-bit menjadi realitas digital modern',
      cta: 'Lihat Proyek',
      status: 'Mahasiswa IT Semester 3',
    },
    about: {
      title: 'Tentang Saya',
      intro: 'Salam kenal! 👋',
      description: 'Aku Siti Yolanda Hareniza, tapi panggil saja Yolan! Seorang mahasiswa IT semester 3 yang passionate dalam dunia pengembangan web dan desain UI/UX. Aku percaya bahwa teknologi dan kreativitas bisa bersatu untuk menciptakan pengalaman digital yang memukau.',
      funFacts: {
        title: 'Fun Facts',
        items: [
          '🎮 Pecinta game retro & pixel art',
          '☕ Powered by kopi dan musik Jepang-Korea',
          '📚 Selalu belajar hal baru setiap hari',
          '🌸 Suka dengan desain yang cheerful',
        ],
      },
    },
    skills: {
      title: 'Keahlian',
      webDev: 'Web Development',
      uiux: 'UI/UX Design',
      tools: 'Tools',
    },
    experience: {
      title: 'Pengalaman',
      items: [
        {
          period: '2024 - Sekarang',
          title: 'Mahasiswa IT',
          description: 'Mendalami ilmu komputer dan pengembangan perangkat lunak di kampus',
        },
        {
          period: '2024 - Sekarang',
          title: 'Self-Learning Developer',
          description: 'Belajar mandiri web development melalui berbagai platform online',
        },
      ],
    },
    projects: {
      title: 'Proyek Akademik',
      viewProject: 'Lihat Detail',
      role: 'Peran',
      tech: 'Teknologi',
      items: [
        {
          title: 'Yollanday Store',
          subtitle: 'Platform E-Commerce',
          description: 'Membangun toko online yang ceria untuk produk merchandise kreatif seperti gantungan kunci, tote bag, pin, dan postcard. Fokus pada pengalaman belanja visual yang memanjakan mata bagi pecinta anime dan game.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Together Landing Page',
          subtitle: 'Agensi Jasa',
          description: 'Desain landing page minimalis dan elegan untuk "Together", sebuah agensi jasa desain yang berfokus pada konversi klien.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'My-BioLink',
          subtitle: 'Bio Tree Pribadi',
          description: 'Alternatif Linktree kustom yang merepresentasikan identitas visual pribadi dan menggabungkan semua tautan penting dalam satu halaman responsif.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Sistem Absensi Geolokasi',
          subtitle: 'Aplikasi Karyawan',
          description: 'Sistem absensi berbasis web yang memanfaatkan Geolocation API untuk memastikan keberadaan karyawan secara real-time saat absen masuk dan keluar.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Monitoring Perkembangan Anak',
          subtitle: 'EduTech',
          description: 'Aplikasi monitoring perkembangan belajar anak TK untuk membantu guru dan orang tua memantau progres kognitif dan kreativitas melalui dashboard interaktif.',
          role: 'Web Developer & UI/UX Designer',
        },
      ],
    },
    contact: {
      title: 'Kontak',
      subtitle: 'Mari berkolaborasi! Jangan ragu untuk menghubungi aku 🎮',
      email: 'Email',
      connect: 'Terhubung',
      downloadCV: 'Download CV',
    },
    cvGame: {
      title: '🎮 Mini Game: Unlock CV',
      instruction: 'Masukkan PIN 4 digit untuk membuka CV!',
      hint: 'Petunjuk: 4 angka kosong',
      wrongPin: 'PIN salah! Coba lagi~',
      success: '✨ PIN benar! CV terbuka!',
      download: 'Download CV',
      close: 'Tutup',
    },
    footer: {
      madeWith: 'Dibuat dengan',
      copyright: '© 2024 Yolan. All rights reserved.',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hello! I\'m',
      name: 'Yolan',
      role: 'Web Developer & UI/UX Designer',
      headline: 'Turning 8-bit ideas into modern digital realities',
      cta: 'View Projects',
      status: 'IT Student - 3rd Semester',
    },
    about: {
      title: 'About Me',
      intro: 'Nice to meet you! 👋',
      description: 'I\'m Siti Yolanda Hareniza, but you can call me Yolan! A 3rd semester IT student who is passionate about web development and UI/UX design. I believe that technology and creativity can unite to create stunning digital experiences.',
      funFacts: {
        title: 'Fun Facts',
        items: [
          '🎮 Retro game & pixel art lover',
          '☕ Powered by coffee and Japan-Korean music',
          '📚 Always learning something new every day',
          '🌸 Love cheerful designs',
        ],
      },
    },
    skills: {
      title: 'Skills',
      webDev: 'Web Development',
      uiux: 'UI/UX Design',
      tools: 'Tools',
    },
    experience: {
      title: 'Experience',
      items: [
        {
          period: '2024 - Present',
          title: 'IT Student',
          description: 'Studying computer science and software development at university',
        },
        {
          period: '2024 - Present',
          title: 'Self-Learning Developer',
          description: 'Self-taught web development through various online platforms',
        },
      ],
    },
    projects: {
      title: 'Academic Projects',
      viewProject: 'View Details',
      role: 'Role',
      tech: 'Technology',
      items: [
        {
          title: 'Yollanday Store',
          subtitle: 'E-Commerce Platform',
          description: 'Building a cheerful online store for creative merchandise products like keychains, tote bags, pins, and postcards. Focused on visual shopping experience for anime and game lovers.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Together Landing Page',
          subtitle: 'Service Agency',
          description: 'Minimalist and elegant landing page design for "Together", a design service agency focused on client conversion.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'My-BioLink',
          subtitle: 'Personal Bio Tree',
          description: 'Custom Linktree alternative that represents personal visual identity and combines all important links in one responsive page.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Geolocation Attendance System',
          subtitle: 'Employee App',
          description: 'Web-based attendance system using Geolocation API to ensure employee presence in real-time during check-in and check-out.',
          role: 'Web Developer & UI/UX Designer',
        },
        {
          title: 'Child Development Monitoring',
          subtitle: 'EduTech',
          description: 'Kindergarten learning progress monitoring app to help teachers and parents track cognitive and creativity progress through interactive dashboard.',
          role: 'Web Developer & UI/UX Designer',
        },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'Let\'s collaborate! Don\'t hesitate to reach out 🎮',
      email: 'Email',
      connect: 'Connect',
      downloadCV: 'Download CV',
    },
    cvGame: {
      title: '🎮 Mini Game: Unlock CV',
      instruction: 'Enter 4-digit PIN to unlock CV!',
      hint: 'Hint: 4 empty numbers',
      wrongPin: 'Wrong PIN! Try again~',
      success: '✨ Correct PIN! CV unlocked!',
      download: 'Download CV',
      close: 'Close',
    },
    footer: {
      madeWith: 'Made with',
      copyright: '© 2024 Yolan. All rights reserved.',
    },
  },
  ko: {
    nav: {
      about: '소개',
      skills: '기술',
      experience: '경험',
      projects: '프로젝트',
      contact: '연락처',
    },
    hero: {
      greeting: '안녕하세요! 저는',
      name: 'Yolan',
      role: '웹 개발자 & UI/UX 디자이너',
      headline: '8비트 아이디어를 현대적인 디지털 현실로 바꾸다',
      cta: '프로젝트 보기',
      status: 'IT 3학기 학생',
    },
    about: {
      title: '저에 대해',
      intro: '만나서 반가워요! 👋',
      description: '저는 Siti Yolanda Hareniza입니다. Yolan이라고 불러주세요! 웹 개발과 UI/UX 디자인에 열정을 가진 IT 3학기 학생입니다. 저는 기술과 창의성이 결합하여 놀라운 디지털 경험을 만들 수 있다고 믿습니다.',
      funFacts: {
        title: '재미있는 사실',
        items: [
          '🎮 레트로 게임 & 픽셀 아트 애호가',
          '☕ 커피와 일본-한국 음악으로 에너지를 충전하세요',
          '📚 매일 새로운 것을 배우는 중',
          '🌸 밝은 디자인을 좋아해요',
        ],
      },
    },
    skills: {
      title: '기술',
      webDev: '웹 개발',
      uiux: 'UI/UX 디자인',
      tools: '도구',
    },
    experience: {
      title: '경험',
      items: [
        {
          period: '2024 - 현재',
          title: 'IT 학생',
          description: '대학에서 컴퓨터 과학과 소프트웨어 개발 공부 중',
        },
        {
          period: '2024 - 현재',
          title: '독학 개발자',
          description: '다양한 온라인 플랫폼을 통해 웹 개발 독학',
        },
      ],
    },
    projects: {
      title: '학술 프로젝트',
      viewProject: '상세 보기',
      role: '역할',
      tech: '기술',
      items: [
        {
          title: 'Yollanday Store',
          subtitle: '이커머스 플랫폼',
          description: '키체인, 토트백, 핀, 엽서 같은 창작 상품을 위한 밝은 온라인 스토어 구축. 애니메이션과 게임 팬을 위한 시각적 쇼핑 경험에 중점.',
          role: '웹 개발자 & UI/UX 디자이너',
        },
        {
          title: 'Together Landing Page',
          subtitle: '서비스 에이전시',
          description: '클라이언트 전환에 중점을 둔 디자인 서비스 에이전시 "Together"를 위한 미니멀하고 우아한 랜딩 페이지 디자인.',
          role: '웹 개발자 & UI/UX 디자이너',
        },
        {
          title: 'My-BioLink',
          subtitle: '개인 바이오 트리',
          description: '개인 시각적 정체성을 나타내고 모든 중요한 링크를 하나의 반응형 페이지에 결합하는 커스텀 링크트리 대안.',
          role: '웹 개발자 & UI/UX 디자이너',
        },
        {
          title: '위치 기반 출석 시스템',
          subtitle: '직원 앱',
          description: '출퇴근 시 직원의 실시간 위치를 확인하기 위해 Geolocation API를 활용한 웹 기반 출석 시스템.',
          role: '웹 개발자 & UI/UX 디자이너',
        },
        {
          title: '아동 발달 모니터링',
          subtitle: '에듀테크',
          description: '교사와 부모가 대화형 대시보드를 통해 인지 및 창의성 진행 상황을 추적할 수 있도록 도와주는 유치원 학습 진행 모니터링 앱.',
          role: '웹 개발자 & UI/UX 디자이너',
        },
      ],
    },
    contact: {
      title: '연락처',
      subtitle: '함께 협업해요! 연락 주세요 🎮',
      email: '이메일',
      connect: '연결',
      downloadCV: 'CV 다운로드',
    },
    cvGame: {
      title: '🎮 미니 게임: CV 잠금 해제',
      instruction: 'CV를 열려면 4자리 PIN을 입력하세요!',
      hint: '힌트: 4개의 빈 숫자',
      wrongPin: 'PIN이 틀렸어요! 다시 시도하세요~',
      success: '✨ 정답! CV가 열렸어요!',
      download: 'CV 다운로드',
      close: '닫기',
    },
    footer: {
      madeWith: '만든이',
      copyright: '© 2024 Yolan. All rights reserved.',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
