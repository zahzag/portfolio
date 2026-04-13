import jsPDF from 'jspdf';

export function generateAndDownloadPDF() {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  let y = 0;

  // --- BACKGROUND ---
  doc.setFillColor(10, 10, 15);
  doc.rect(0, 0, w, h, 'F');

  // --- HEADER STRIPE ---
  doc.setFillColor(20, 20, 30);
  doc.rect(0, 0, w, 50, 'F');
  doc.setFillColor(245, 158, 11);
  doc.rect(0, 0, 4, 50, 'F');

  // PROFILE IMAGE (if available)
  try {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const profileImg = document.querySelector('img[alt="Ayman Zahir"]') as HTMLImageElement;
    
    if (profileImg && profileImg.src && !profileImg.src.includes('undefined')) {
      doc.addImage(profileImg.src, 'JPEG', w - 28, 6, 18, 18);
    }
  } catch (e) {
    // Fallback: skip image if loading fails
    console.log('Profile image not available for PDF');
  }

  // NAME
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(245, 158, 11);
  doc.text('AYMAN ZAHIR', 12, 18);

  // Headline
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(180, 180, 200);
  doc.text('PhD Researcher in Energy-Efficient HPC Systems | Full-Stack Engineer & Data Scientist', 12, 26);

  // Contact info
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 170);
  const contacts = [
    'aymanzahir3@gmail.com',
    '+212 6 99 13 30 89',
    'linkedin.com/in/ayman-zahir',
    'Ben Guerir, Morocco'
  ];
  doc.text(contacts.join('   |   '), 12, 34);

  // Tags
  doc.setFillColor(245, 158, 11, 0.2);
  const tags = ['HPC', 'GPU DVFS', 'ML', 'Full-Stack', 'Data Science'];
  let tx = 12;
  tags.forEach(tag => {
    doc.setFillColor(40, 30, 10);
    doc.roundedRect(tx, 38, doc.getTextWidth(tag) + 6, 7, 1, 1, 'F');
    doc.setTextColor(245, 158, 11);
    doc.setFontSize(7);
    doc.text(tag, tx + 3, 43.5);
    tx += doc.getTextWidth(tag) + 10;
  });

  y = 58;

  // Helper functions
  const sectionTitle = (title: string) => {
    doc.setFillColor(245, 158, 11);
    doc.rect(12, y, 3, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(241, 245, 249);
    doc.text(title.toUpperCase(), 18, y + 5);
    doc.setDrawColor(50, 50, 70);
    doc.line(18, y + 7, w - 12, y + 7);
    y += 13;
  };

  const bullet = (text: string, indent = 20) => {
    if (y > h - 20) { doc.addPage(); doc.setFillColor(10, 10, 15); doc.rect(0, 0, w, h, 'F'); y = 15; }
    doc.setFillColor(245, 158, 11);
    doc.circle(indent - 4, y + 1.5, 0.8, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(200, 210, 230);
    const lines = doc.splitTextToSize(text, w - indent - 12);
    doc.text(lines, indent, y + 3);
    y += lines.length * 5 + 2;
  };

  const subHeading = (role: string, org: string, period: string) => {
    if (y > h - 30) { doc.addPage(); doc.setFillColor(10, 10, 15); doc.rect(0, 0, w, h, 'F'); y = 15; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(241, 245, 249);
    doc.text(role, 14, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(245, 158, 11);
    doc.text(org, 14, y + 5);
    doc.setTextColor(120, 130, 150);
    doc.setFontSize(8);
    doc.text(period, w - 12 - doc.getTextWidth(period), y);
    y += 10;
  };

  // --- SUMMARY ---
  sectionTitle('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(180, 190, 210);
  const summary = 'PhD researcher at UM6P specializing in energy-efficient HPC with focus on GPU DVFS optimization using RAPL and nvidia-smi. Applies queueing theory, Markov chains, and ML for EDP minimization. Experienced Full-Stack Engineer and Data Scientist with production deployments at Capgemini Engineering.';
  const summaryLines = doc.splitTextToSize(summary, w - 26);
  doc.text(summaryLines, 14, y);
  y += summaryLines.length * 5 + 8;

  // --- EXPERIENCE ---
  sectionTitle('Research & Industry Experience');

  subHeading('PhD Researcher — HPC & Energy Optimization', 'Mohammed VI Polytechnic University (UM6P)', '2024 – Present');
  bullet('Designed GPU DVFS experimentation pipelines using RAPL and nvidia-smi');
  bullet('Built predictive energy-performance models (ML + stochastic modeling)');
  bullet('Developed HPC simulation framework with queueing theory (M/M/1, M/M/c) and Markov chains');
  bullet('Applied ML (Random Forest, NNs) for EDP minimization across GPU workloads');
  y += 4;

  subHeading('Full-Stack Engineer & Data Scientist', 'Capgemini Engineering', '2024 – 2025');
  bullet('Built VR + Computer Vision platform for industrial simulation (Unity, OpenCV, Python)');
  bullet('Developed ML pipelines for real-time quality control and anomaly detection');
  bullet('Created Power BI dashboards for executive KPI tracking');
  bullet('Automated workflows with SharePoint, Power Automate, and containerized Docker services');
  y += 4;

  subHeading('Full-Stack Developer', 'International University of Rabat', '2023');
  bullet('Real-time IoT monitoring system handling 10,000+ events/sec (Spring Boot, Cassandra, MQTT)');
  bullet('WebSocket-based live dashboards with sub-100ms latency');
  y += 4;

  subHeading('Full-Stack Developer', 'C2M Software', '2023');
  bullet('Enterprise management platform with Laravel MVC and optimized MySQL queries');
  bullet('60% query load time reduction through schema optimization and indexing');
  y += 6;

  // --- EDUCATION ---
  sectionTitle('Education');
  subHeading('PhD in Computer Science — HPC & Energy-Efficient Computing', 'Mohammed VI Polytechnic University (UM6P)', '2024 – Present');
  y += 2;
  subHeading('Engineering Degree — Software Engineering & Business Intelligence', 'FST Errachidia', '2021 – 2024');
  y += 2;
  subHeading('DEUST — Mathematics, Computer Science & Physics', 'FST Errachidia', '2019 – 2021');
  y += 6;

  // --- PUBLICATIONS ---
  sectionTitle('Publications');
  bullet('Benchmarking GPU A100 & H100 Energy Efficiency under DVFS Policies — E2DC Workshop, 2024');
  bullet('Detection of AI-Generated Arabic Text Using Hybrid NLP Features — ICAISE 2023');
  y += 6;

  // --- SKILLS ---
  sectionTitle('Technical Skills');
  const skillGroups = [
    { label: 'HPC & Systems:', skills: 'DVFS, RAPL, GPU Benchmarking, Linux, Cluster Computing, NVIDIA A100/H100' },
    { label: 'Programming:', skills: 'Python, C/C++, Java, JavaScript/TypeScript, C#, PHP/Laravel' },
    { label: 'Parallel Computing:', skills: 'CUDA, MPI, OpenMP' },
    { label: 'Machine Learning:', skills: 'Scikit-learn, TensorFlow, PyTorch, OpenCV' },
    { label: 'Data & BI:', skills: 'Power BI, Apache Spark, MySQL, Oracle, Cassandra' },
    { label: 'Tools:', skills: 'Git, Docker, LaTeX, JIRA, SharePoint, Power Automate' },
  ];
  skillGroups.forEach(g => {
    if (y > h - 20) { doc.addPage(); doc.setFillColor(10, 10, 15); doc.rect(0, 0, w, h, 'F'); y = 15; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(245, 158, 11);
    doc.text(g.label, 14, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(180, 190, 210);
    const labelW = doc.getTextWidth(g.label) + 2;
    const skillLines = doc.splitTextToSize(g.skills, w - 14 - labelW - 12);
    doc.text(skillLines, 14 + labelW, y);
    y += skillLines.length * 5 + 2;
  });
  y += 4;

  // --- CERTIFICATIONS ---
  sectionTitle('Certifications');
  bullet('NVIDIA CUDA Computing Certification — NVIDIA, 2025');
  bullet('HPC & AI Climate Modeling School, 2025');
  bullet('AWS Machine Learning Engineer — Amazon Web Services, 2024');
  bullet('IBM Data Science Professional Certificate — IBM/Coursera, 2023');
  y += 4;

  // --- ACHIEVEMENTS ---
  sectionTitle('Achievements & Leadership');
  bullet('Selected to represent UM6P at GITEX 2025, Dubai');
  bullet('2nd Place — National AI Competition JIED 2023');
  bullet('President — Bisoft Engineering Club');
  bullet('Head of Innovation — Enactus');

  // Page numbers
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(80, 80, 100);
    doc.text(`Ayman Zahir — CV 2025 | Page ${i} of ${pageCount}`, w / 2, h - 6, { align: 'center' });
    doc.setDrawColor(50, 50, 70);
    doc.line(12, h - 10, w - 12, h - 10);
  }

  doc.save('Ayman_Zahir_CV.pdf');
}
