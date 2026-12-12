/* ==========================================================================
   Junxin Chen — Obsidian-Violet Academic Homepage Scripts
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.about": "简介",
      "nav.news": "动态",
      "nav.education": "教育",
      "nav.publications": "论文",
      "nav.research": "科研项目",
      "nav.awards": "奖项与荣誉",
      "hero.cnName": "陈骏鑫",
      "hero.affiliation": "中国地质大学（武汉）测控技术与仪器本科 · 已保研至上海交通大学自动化与感知学院",
      "hero.p1":
        "我目前就读于<strong>中国地质大学（武汉）人工智能与自动化学院</strong>测控技术与仪器专业（GPA 4.0/5.0，专业排名 2/56，前 3%），已推免至<strong>上海交通大学自动化与感知学院</strong>攻读研究生。",
      "hero.p2":
        "我的研究兴趣聚焦于<strong>RGB-T 多模态目标检测</strong>、<strong>视觉-语言少样本微调</strong>、<strong>微弱磁异常信号低秩恢复</strong>以及<strong>四足/嵌入式机器人感知与控制</strong>。以第一作者在 <strong>AAICV 2026</strong> 发表多模态检测论文，并主持或参与多项国家级机器人赛事及大创项目。",
      "hero.interestsLabel": "研究方向",
      "hero.int1": "RGB-T 多模态目标检测",
      "hero.int2": "微弱磁异常信号低秩恢复",
      "hero.int3": "视觉-语言少样本微调",
      "hero.int4": "机器人感知与嵌入式控制",
      "hero.copyEmail": "复制邮箱",
      "hero.printCv": "导出简历 PDF",
      "meta.nextLabel": "去向",
      "meta.nextVal": "上海交通大学（保研）",
      "meta.schoolLabel": "本科",
      "meta.schoolVal": "中国地质大学（武汉）",
      "meta.gpaLabel": "成绩",
      "meta.gpaVal": "GPA 4.0/5.0 · 2/56 (前 3%)",
      "meta.emailLabel": "邮箱",
      "news.title": "近期动态",
      "news.n1": "论文 <strong>ATMFNet</strong>（RGB-T 非对称 Transformer 多模态目标检测网络）被 <strong>AAICV 2026</strong> 国际会议录用（第一作者）。",
      "news.n2": "获推免资格，保研至<strong>上海交通大学自动化与感知学院</strong>。",
      "news.n3": "开展本科毕业设计 <strong>MAD</strong>：基于时频空间约束的微弱磁异常信号低秩恢复方法研究（SVD / SLR-SVD / FL-BSVD）。",
      "news.n4": "获<strong>第二十七届中国机器人及人工智能大赛 国家一等奖</strong>（龙芯 2K0300 视觉导航智能车）。",
      "news.n5": "连续两年获评<strong>国家奖学金</strong>与<strong>校级优秀学生标兵</strong>。",
      "edu.title": "教育背景",
      "edu.sjtu": "上海交通大学 · 自动化与感知学院",
      "edu.sjtuPeriod": "已保研 · 即将入学",
      "edu.sjtuDeg": "推免研究生（控制与智能感知方向）",
      "edu.cug": "中国地质大学（武汉） · 人工智能与自动化学院",
      "edu.cugPeriod": "2023.09 – 至今",
      "edu.cugDeg": "工学学士 · 测控技术与仪器 · GPA: 4.0/5.0 · 排名: 2/56（前 3%）",
      "edu.cugCourses":
        "主修课程：电子测量原理(96)、微弱信号检测技术(96)、线性代数(95)、复变函数与积分变换(95)、计算机程序设计(95)、精密机械(95)、自动控制原理(92)、模拟/数字电子技术(90)；英语：CET-6 470 / CET-4 541。",
      "pub.title": "论文发表",
      "pub.authors": "<strong>Junxin Chen</strong>（第一作者） · <em>AAICV 2026 国际会议录用</em>",
      "pub.desc":
        "设计 CNN-Transformer 非对称双分支骨干网络，提出 CMFA 跨模态特征适配模块与 DAF 双注意力融合模块，并结合知识蒸馏策略在保证检测精度的同时降低计算开销，实现复杂环境下的实时 RGB-T 目标检测。",
      "projects.title": "科研与工程项目",
      "projects.subtitle": "多模态视觉检测、微弱磁异常信号恢复、四足救援机器人与国产芯片智能车",
      "filter.all": "全部",
      "filter.cv": "视觉与多模态",
      "filter.signal": "信号处理",
      "filter.robotics": "机器人与嵌入式",
      "p1.badge": "多模态目标检测 · AAICV 2026 第一作者",
      "p1.title": "ATMFNet：非对称 Transformer 多模态 RGB-T 目标检测网络",
      "p1.desc":
        "设计 CNN-Transformer 非对称双分支骨干网络，提出 CMFA 跨模态特征适配模块与 DAF 双注意力融合模块，引入知识蒸馏训练策略，在保证精度的同时降低计算开销，实现复杂环境下的实时多模态检测。",
      "p2.badge": "视觉-语言模型 · 红外少样本微调",
      "p2.title": "基于文本描述增强的 Grounding-DINO 红外 FLIR 少样本目标检测研究",
      "p2.desc":
        "针对热红外图像纹理缺失与标注稀缺问题，基于 Grounding-DINO 构建面向 FLIR 数据集的 10-shot 微调流水线，通过多提示词文本描述增强提升跨模态语义对齐与检测泛化性能。",
      "p3.badge": "本科毕业设计 · 微弱磁异常信号处理",
      "p3.title": "MAD：基于时频空间约束的微弱磁异常信号低秩恢复方法",
      "p3.desc":
        "围绕复杂背景噪声下的微弱磁异常检测问题，在 MATLAB 中实现并对比 SVD、SLR-SVD 与 FL-BSVD 等低秩矩阵恢复算法，结合时频域与空间域联合约束完成仿真对照与实测磁场矩阵恢复验证。",
      "p3.status": "本科毕业设计 · 私有仓库",
      "p4.badge": "ROS 四足机器人 · 国家级大创项目",
      "p4.title": "基于 ROS 的智能四足救援机器人系统研究",
      "p4.desc":
        "面向灾后搜救场景，基于绝影 Lite3 四足机器人平台研究 Mediapipe + YOLOv5 目标检测与推理部署；设计基于 OpenCV 的路径检测与偏差计算方法，结合 PID 控制实现自主巡线、目标跟踪与搜救任务。获 RoboCup 国家二等奖、中国高校智能机器人创意大赛国家二等奖。",
      "p5.badge": "国产嵌入式 · CRAIC 国家一等奖",
      "p5.title": "基于龙芯 2K0300 的视觉导航智能车系统研究",
      "p5.desc":
        "基于国产处理器龙芯 2K0300 构建嵌入式视觉导航系统，完成 Linux 内核与 OpenCV 交叉编译；基于灰度摄像头实现赛道预处理、二值化、中心线提取与稳定视觉循迹，输出路径偏差至 PID 模块控制转向与速度。获 CRAIC 国家一等奖、智能车竞赛华南赛区三等奖。",
      "awards.title": "竞赛奖项",
      "aw.a1": "第二十七届中国机器人及人工智能大赛",
      "aw.r1": "国家一等奖",
      "aw.a2": "全国三维数字化创新设计大赛",
      "aw.r2": "湖北省特等奖",
      "aw.a3": "第八届中国高校智能机器人创意大赛",
      "aw.r3": "国家二等奖",
      "aw.a4": "中国机器人大赛暨 RoboCup 机器人世界杯中国赛",
      "aw.r4": "国家二等奖",
      "aw.a5": "第二十届全国大学生智能汽车竞赛",
      "aw.r5": "华南赛区三等奖",
      "honors.title": "奖学金与个人技能",
      "hon.h1": "连续两年获评国家奖学金",
      "hon.h2": "连续两年获评校级优秀学生标兵",
      "hon.h3": "校优秀共青团员",
      "skills.s1Label": "语言与视觉算法",
      "skills.s1Val": "C++ · Python · PyTorch · OpenCV · ROS / ROS2 · RGB-T 目标检测",
      "skills.s2Label": "嵌入式硬件平台",
      "skills.s2Val": "STM32F103 · Raspberry Pi · NVIDIA Jetson · Loongson 2K0300 · Embedded Linux",
      "skills.s3Label": "仿真与工程工具",
      "skills.s3Val": "MATLAB · Altium Designer · Multisim · LTspice · Git · Docker",
      "contact.title": "交流与联系",
      "contact.desc": "欢迎就多模态目标检测、微弱磁异常信号处理、四足与嵌入式机器人系统或科研合作与我联系。",
      "footer.city": "中国 · 武汉 / 上海",
      "footer.note": "Academic Homepage · Hosted on GitHub Pages",
      "toast.copied": "已复制邮箱：chenjunxin2022@cug.edu.cn",
    },
    en: {
      "nav.about": "About",
      "nav.news": "News",
      "nav.education": "Education",
      "nav.publications": "Publications",
      "nav.research": "Projects",
      "nav.awards": "Awards & Honors",
      "hero.cnName": "",
      "hero.affiliation":
        "B.Eng. at China University of Geosciences (Wuhan) · Incoming Graduate Student at Shanghai Jiao Tong University",
      "hero.p1":
        "I am an undergraduate majoring in <strong>Measurement &amp; Control Technology and Instrumentation</strong> at <strong>China University of Geosciences (Wuhan)</strong> (GPA: 4.0/5.0, Rank: 2/56, Top 3%), and an incoming graduate student at the <strong>School of Automation and Intelligent Sensing, Shanghai Jiao Tong University</strong>.",
      "hero.p2":
        "My research focuses on <strong>RGB-T multimodal object detection</strong>, <strong>few-shot vision-language adaptation</strong>, <strong>low-rank recovery for weak magnetic anomaly signals</strong>, and <strong>quadruped &amp; embedded robotic perception</strong>. I published a first-author paper at <strong>AAICV 2026</strong> and led multiple national robotics competition teams.",
      "hero.interestsLabel": "Research Interests",
      "hero.int1": "RGB-T Multimodal Detection",
      "hero.int2": "Magnetic Anomaly Low-Rank Recovery",
      "hero.int3": "Vision-Language Few-Shot Learning",
      "hero.int4": "Robotic Perception & Embedded Control",
      "hero.copyEmail": "Copy Email",
      "hero.printCv": "Export CV PDF",
      "meta.nextLabel": "Next",
      "meta.nextVal": "Shanghai Jiao Tong University",
      "meta.schoolLabel": "B.Eng.",
      "meta.schoolVal": "China Univ. of Geosciences (Wuhan)",
      "meta.gpaLabel": "GPA / Rank",
      "meta.gpaVal": "4.0/5.0 · 2/56 (Top 3%)",
      "meta.emailLabel": "Email",
      "news.title": "News",
      "news.n1":
        "Our paper <strong>ATMFNet</strong> (Asymmetric Transformer-based Multimodal Fusion for RGB-T Detection) has been accepted by <strong>AAICV 2026</strong> (First Author).",
      "news.n2": "Admitted to the <strong>School of Automation and Intelligent Sensing, Shanghai Jiao Tong University</strong>.",
      "news.n3":
        "Conducting B.Eng. thesis <strong>MAD</strong> on low-rank recovery for weak magnetic anomaly signals (SVD / SLR-SVD / FL-BSVD).",
      "news.n4":
        "Won <strong>National First Prize</strong> at the 27th China Robotics &amp; AI Competition (Loongson 2K0300 vision-guided vehicle).",
      "news.n5": "Awarded the <strong>National Scholarship</strong> and <strong>University Outstanding Student Model</strong> for two consecutive years (2024, 2025).",
      "edu.title": "Education",
      "edu.sjtu": "Shanghai Jiao Tong University · School of Automation and Intelligent Sensing",
      "edu.sjtuPeriod": "Incoming Graduate",
      "edu.sjtuDeg": "Recommended Graduate Student (Automation & Intelligent Sensing)",
      "edu.cug": "China University of Geosciences (Wuhan) · School of Artificial Intelligence and Automation",
      "edu.cugPeriod": "2023.09 – Present",
      "edu.cugDeg": "B.Eng. in Measurement & Control Technology and Instrumentation · GPA: 4.0/5.0 · Rank: 2/56 (Top 3%)",
      "edu.cugCourses":
        "Selected Coursework: Electronic Measurement (96), Weak Signal Detection (96), Linear Algebra (95), Complex Functions (95), C Programming (95), Precision Machinery (95), Automatic Control (92), Analog & Digital Electronics (90). English: CET-6 470.",
      "pub.title": "Selected Publications",
      "pub.authors": "<strong>Junxin Chen</strong> (First Author) · <em>Accepted at AAICV 2026</em>",
      "pub.desc":
        "Designed an asymmetric CNN-Transformer dual-branch backbone with CMFA cross-modal feature adaptation, DAF dual-attention fusion, and knowledge distillation for accurate real-time RGB-T object detection.",
      "projects.title": "Research & Engineering Projects",
      "projects.subtitle": "Multimodal vision detection, weak magnetic signal recovery, quadruped rescue robotics, and embedded navigation",
      "filter.all": "All",
      "filter.cv": "Vision & Multimodal",
      "filter.signal": "Signal Processing",
      "filter.robotics": "Robotics & Embedded",
      "p1.badge": "Multimodal Detection · AAICV 2026 First Author",
      "p1.title": "ATMFNet: Asymmetric Transformer-based Multimodal Fusion for RGB-T Detection",
      "p1.desc":
        "Designed an asymmetric CNN-Transformer dual-branch detector with CMFA cross-modal adaptation, DAF dual-attention fusion, and knowledge distillation to achieve real-time RGB-T perception with low compute overhead.",
      "p2.badge": "Vision-Language · Few-Shot Infrared",
      "p2.title": "Text-Description-Enhanced Grounding-DINO for FLIR Few-Shot Object Detection",
      "p2.desc":
        "Built a 10-shot Grounding-DINO fine-tuning pipeline on FLIR thermal imagery using multi-prompt text description enhancement to improve cross-modal alignment and generalization.",
      "p3.badge": "B.Eng. Thesis · Magnetic Signal Processing",
      "p3.title": "MAD: Low-Rank Recovery for Weak Magnetic Anomaly Signals via Time-Frequency-Space Constraints",
      "p3.desc":
        "Implemented and benchmarked SVD, SLR-SVD, and FL-BSVD low-rank recovery methods in MATLAB with joint time-frequency-space constraints across synthetic and measured magnetic field matrices.",
      "p3.status": "B.Eng. Thesis · Private Repo",
      "p4.badge": "ROS Quadruped Robotics · National Innovation Program",
      "p4.title": "ROS-Based Intelligent Quadruped Rescue Robot System",
      "p4.desc":
        "Deployed Mediapipe + YOLOv5 detection on the DeepRobotics Lite3 quadruped for post-disaster rescue; designed OpenCV lane/target tracking with PID control. Won National 2nd Prize at RoboCup China Open & China University Intelligent Robot Creative Competition.",
      "p5.badge": "Embedded Loongson · CRAIC National 1st Prize",
      "p5.title": "Vision-Guided Intelligent Vehicle on Loongson 2K0300",
      "p5.desc":
        "Built an embedded vision navigation stack on Loongson 2K0300 with OpenCV preprocessing, binarization, centerline extraction, and PID steering/velocity control. Won CRAIC National 1st Prize and Intelligent Car Race South China 3rd Prize.",
      "awards.title": "Competitions & Awards",
      "aw.a1": "27th China Robotics and Artificial Intelligence Competition",
      "aw.r1": "National 1st Prize",
      "aw.a2": "National 3D Digital Innovation Design Competition",
      "aw.r2": "Hubei Special Prize",
      "aw.a3": "8th China University Intelligent Robot Creative Competition",
      "aw.r3": "National 2nd Prize",
      "aw.a4": "RoboCup China Open",
      "aw.r4": "National 2nd Prize",
      "aw.a5": "20th National University Students Intelligent Car Race",
      "aw.r5": "South China 3rd Prize",
      "honors.title": "Honors & Technical Skills",
      "hon.h1": "National Scholarship (2024, 2025)",
      "hon.h2": "University Outstanding Student Model (2024, 2025)",
      "hon.h3": "University Outstanding Youth League Member (2025)",
      "skills.s1Label": "Languages & Vision",
      "skills.s1Val": "C++ · Python · PyTorch · OpenCV · ROS / ROS2 · RGB-T Detection",
      "skills.s2Label": "Embedded Platforms",
      "skills.s2Val": "STM32F103 · Raspberry Pi · NVIDIA Jetson · Loongson 2K0300 · Embedded Linux",
      "skills.s3Label": "Simulation & Tooling",
      "skills.s3Val": "MATLAB · Altium Designer · Multisim · LTspice · Git · Docker",
      "contact.title": "Contact",
      "contact.desc":
        "Open to research collaborations on multimodal object detection, weak signal processing, and autonomous robotics.",
      "footer.city": "Wuhan / Shanghai, China",
      "footer.note": "Academic Homepage · Hosted on GitHub Pages",
      "toast.copied": "Email copied: chenjunxin2022@cug.edu.cn",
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

  // Subtle pointer spotlight on .magical-card
  document.querySelectorAll(".magical-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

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
        card.classList.toggle("is-hidden", target !== "all" && cat !== target);
      });
    });
  });

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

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

  const printBtn = document.getElementById("printCvBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Click-to-zoom Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      const img = btn.querySelector("img");
      lightboxImg.src = btn.getAttribute("data-zoom");
      lightboxImg.alt = img ? img.alt : "";
      if (lightboxCaption) lightboxCaption.textContent = img ? img.alt : "";
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll-spy
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
          setActive("#awards");
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Live GitHub star count refresh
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
      document.querySelectorAll("[data-repo-star]").forEach((el) => {
        const name = el.getAttribute("data-repo-star");
        if (starMap.has(name)) {
          el.textContent = "★ " + starMap.get(name);
        }
      });
    })
    .catch(() => {});
})();
