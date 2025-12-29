// PDF generation helper for boletim digital

interface StudentReport {
  studentName: string;
  studentLevel: string;
  enrollmentId: number;
  progress: Array<{
    subject: string;
    grade: string;
    attendance: number;
    behavior: string;
    notes?: string;
  }>;
  generatedAt: Date;
  schoolName: string;
}

const styles = {
  page: {
    padding: 40,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: "#1b7d3d",
    paddingBottom: 15,
  },
  schoolName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1b7d3d",
    marginBottom: 5,
  },
  schoolSubtitle: {
    fontSize: 12,
    color: "#666",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1b7d3d",
  },
  studentInfo: {
    marginBottom: 20,
    fontSize: 11,
  },
  studentInfoRow: {
    marginBottom: 8,
  },
  label: {
    fontWeight: "bold",
    color: "#333",
    display: "inline",
  },
  value: {
    color: "#666",
    display: "inline",
  },
  table: {
    marginTop: 20,
    marginBottom: 20,
  },
  tableHeader: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#1b7d3d",
    color: "white",
    fontWeight: "bold",
    fontSize: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#000",
  },
  tableRow: {
    display: "flex",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 8,
    fontSize: 10,
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 8,
  },
  tableCellHeader: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  summary: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  summaryTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1b7d3d",
  },
  summaryText: {
    fontSize: 10,
    color: "#666",
    marginBottom: 5,
  },
  footer: {
    marginTop: 40,
    fontSize: 9,
    color: "#999",
    textAlign: "center",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
  },
};

// Text-based report generation

function calculateAverageGrade(progress: StudentReport["progress"]): string {
  const grades = progress
    .map((p) => gradeToNumber(p.grade))
    .filter((g) => g !== null) as number[];

  if (grades.length === 0) return "N/A";

  const average = grades.reduce((a, b) => a + b, 0) / grades.length;
  return numberToGrade(average);
}

function calculateAverageAttendance(progress: StudentReport["progress"]): number {
  if (progress.length === 0) return 0;
  const total = progress.reduce((sum, p) => sum + p.attendance, 0);
  return Math.round(total / progress.length);
}

function gradeToNumber(grade: string): number | null {
  const gradeMap: Record<string, number> = {
    "A+": 10,
    A: 9.5,
    "A-": 9,
    "B+": 8.5,
    B: 8,
    "B-": 7.5,
    "C+": 7,
    C: 6.5,
    "C-": 6,
    D: 5,
    F: 0,
  };
  return gradeMap[grade] || null;
}

function numberToGrade(num: number): string {
  if (num >= 9.5) return "A";
  if (num >= 8.5) return "B+";
  if (num >= 8) return "B";
  if (num >= 7) return "C+";
  if (num >= 6) return "C";
  return "D";
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Server-side function to generate PDF as buffer
export async function generateReportPDFBuffer(data: StudentReport): Promise<Buffer> {
  // This would require using a library like puppeteer or similar
  // For now, we'll create a simple text-based representation
  // In production, you'd use a proper PDF library like pdfkit or similar

  const lines: string[] = [];

  lines.push("=".repeat(60));
  lines.push(data.schoolName.toUpperCase());
  lines.push("BOLETIM ESCOLAR DIGITAL");
  lines.push("=".repeat(60));
  lines.push("");

  lines.push(`Aluno(a): ${data.studentName}`);
  lines.push(`Nível: ${data.studentLevel}`);
  lines.push(`Data: ${new Date(data.generatedAt).toLocaleDateString("pt-BR")}`);
  lines.push("");

  lines.push("DESEMPENHO POR DISCIPLINA");
  lines.push("-".repeat(60));
  lines.push(
    `${'Disciplina'.padEnd(20)} | ${'Nota'.padEnd(8)} | ${'Freq.'.padEnd(8)} | Comportamento`
  );
  lines.push("-".repeat(60));

  data.progress.forEach((item) => {
    lines.push(
      `${item.subject.padEnd(20)} | ${item.grade.padEnd(8)} | ${String(item.attendance).padEnd(8)}% | ${capitalizeFirst(item.behavior)}`
    );
  });

  lines.push("");
  lines.push("RESUMO DO DESEMPENHO");
  lines.push("-".repeat(60));
  lines.push(`Média Geral: ${calculateAverageGrade(data.progress)}`);
  lines.push(`Frequência Média: ${calculateAverageAttendance(data.progress)}%`);

  const content = lines.join('\n');
  return Buffer.from(content, 'utf-8');
}
