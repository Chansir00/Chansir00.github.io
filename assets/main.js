/* ==========================================================================
   Junxin Chen — Academic Portfolio Interactivity
   - Bilingual ZH / EN switching
   - Light / Dark theme toggle
   - Project category filtering
   - Copy-email toast + Print CV
   - Optional live GitHub star hydration with graceful fallback
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.about": "简介",
      "nav.research": "科研与项目",
      "nav.competitions": "竞赛经历",
      "nav.education": "教育与技能",
      "nav.contact": "联系",
      "hero.kicker": "ACADEMIC HOMEPAGE · PORTFOLIO",
      "hero.affiliation": "中国地质大学（武汉） · 自动化专业本科生",
      "hero.p1":
        "我就读于<strong>中国地质大学（武汉）自动化专业</strong>，研究与工程兴趣聚焦于<strong>红外与多模态（RGB-T）目标检测</strong>、<strong>视觉-语言少样本微调</strong>，以及<strong>嵌入式视觉与机器人系统部署</strong>。",
      "hero.p2":
        "我的实践贯穿算法研究与底层落地：既在 PyTorch 上探索文本提示增强的 Grounding-DINO 红外少样本检测与基于非对称 Transformer 的 RGB-T 融合网络（ATMFNet），也在 MATLAB 中开展基于时频空间约束的微弱磁异常信号低秩恢复研究，并在龙芯 2K0300 Linux 与 ROS2 机器人平台完成工程部署。",
      "hero.interestsLabel": "研究方向",
      "hero.int1": "红外 / RGB-T 多模态目标检测",
      "hero.int2": "微弱磁异常信号低秩恢复",
      "hero.int3": "视觉-语言模型与少样本微调",
      "hero.int4": "嵌入式视觉与机器人系统",
      "hero.copyEmail": "复制邮箱",
      "hero.printCv": "打印 / 导出简历",
      "meta.locationLabel": "地点",
      "meta.locationVal": "中国 · 武汉",
      "meta.schoolLabel": "院校",
      "meta.schoolVal": "中国地质大学（武汉）",
      "meta.majorLabel": "专业",
      "meta.majorVal": "自动化 (B.Eng.)",
      "meta.emailLabel": "邮箱",
      "news.title": "近期动态",
      "news.n1":
        "完成基于文本描述增强的 <strong>Grounding-DINO</strong> 红外 FLIR 少样本（10-shot）目标检测微调与多提示词训练工程开源。",
      "news.n2":
        "更新 <strong>ATMFNet</strong>：面向 RGB-T 多模态目标检测的非对称 Transformer 融合网络（YOLOv11 增强架构）。",
      "news.n3":
        "完成 2025 全国大学生智能汽车竞赛（极速光电龙芯组）与 2025 中国机器人及人工智能大赛（CRAIC）参赛系统开发。",
      "news.n4":
        "开展本科毕业设计 <strong>MAD</strong>：基于时频空间约束的微弱磁异常信号低秩恢复方法研究与仿真/实测验证（SVD / SLR-SVD / FL-BSVD）。",
      "projects.title": "科研与精选项目",
      "projects.subtitle": "涵盖红外多模态目标检测、微弱信号低秩恢复与嵌入式机器人系统",
      "filter.all": "全部",
      "filter.cv": "视觉与 AI",
      "filter.signal": "信号处理",
      "filter.robotics": "机器人与嵌入式",
      "p1.badge": "计算机视觉 · 视觉-语言模型",
      "p1.title": "基于文本描述增强的 Grounding-DINO 红外 FLIR 少样本目标检测微调研究",
      "p1.desc":
        "针对热红外图像纹理缺失与标注稀缺问题，基于 Grounding-DINO 构建面向 FLIR 数据集的少样本（10-shot）微调与训练流水线，引入多提示词文本描述增强（Multi-Prompt Text Description Enhancement）提升跨模态语义对齐与红外目标检测泛化能力。",
      "p2.badge": "多模态融合 · RGB-T 目标检测",
      "p2.title": "ATMFNet：面向 RGB-T 目标检测的非对称 Transformer 多模态融合网络",
      "p2.desc":
        "基于 YOLOv11 架构改进的双模态目标检测网络（Asymmetric Transformer-based Multimodal Fusion Network），通过非对称跨模态特征交互机制融合可见光（RGB）与热红外（T）互补信息，在低照度与复杂环境下实现稳健感知。",
      "p3.badge": "嵌入式 Linux · 智能车竞赛",
      "p3.title": "2025 全国大学生智能汽车竞赛 · 极速光电龙芯组视觉控制系统",
      "p3.desc":
        "基于龙芯 2K0300 国产嵌入式开发板，从底层完成 Linux 内核裁剪编译、Wi-Fi/SSH 网络环境配置与龙芯架构（LoongArch）OpenCV 交叉编译，基于 CMake 与 C/C++ 实现高速赛道图像采集、特征提取与闭环运动控制。",
      "p4.badge": "本科毕业设计 · 磁异常信号处理",
      "p4.title": "MAD：基于时频空间约束的微弱磁异常信号低秩恢复方法",
      "p4.desc":
        "围绕复杂背景噪声下的微弱磁异常检测（MAD）问题，在 MATLAB 中实现并对比了 SVD、SLR-SVD 与 FL-BSVD 等低秩矩阵恢复方法，结合时频域与空间域联合约束完成仿真对照与实测磁场矩阵恢复验证。",
      "p4.status": "本科毕业设计 · 私有仓库",
      "p5.badge": "机器人与无人机 · 竞赛工程合集",
      "p5.title": "机器人感知决策与无人机嵌入式控制竞赛项目（RoboCup / CRAIC / Flight）",
      "p5.desc":
        "整合多项国家级机器人与无人机赛事开发经验：涵盖 2024 RoboCup 机器人任务规划（Python/C++）、2025 中国机器人及人工智能大赛（CRAIC）团队系统，以及 2024 无人机嵌入式飞行控制底层固件开发（C / Makefile）。",
      "comp.title": "学科竞赛与工程实践",
      "comp.c1Title": "全国大学生智能汽车竞赛 · 极速光电龙芯组",
      "comp.c1Desc":
        "负责龙芯 2K0300 嵌入式 Linux 系统构建、内核编译、OpenCV 交叉编译及视觉巡线控制软件开发。",
      "comp.c2Title": "中国机器人及人工智能大赛（CRAIC 2025）",
      "comp.c2Desc": "作为核心队员（Team SLF0D53N）参与机器人智能感知与任务系统联调与参赛部署。",
      "comp.c3Title": "RoboCup 机器人世界杯中国赛",
      "comp.c3Desc": "使用 Python / C++ 与 CMake 参与机器人视觉感知与任务逻辑模块开发。",
      "comp.c4Title": "无人机嵌入式飞行控制与智能车工程",
      "comp.c4Desc": "基于 C 语言与底层外设驱动完成飞行控制固件（flight_2024）及智能车嵌入式算法模块开发。",
      "edu.title": "教育背景",
      "edu.school": "中国地质大学（武汉）",
      "edu.period": "本科在读",
      "edu.degree": "工学学士 · 自动化专业（自动化学院）",
      "edu.courses":
        "核心方向涵盖自动控制原理、嵌入式系统开发、数字图像处理、计算机视觉与机器人操作系统（ROS2）。",
      "skills.title": "技术栈",
      "skills.s1Label": "视觉与深度学习",
      "skills.s1Val": "PyTorch · OpenCV · Grounding-DINO · YOLOv11 · RGB-T / 红外目标检测 · 多模态融合",
      "skills.s2Label": "机器人与嵌入式",
      "skills.s2Val": "C / C++ · ROS2 · Embedded Linux · LoongArch (2K0300) · 内核与交叉编译 · Makefile / CMake",
      "skills.s3Label": "信号处理与工具",
      "skills.s3Val": "MATLAB · Python · SVD / 低秩矩阵恢复 · Git · Docker · Linux Shell",
      "contact.title": "交流与联系",
      "contact.desc":
        "欢迎就红外/多模态目标检测研究、机器人与嵌入式开发、学术合作或推免/求职机会与我联系。",
      "footer.city": "中国 · 武汉",
      "footer.note": "学术极简排版 · 托管于 GitHub Pages",
      "toast.copied": "已复制邮箱地址：a642717304@gmail.com",
    },
    en: {
      "nav.about": "About",
      "nav.research": "Research & Projects",
      "nav.competitions": "Competitions",
      "nav.education": "Education & Skills",
      "nav.contact": "Contact",
      "hero.kicker": "ACADEMIC HOMEPAGE · PORTFOLIO",
      "hero.affiliation": "B.Eng. Student in Automation · China University of Geosciences (Wuhan)",
      "hero.p1":
        "I am an undergraduate student majoring in <strong>Automation</strong> at <strong>China University of Geosciences (Wuhan)</strong>. My research and engineering interests lie at the intersection of <strong>infrared &amp; RGB-T multimodal object detection</strong>, <strong>few-shot vision-language adaptation</strong>, and <strong>embedded robotic perception</strong>.",
      "hero.p2":
        "My work spans both algorithmic research and system-level deployment—from text-description-enhanced Grounding-DINO fine-tuning and asymmetric Transformer RGB-T fusion (ATMFNet) in PyTorch, to low-rank weak magnetic anomaly recovery (MAD) in MATLAB, custom Linux kernel &amp; LoongArch OpenCV deployment, and ROS2 robotics.",
      "hero.interestsLabel": "Research Interests",
      "hero.int1": "Infrared & RGB-T Object Detection",
      "hero.int2": "Low-Rank Magnetic Anomaly Recovery",
      "hero.int3": "Vision-Language & Few-Shot Learning",
      "hero.int4": "Embedded Vision & Robotics",
      "hero.copyEmail": "Copy Email",
      "hero.printCv": "Print / Export CV",
      "meta.locationLabel": "Location",
      "meta.locationVal": "Wuhan, China",
      "meta.schoolLabel": "Institution",
      "meta.schoolVal": "China University of Geosciences (Wuhan)",
      "meta.majorLabel": "Program",
      "meta.majorVal": "B.Eng. in Automation",
      "meta.emailLabel": "Email",
      "news.title": "Recent Highlights",
      "news.n1":
        "Released <strong>Grounding-DINO (FLIR)</strong>: text-description-enhanced 10-shot fine-tuning &amp; multi-prompt training pipeline for infrared object detection.",
      "news.n2":
        "Updated <strong>ATMFNet</strong>: an Asymmetric Transformer-based Multimodal Fusion Network for RGB-T object detection built on YOLOv11.",
      "news.n3":
        "Completed embedded vision &amp; robotics stacks for the 2025 National Intelligent Car Race (Loongson Track) and CRAIC 2025.",
      "news.n4":
        "Working on undergraduate thesis <strong>MAD</strong>: low-rank recovery for weak magnetic anomaly signals with time-frequency-space constraints (SVD / SLR-SVD / FL-BSVD).",
      "projects.title": "Research & Selected Projects",
      "projects.subtitle":
        "Infrared & multimodal object detection, weak signal low-rank recovery, and embedded robotics",
      "filter.all": "All",
      "filter.cv": "CV & AI",
      "filter.signal": "Signal Processing",
      "filter.robotics": "Robotics & Embedded",
      "p1.badge": "Computer Vision · Vision-Language",
      "p1.title":
        "Text-Description-Enhanced Grounding-DINO for Few-Shot Infrared (FLIR) Object Detection",
      "p1.desc":
        "To address texture scarcity and limited annotations in thermal imagery, built a 10-shot Grounding-DINO fine-tuning and training package on FLIR incorporating multi-prompt text description enhancement to strengthen cross-modal alignment and thermal detection generalization.",
      "p2.badge": "Multimodal Fusion · RGB-T Detection",
      "p2.title":
        "ATMFNet: Asymmetric Transformer-based Multimodal Fusion Network for RGB-T Object Detection",
      "p2.desc":
        "Enhanced YOLOv11 dual-stream detection framework introducing asymmetric Transformer-based cross-modal fusion between RGB and thermal modalities for robust perception under low-light and adverse conditions.",
      "p3.badge": "Embedded Linux · Intelligent Car Race",
      "p3.title":
        "2025 National University Students Intelligent Car Race — Loongson 2K0300 Vision & Control",
      "p3.desc":
        "Engineered end-to-end deployment on the Loongson 2K0300 (LoongArch) board: custom Linux kernel compilation, Wi-Fi/SSH provisioning, LoongArch OpenCV cross-compilation, and C++/CMake real-time lane perception and closed-loop control.",
      "p4.badge": "B.Eng. Thesis · Magnetic Signal Processing",
      "p4.title": "MAD: Low-Rank Recovery for Weak Magnetic Anomaly Signals via Time-Frequency-Space Constraints",
      "p4.desc":
        "Investigated weak magnetic anomaly detection (MAD) under complex background noise. Implemented and benchmarked SVD, SLR-SVD, and FL-BSVD low-rank matrix recovery algorithms in MATLAB across synthetic simulations and real-world magnetic field matrices.",
      "p4.status": "B.Eng. Thesis · Private Repo",
      "p5.badge": "Robotics & UAV · Competition Systems",
      "p5.title":
        "Robotic Autonomy & UAV Embedded Flight Control (RoboCup / CRAIC / Flight)",
      "p5.desc":
        "Collection of national robotics and UAV competition engineering repositories spanning RoboCup 2024 (Python/C++), China Robotics & AI Competition 2025 (Team SLF0D53N), and embedded C flight-control firmware (flight_2024).",
      "comp.title": "Competitions & Engineering Experience",
      "comp.c1Title": "National University Students Intelligent Car Race (Loongson Photoelectric Track)",
      "comp.c1Desc":
        "Led Loongson 2K0300 Linux kernel customization, LoongArch OpenCV cross-compilation, and real-time embedded vision control.",
      "comp.c2Title": "China Robotics and Artificial Intelligence Competition (CRAIC 2025)",
      "comp.c2Desc":
        "Core team member (Team SLF0D53N) developing robotic perception and task integration software.",
      "comp.c3Title": "RoboCup China Open 2024",
      "comp.c3Desc":
        "Built robotic vision and task execution modules in Python, C++, and CMake.",
      "comp.c4Title": "UAV Embedded Flight Control & Intelligent Vehicle Systems",
      "comp.c4Desc":
        "Implemented low-level C flight control firmware (flight_2024) and embedded control routines.",
      "edu.title": "Education",
      "edu.school": "China University of Geosciences (Wuhan)",
      "edu.period": "Undergraduate",
      "edu.degree": "B.Eng. in Automation · School of Automation",
      "edu.courses":
        "Focus areas: Automatic Control Theory, Embedded Systems, Digital Image Processing, Computer Vision, and ROS2.",
      "skills.title": "Technical Skills",
      "skills.s1Label": "CV & Deep Learning",
      "skills.s1Val": "PyTorch · OpenCV · Grounding-DINO · YOLOv11 · RGB-T / Infrared Detection · Multimodal Fusion",
      "skills.s2Label": "Robotics & Embedded",
      "skills.s2Val": "C / C++ · ROS2 · Embedded Linux · LoongArch (2K0300) · Kernel & Cross-Compilation · Makefile / CMake",
      "skills.s3Label": "Signal Processing & Tooling",
      "skills.s3Val": "MATLAB · Python · SVD / Low-Rank Matrix Recovery · Git · Docker · Linux Shell",
      "contact.title": "Get in Touch",
      "contact.desc":
        "Open to discussions on infrared/multimodal object detection, robotics & embedded engineering, research collaborations, and graduate or engineering opportunities.",
      "footer.city": "Wuhan, China",
      "footer.note": "Designed for academic clarity · Hosted on GitHub Pages",
      "toast.copied": "Email copied: a642717304@gmail.com",
    },
  };

  let currentLang = localStorage.getItem("chansir-lang") || "zh";

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    localStorage.setItem("chansir-lang", currentLang);
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    const langLabel = document.getElementById("langLabel");
    if (langLabel) {
      langLabel.textContent = currentLang === "zh" ? "EN" : "中";
    }
  }

  // Theme initialization
  const savedTheme = localStorage.getItem("chansir-theme");
  const initialTheme = savedTheme || "light";
  document.documentElement.setAttribute("data-theme", initialTheme);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("chansir-theme", next);
    });
  }

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });
  }

  applyLang(currentLang);

  // Project Filtering
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-filter");
      filterTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });

      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const visible = target === "all" || cat === target;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  // Copy Email
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast(I18N[currentLang]["toast.copied"]);
      } catch (_) {
        window.location.href = "mailto:" + email;
      }
    });
  }

  // Print CV
  const printBtn = document.getElementById("printCvBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Dynamic footer year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll-spy for top nav
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
          setActive("#contact");
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-28% 0px -60% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));

    window.addEventListener(
      "scroll",
      () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
          setActive("#contact");
        }
      },
      { passive: true }
    );
  }

  // Live GitHub star count refresh (silent fallback if offline / rate-limited)
  fetch("https://api.github.com/users/Chansir00/repos?per_page=100")
    .then((r) => (r.ok ? r.json() : null))
    .then((repos) => {
      if (!Array.isArray(repos)) return;
      const starMap = new Map(repos.map((r) => [r.name, r.stargazers_count]));
      document.querySelectorAll(".project-card[data-repo]").forEach((card) => {
        const name = card.getAttribute("data-repo");
        const countEl = card.querySelector(".star-count");
        if (countEl && starMap.has(name)) {
          countEl.textContent = "★ " + starMap.get(name);
        }
      });
    })
    .catch(() => {});
})();
