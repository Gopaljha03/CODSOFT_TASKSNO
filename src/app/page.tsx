"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";

type IconName =
  | "grid"
  | "users"
  | "graduation"
  | "calendar"
  | "clipboard"
  | "wallet"
  | "message"
  | "settings"
  | "search"
  | "bell"
  | "chevron"
  | "arrow"
  | "plus"
  | "download"
  | "clock"
  | "check"
  | "more"
  | "close"
  | "sparkles";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5-10-5Z" /><path d="M6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5h6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1ZM9 11h6M9 15h6" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 14h.01" /><path d="M6 5V4a1 1 0 0 1 1-1h11" /></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

type Student = {
  name: string;
  initials: string;
  color: string;
  id: string;
  grade: string;
  email: string;
  attendance: string;
  status: "Active" | "Pending";
};

const initialStudents: Student[] = [
  { name: "Olivia Rhye", initials: "OR", color: "lavender", id: "STU-2024-001", grade: "Grade 10 · A", email: "olivia.rhye@school.edu", attendance: "96%", status: "Active" },
  { name: "Phoenix Baker", initials: "PB", color: "peach", id: "STU-2024-002", grade: "Grade 9 · B", email: "phoenix.baker@school.edu", attendance: "92%", status: "Active" },
  { name: "Lana Steiner", initials: "LS", color: "mint", id: "STU-2024-003", grade: "Grade 11 · A", email: "lana.steiner@school.edu", attendance: "88%", status: "Pending" },
  { name: "Demi Wilkinson", initials: "DW", color: "blue", id: "STU-2024-004", grade: "Grade 8 · C", email: "demi.wilkinson@school.edu", attendance: "98%", status: "Active" },
  { name: "Candice Wu", initials: "CW", color: "rose", id: "STU-2024-005", grade: "Grade 10 · B", email: "candice.wu@school.edu", attendance: "94%", status: "Active" },
];

const navigation: { label: string; icon: IconName; section?: string }[] = [
  { label: "Overview", icon: "grid" },
  { label: "Students", icon: "users", section: "Academics" },
  { label: "Teachers", icon: "graduation" },
  { label: "Attendance", icon: "calendar" },
  { label: "Examinations", icon: "clipboard" },
  { label: "Fees", icon: "wallet", section: "Administration" },
  { label: "Messages", icon: "message" },
];

const pageDescriptions: Record<string, string> = {
  Students: "Manage student profiles, enrollment, and academic records.",
  Teachers: "Keep your faculty directory and staff information up to date.",
  Attendance: "Review attendance trends and follow up on absences.",
  Examinations: "Plan assessments and track student performance.",
  Fees: "Keep tuition, invoices, and payment status in one place.",
  Messages: "Stay connected with families and your school community.",
  Settings: "Manage your school workspace and preferences.",
};

const chartData = [
  { day: "Mon", value: 81 },
  { day: "Tue", value: 68 },
  { day: "Wed", value: 89 },
  { day: "Thu", value: 74 },
  { day: "Fri", value: 94 },
  { day: "Sat", value: 52 },
  { day: "Sun", value: 62 },
];

const events = [
  { day: "04", month: "DEC", title: "Science fair exhibition", detail: "Main auditorium · 10:00 AM", color: "event-purple" },
  { day: "09", month: "DEC", title: "Parent-teacher meeting", detail: "Conference hall · 02:30 PM", color: "event-green" },
  { day: "12", month: "DEC", title: "Mid-term examinations", detail: "All grades · 09:00 AM", color: "event-orange" },
];

function WorkspaceHeader({ kicker, title, description, actions }: { kicker: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <section className="welcome-row data-page-header">
      <div><p className="eyebrow">{kicker}</p><h1>{title}</h1><p className="welcome-subtitle">{description}</p></div>
      {actions && <div className="welcome-actions">{actions}</div>}
    </section>
  );
}

function WorkspaceSummary({ items }: { items: { label: string; value: string; note: string; icon: IconName; tone: string }[] }) {
  return (
    <section className="workspace-summary">
      {items.map((item) => <article className="summary-card" key={item.label}>
        <span className={`stat-icon ${item.tone}`}><Icon name={item.icon} size={17} /></span>
        <div><p>{item.label}</p><strong>{item.value}</strong><span>{item.note}</span></div>
      </article>)}
    </section>
  );
}

function WorkspaceDialog({ title, description, onClose, children }: { title: string; description: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="student-modal workspace-modal" role="dialog" aria-modal="true" aria-labelledby="workspace-modal-title">
        <div className="modal-heading"><div><span className="stat-icon icon-lilac"><Icon name="plus" size={18} /></span><h2 id="workspace-modal-title">{title}</h2><p>{description}</p></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close" size={18} /></button></div>
        {children}
      </section>
    </div>
  );
}

type Teacher = { name: string; initials: string; id: string; subject: string; email: string; status: "Active" | "On leave" };

const initialTeachers: Teacher[] = [
  { name: "Ava Thompson", initials: "AT", id: "TCH-001", subject: "Mathematics", email: "ava.thompson@school.edu", status: "Active" },
  { name: "Noah Williams", initials: "NW", id: "TCH-002", subject: "Science", email: "noah.williams@school.edu", status: "Active" },
  { name: "Mia Patel", initials: "MP", id: "TCH-003", subject: "English", email: "mia.patel@school.edu", status: "On leave" },
  { name: "Ethan Brooks", initials: "EB", id: "TCH-004", subject: "History", email: "ethan.brooks@school.edu", status: "Active" },
];

function TeachersWorkspace({ search, onToast }: { search: string; onToast: (message: string) => void }) {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const filtered = teachers.filter((teacher) => [teacher.name, teacher.subject, teacher.id, teacher.email].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())));

  function addTeacher(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    const initials = cleanName.split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
    setTeachers((current) => [{ name: cleanName, initials, id: `TCH-${String(current.length + 1).padStart(3, "0")}`, subject, email: `${cleanName.toLowerCase().replace(/\s+/g, ".")}@school.edu`, status: "Active" }, ...current]);
    setName("");
    setIsAdding(false);
    onToast(`${cleanName} was added to the teacher directory.`);
  }

  return (
    <>
      <WorkspaceHeader kicker="PEOPLE & STAFF" title="Teacher directory" description="Manage your faculty, subjects, and staff information." actions={<button type="button" className="button button-primary" onClick={() => setIsAdding(true)}><Icon name="plus" size={17} /> Add teacher</button>} />
      <WorkspaceSummary items={[
        { label: "Teaching staff", value: String(teachers.length), note: "In your directory", icon: "graduation", tone: "icon-mint" },
        { label: "Departments", value: String(new Set(teachers.map((teacher) => teacher.subject)).size), note: "Subjects represented", icon: "clipboard", tone: "icon-lilac" },
        { label: "On leave", value: String(teachers.filter((teacher) => teacher.status === "On leave").length), note: "Currently away", icon: "calendar", tone: "icon-peach" },
      ]} />
      <section className="panel data-panel">
        <div className="panel-heading data-panel-heading"><div><h2>All teachers <span className="directory-count">{teachers.length}</span></h2><p>Faculty contact details and current status</p></div></div>
        <div className="table-scroll"><table><thead><tr><th>TEACHER</th><th>STAFF ID</th><th>SUBJECT</th><th>EMAIL</th><th>STATUS</th></tr></thead><tbody>
          {filtered.map((teacher) => <tr key={teacher.id}><td><div className="student-name-cell"><span className="student-avatar avatar-lavender">{teacher.initials}</span><span><strong>{teacher.name}</strong><small>Teaching staff</small></span></div></td><td className="id-cell">{teacher.id}</td><td>{teacher.subject}</td><td>{teacher.email}</td><td><span className={`status-pill ${teacher.status === "Active" ? "status-active" : "status-pending"}`}><i />{teacher.status}</span></td></tr>)}
          {filtered.length === 0 && <tr><td className="empty-row" colSpan={5}>No teachers match “{search}”.</td></tr>}
        </tbody></table></div>
        <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{teachers.length}</strong> teachers</span><span>Updated just now</span></div>
      </section>
      {isAdding && <WorkspaceDialog title="Add a teacher" description="Create a faculty profile for your school." onClose={() => setIsAdding(false)}><form onSubmit={addTeacher}>
        <label className="form-field">Teacher name<input required autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Jamie Lee" /></label>
        <label className="form-field">Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}><option>Mathematics</option><option>Science</option><option>English</option><option>History</option><option>Arts</option><option>Physical education</option></select></label>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setIsAdding(false)}>Cancel</button><button type="submit" className="button button-primary"><Icon name="plus" size={16} /> Add teacher</button></div>
      </form></WorkspaceDialog>}
    </>
  );
}

type AttendanceStatus = "Present" | "Absent" | "Late";
type AttendanceEntry = { name: string; id: string; grade: string; status: AttendanceStatus };

function AttendanceWorkspace({ search, students, onToast }: { search: string; students: Student[]; onToast: (message: string) => void }) {
  const [date, setDate] = useState("2026-12-01");
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(() => students.reduce<Record<string, AttendanceStatus>>((current, student, index) => {
    current[student.id] = index === 2 ? "Absent" : index === 4 ? "Late" : "Present";
    return current;
  }, {}));
  const records: AttendanceEntry[] = students.map((student) => ({ name: student.name, id: student.id, grade: student.grade, status: statuses[student.id] ?? "Present" }));
  const filtered = records.filter((record) => [record.name, record.id, record.grade].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())));
  const present = records.filter((record) => record.status === "Present").length;
  const absent = records.filter((record) => record.status === "Absent").length;
  const late = records.filter((record) => record.status === "Late").length;

  function updateStatus(id: string, status: AttendanceStatus) {
    setStatuses((current) => ({ ...current, [id]: status }));
    const student = records.find((record) => record.id === id);
    if (student) onToast(`${student.name} marked ${status.toLowerCase()}.`);
  }

  return (
    <>
      <WorkspaceHeader kicker="DAILY RECORDS" title="Attendance" description="Take and review daily attendance for your students." actions={<label className="date-picker-label">Attendance date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>} />
      <WorkspaceSummary items={[
        { label: "Present", value: String(present), note: "Students in class", icon: "check", tone: "icon-mint" },
        { label: "Absent", value: String(absent), note: "Follow-up required", icon: "users", tone: "icon-peach" },
        { label: "Late", value: String(late), note: "Arrived after bell", icon: "clock", tone: "icon-blue" },
        { label: "Attendance rate", value: `${records.length ? Math.round((present / records.length) * 100) : 0}%`, note: "Present today", icon: "calendar", tone: "icon-lilac" },
      ]} />
      <section className="panel data-panel">
        <div className="panel-heading data-panel-heading"><div><h2>Student attendance</h2><p>Choose a status to update today&apos;s register.</p></div><button type="button" className="button button-secondary" onClick={() => { setStatuses(students.reduce<Record<string, AttendanceStatus>>((current, student) => { current[student.id] = "Present"; return current; }, {})); onToast("All students marked present."); }}><Icon name="check" size={15} /> Mark all present</button></div>
        <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>GRADE</th><th>ATTENDANCE STATUS</th></tr></thead><tbody>
              {filtered.map((record) => <tr key={record.id}><td><div className="student-name-cell"><span className="student-avatar avatar-blue">{record.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("")}</span><span><strong>{record.name}</strong><small>Student</small></span></div></td><td className="id-cell">{record.id}</td><td>{record.grade}</td><td><select aria-label={`Attendance status for ${record.name}`} className={`attendance-select attendance-${record.status.toLowerCase()}`} value={record.status} onChange={(event) => { const status = event.target.value; if (status === "Present" || status === "Absent" || status === "Late") updateStatus(record.id, status); }}><option>Present</option><option>Absent</option><option>Late</option></select></td></tr>)}
          {filtered.length === 0 && <tr><td className="empty-row" colSpan={4}>No students match “{search}”.</td></tr>}
        </tbody></table></div>
        <div className="table-footer"><span>Register for <strong>{new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</strong></span><span>{records.length} students on register</span></div>
      </section>
    </>
  );
}

type Exam = { name: string; subject: string; grade: string; date: string; time: string; status: "Scheduled" | "Completed" };

const initialExams: Exam[] = [
  { name: "Mid-term assessment", subject: "Mathematics", grade: "Grade 10", date: "2026-12-08", time: "09:00 AM", status: "Scheduled" },
  { name: "Lab practical", subject: "Science", grade: "Grade 9", date: "2026-12-10", time: "11:30 AM", status: "Scheduled" },
  { name: "Reading comprehension", subject: "English", grade: "Grade 8", date: "2026-11-25", time: "10:00 AM", status: "Completed" },
  { name: "World history quiz", subject: "History", grade: "Grade 11", date: "2026-12-15", time: "01:00 PM", status: "Scheduled" },
];

function ExaminationsWorkspace({ search, onToast }: { search: string; onToast: (message: string) => void }) {
  const [exams, setExams] = useState(initialExams);
  const [isAdding, setIsAdding] = useState(false);
  const [examName, setExamName] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [grade, setGrade] = useState("Grade 10");
  const [examDate, setExamDate] = useState("2026-12-18");
  const filtered = exams.filter((exam) => [exam.name, exam.subject, exam.grade, exam.date].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())));
  const scheduled = exams.filter((exam) => exam.status === "Scheduled").length;

  function addExam(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = examName.trim();
    if (!cleanName) return;
    setExams((current) => [{ name: cleanName, subject, grade, date: examDate, time: "09:00 AM", status: "Scheduled" }, ...current]);
    setExamName("");
    setIsAdding(false);
    onToast(`${cleanName} was added to the exam schedule.`);
  }

  function completeExam(examName: string) {
    setExams((current) => current.map((exam) => exam.name === examName ? { ...exam, status: "Completed" } : exam));
    onToast(`${examName} marked completed.`);
  }

  return (
    <>
      <WorkspaceHeader kicker="ACADEMIC PLANNING" title="Examinations" description="Schedule assessments and track what is coming up." actions={<button type="button" className="button button-primary" onClick={() => setIsAdding(true)}><Icon name="plus" size={17} /> Schedule exam</button>} />
      <WorkspaceSummary items={[
        { label: "Scheduled", value: String(scheduled), note: "Upcoming assessments", icon: "calendar", tone: "icon-lilac" },
        { label: "Completed", value: String(exams.length - scheduled), note: "Assessments finished", icon: "check", tone: "icon-mint" },
        { label: "Subjects", value: String(new Set(exams.map((exam) => exam.subject)).size), note: "Across grade levels", icon: "clipboard", tone: "icon-blue" },
      ]} />
      <section className="panel data-panel">
        <div className="panel-heading data-panel-heading"><div><h2>Exam schedule <span className="directory-count">{exams.length}</span></h2><p>Upcoming and completed assessments</p></div><span className="directory-updated"><i /> Schedule updated</span></div>
        <div className="table-scroll"><table><thead><tr><th>EXAM</th><th>SUBJECT</th><th>GRADE</th><th>DATE &amp; TIME</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
          {filtered.map((exam) => <tr key={`${exam.name}-${exam.date}`}><td><strong className="table-primary">{exam.name}</strong></td><td>{exam.subject}</td><td>{exam.grade}</td><td>{new Date(`${exam.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {exam.time}</td><td><span className={`status-pill ${exam.status === "Completed" ? "status-active" : "status-pending"}`}><i />{exam.status}</span></td><td>{exam.status === "Scheduled" ? <button type="button" className="table-action" onClick={() => completeExam(exam.name)}>Mark complete</button> : <span className="muted-action">Finished</span>}</td></tr>)}
          {filtered.length === 0 && <tr><td className="empty-row" colSpan={6}>No exams match “{search}”.</td></tr>}
        </tbody></table></div>
        <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{exams.length}</strong> exams</span><span>School year 2026–27</span></div>
      </section>
      {isAdding && <WorkspaceDialog title="Schedule an exam" description="Add an assessment to the school calendar." onClose={() => setIsAdding(false)}><form onSubmit={addExam}>
        <label className="form-field">Exam name<input required autoFocus value={examName} onChange={(event) => setExamName(event.target.value)} placeholder="e.g. End-of-term assessment" /></label>
        <div className="form-row"><label className="form-field">Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}><option>Mathematics</option><option>Science</option><option>English</option><option>History</option></select></label><label className="form-field">Grade<select value={grade} onChange={(event) => setGrade(event.target.value)}><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select></label></div>
        <label className="form-field">Exam date<input type="date" required value={examDate} onChange={(event) => setExamDate(event.target.value)} /></label>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setIsAdding(false)}>Cancel</button><button type="submit" className="button button-primary"><Icon name="calendar" size={16} /> Schedule exam</button></div>
      </form></WorkspaceDialog>}
    </>
  );
}

type FeeRecord = { student: string; grade: string; invoice: string; amount: number; dueDate: string; status: "Paid" | "Pending" | "Overdue" };

const initialFees: FeeRecord[] = [
  { student: "Olivia Rhye", grade: "Grade 10 · A", invoice: "INV-2401", amount: 1250, dueDate: "Dec 05, 2026", status: "Pending" },
  { student: "Phoenix Baker", grade: "Grade 9 · B", invoice: "INV-2402", amount: 1250, dueDate: "Nov 25, 2026", status: "Overdue" },
  { student: "Lana Steiner", grade: "Grade 11 · A", invoice: "INV-2403", amount: 1450, dueDate: "Dec 10, 2026", status: "Paid" },
  { student: "Demi Wilkinson", grade: "Grade 8 · C", invoice: "INV-2404", amount: 1150, dueDate: "Dec 10, 2026", status: "Pending" },
  { student: "Candice Wu", grade: "Grade 10 · B", invoice: "INV-2405", amount: 1250, dueDate: "Nov 20, 2026", status: "Paid" },
];

function FeesWorkspace({ search, onToast }: { search: string; onToast: (message: string) => void }) {
  const [fees, setFees] = useState(initialFees);
  const [filter, setFilter] = useState("All invoices");
  const filtered = fees.filter((fee) => [fee.student, fee.grade, fee.invoice, fee.status].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())) && (filter === "All invoices" || fee.status === filter));
  const paid = fees.filter((fee) => fee.status === "Paid").reduce((total, fee) => total + fee.amount, 0);
  const outstanding = fees.filter((fee) => fee.status !== "Paid").reduce((total, fee) => total + fee.amount, 0);
  const overdue = fees.filter((fee) => fee.status === "Overdue").length;
  const currency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

  function markPaid(invoice: string) {
    const fee = fees.find((item) => item.invoice === invoice);
    setFees((current) => current.map((item) => item.invoice === invoice ? { ...item, status: "Paid" } : item));
    if (fee) onToast(`Payment of ${currency(fee.amount)} received for ${fee.student}.`);
  }

  return (
    <>
      <WorkspaceHeader kicker="FINANCE & BILLING" title="Fee management" description="Track tuition invoices and record student payments." />
      <WorkspaceSummary items={[
        { label: "Collected", value: currency(paid), note: "Payments received", icon: "check", tone: "icon-mint" },
        { label: "Outstanding", value: currency(outstanding), note: "Awaiting payment", icon: "wallet", tone: "icon-peach" },
        { label: "Overdue invoices", value: String(overdue), note: "Follow-up required", icon: "clock", tone: "icon-lilac" },
      ]} />
      <section className="panel data-panel">
        <div className="panel-heading data-panel-heading"><div><h2>Student invoices <span className="directory-count">{filtered.length}</span></h2><p>Payment status and due dates</p></div><label className="select-field-label">Filter<select aria-label="Filter invoices" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All invoices</option><option>Paid</option><option>Pending</option><option>Overdue</option></select></label></div>
        <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>INVOICE</th><th>GRADE</th><th>AMOUNT</th><th>DUE DATE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
          {filtered.map((fee) => <tr key={fee.invoice}><td><strong className="table-primary">{fee.student}</strong></td><td className="id-cell">{fee.invoice}</td><td>{fee.grade}</td><td className="amount-cell">{currency(fee.amount)}</td><td>{fee.dueDate}</td><td><span className={`status-pill ${fee.status === "Paid" ? "status-active" : fee.status === "Overdue" ? "status-overdue" : "status-pending"}`}><i />{fee.status}</span></td><td>{fee.status !== "Paid" ? <button type="button" className="table-action" onClick={() => markPaid(fee.invoice)}>Record payment</button> : <span className="muted-action">Receipt ready</span>}</td></tr>)}
          {filtered.length === 0 && <tr><td className="empty-row" colSpan={7}>No invoices match your search and filter.</td></tr>}
        </tbody></table></div>
        <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{fees.length}</strong> invoices</span><span>Currency: USD</span></div>
      </section>
    </>
  );
}

type SchoolMessage = { id: string; sender: string; initials: string; subject: string; preview: string; body: string; time: string; unread: boolean; color: string };

const initialMessages: SchoolMessage[] = [
  { id: "MSG-001", sender: "Emma Wilson", initials: "EW", subject: "Question about the field trip", preview: "Could you please confirm what students need to bring?", body: "Hello, I wanted to check what the students should bring for Friday’s science museum field trip. Should they pack lunch, or will lunch be provided? Thank you!", time: "9:42 AM", unread: true, color: "peach" },
  { id: "MSG-002", sender: "James Rivera", initials: "JR", subject: "Grade 8 homework update", preview: "Sharing the updated assignment schedule for next week.", body: "Hi Sarah, I’ve uploaded the revised assignment schedule for Grade 8. Please let me know if you would like any changes before it goes to families.", time: "8:15 AM", unread: true, color: "blue" },
  { id: "MSG-003", sender: "Ava Thompson", initials: "AT", subject: "Math department meeting", preview: "Can we move Thursday’s department meeting to 3 PM?", body: "Would it be possible to move the Thursday mathematics department meeting to 3 PM? This gives us enough time after the last class.", time: "Yesterday", unread: false, color: "lavender" },
  { id: "MSG-004", sender: "Northwood Office", initials: "NO", subject: "Weekly school bulletin", preview: "The updated bulletin is ready for review.", body: "The weekly school bulletin is ready for your review. It includes next week’s calendar, reminders for families, and the latest campus announcements.", time: "Yesterday", unread: false, color: "mint" },
];

function MessagesWorkspace({ search, onToast, onUnreadCount }: { search: string; onToast: (message: string) => void; onUnreadCount: (count: number) => void }) {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState("MSG-001");
  const [isComposing, setIsComposing] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [reply, setReply] = useState("");
  const filtered = messages.filter((message) => [message.sender, message.subject, message.preview].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())));
  const selected = filtered.find((message) => message.id === selectedId) ?? filtered[0];
  const unreadCount = messages.filter((message) => message.unread).length;

  function openMessage(message: SchoolMessage) {
    setSelectedId(message.id);
    setMessages((current) => current.map((item) => item.id === message.id ? { ...item, unread: false } : item));
    if (message.unread) onUnreadCount(Math.max(0, unreadCount - 1));
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanRecipient = recipient.trim();
    const cleanSubject = subject.trim();
    const cleanBody = body.trim();
    if (!cleanRecipient || !cleanSubject || !cleanBody) return;
    const message: SchoolMessage = { id: `MSG-${Date.now()}`, sender: cleanRecipient, initials: cleanRecipient.split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join(""), subject: cleanSubject, preview: cleanBody, body: cleanBody, time: "Just now", unread: false, color: "lavender" };
    setMessages((current) => [message, ...current]);
    setSelectedId(message.id);
    setRecipient("");
    setSubject("");
    setBody("");
    setIsComposing(false);
    onToast("Your message was added to the sent messages.");
  }

  function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || !reply.trim()) return;
    setMessages((current) => current.map((message) => message.id === selected.id ? { ...message, body: `${message.body}\n\nYou replied:\n${reply.trim()}`, preview: `You: ${reply.trim()}`, time: "Just now" } : message));
    setReply("");
    onToast("Your reply was sent.");
  }

  return (
    <>
      <WorkspaceHeader kicker="SCHOOL COMMUNICATIONS" title="Messages" description="Read and respond to your school community." actions={<button type="button" className="button button-primary" onClick={() => setIsComposing(true)}><Icon name="plus" size={17} /> Compose message</button>} />
      <div className="messages-workspace">
        <section className="panel inbox-panel">
          <div className="inbox-heading"><div><h2>Inbox <span className="directory-count">{unreadCount}</span></h2><p>{messages.length} conversations</p></div><button type="button" className="text-button" onClick={() => { setMessages((current) => current.map((message) => ({ ...message, unread: false }))); onUnreadCount(0); }}>Mark all read</button></div>
          <div className="message-list">{filtered.map((message) => <button type="button" key={message.id} className={`message-card ${selected?.id === message.id ? "message-selected" : ""} ${message.unread ? "message-unread" : ""}`} onClick={() => openMessage(message)}>
            <span className={`student-avatar avatar-${message.color}`}>{message.initials}</span><span className="message-card-copy"><span><strong>{message.sender}</strong><small>{message.time}</small></span><b>{message.subject}</b><span>{message.preview}</span></span>{message.unread && <i className="unread-dot" />}
          </button>)}
          {filtered.length === 0 && <p className="inbox-empty">No messages match “{search}”.</p>}</div>
        </section>
        <section className="panel message-detail">
          {selected ? <>
            <div className="message-detail-heading"><div><span className={`student-avatar avatar-${selected.color}`}>{selected.initials}</span><div><h2>{selected.subject}</h2><p>From <strong>{selected.sender}</strong> · {selected.time}</p></div></div><span className="message-id">{selected.id}</span></div>
            <div className="message-body">{selected.body}</div>
            <div className="message-reply-context"><Icon name="message" size={16} /><span>Reply to {selected.sender}</span></div>
            <form className="reply-form" onSubmit={sendReply}><textarea aria-label="Write a reply" value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Write your reply..." required /><div><span>Replies are sent from Sarah Chen</span><button type="submit" className="button button-primary">Send reply <Icon name="arrow" size={14} /></button></div></form>
          </> : <div className="inbox-empty detail-empty">Select a message to read the conversation.</div>}
        </section>
      </div>
      {isComposing && <WorkspaceDialog title="Compose a message" description="Write to a family, teacher, or school contact." onClose={() => setIsComposing(false)}><form onSubmit={sendMessage}>
        <label className="form-field">To<input required autoFocus value={recipient} onChange={(event) => setRecipient(event.target.value)} placeholder="Name or email address" /></label>
        <label className="form-field">Subject<input required value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Message subject" /></label>
        <label className="form-field">Message<textarea className="compose-textarea" required value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write your message..." /></label>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setIsComposing(false)}>Cancel</button><button type="submit" className="button button-primary"><Icon name="arrow" size={15} /> Send message</button></div>
      </form></WorkspaceDialog>}
    </>
  );
}

export default function Home() {
  const [activePage, setActivePage] = useState("Overview");
  const [unreadMessages, setUnreadMessages] = useState(() => initialMessages.filter((message) => message.unread).length);
  const [period, setPeriod] = useState("This week");
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState(initialStudents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentGrade, setNewStudentGrade] = useState("Grade 9 · A");
  const [toast, setToast] = useState("");

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students.filter((student) =>
      [student.name, student.id, student.grade, student.email].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [search, students]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3500);
  }

  function addStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newStudentName.trim();
    if (!name) return;
    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
    const id = `STU-2024-${String(students.length + 1).padStart(3, "0")}`;
    setStudents((current) => [
      { name, initials, color: "mint", id, grade: newStudentGrade, email: `${name.toLowerCase().replace(/\s+/g, ".")}@school.edu`, attendance: "—", status: "Pending" },
      ...current,
    ]);
    setNewStudentName("");
    setIsModalOpen(false);
    setActivePage("Students");
    setToast(`${name} was added to the student directory.`);
    window.setTimeout(() => setToast(""), 3500);
  }

  function exportStudents() {
    const rows = [["Name", "Student ID", "Grade", "Email", "Attendance", "Status"], ...filteredStudents.map((student) => [student.name, student.id, student.grade, student.email, student.attendance, student.status])];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "edumanage-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActivePage("Overview")} aria-label="EduManage home">
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span className="brand-name">edu<span>manage</span></span>
        </a>

        <div className="school-switcher">
          <div className="school-avatar">N</div>
          <div className="school-copy"><strong>Northwood Academy</strong><span>School workspace</span></div>
          <Icon name="chevron" size={15} />
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <div key={item.label}>
              {item.section && <p className="nav-section">{item.section}</p>}
              <button
                type="button"
                className={`nav-link ${activePage === item.label ? "active" : ""}`}
                onClick={() => setActivePage(item.label)}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
                {item.label === "Messages" && unreadMessages > 0 && <span className="nav-count">{unreadMessages}</span>}
              </button>
              {index === 0 && <div className="nav-spacer" />}
            </div>
          ))}
          <div className="nav-spacer" />
          <p className="nav-section">Workspace</p>
          <button type="button" className={`nav-link ${activePage === "Settings" ? "active" : ""}`} onClick={() => setActivePage("Settings")}>
            <Icon name="settings" size={18} /><span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><Icon name="sparkles" size={17} /></div>
            <strong>Need a hand?</strong>
            <p>Our support team is always happy to help.</p>
            <button type="button" onClick={() => setToast("Our support team will be in touch soon.")}>Visit help center <Icon name="arrow" size={13} /></button>
          </div>
          <button type="button" className="profile-button">
            <div className="profile-avatar">SC</div>
            <div className="profile-copy"><strong>Sarah Chen</strong><span>School administrator</span></div>
            <Icon name="more" size={18} />
          </button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="breadcrumbs"><span>Northwood Academy</span><Icon name="chevron" size={14} /><strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Icon name="search" size={17} />
              <input aria-label={`Search ${activePage.toLowerCase()}`} placeholder={`Search ${activePage === "Overview" ? "students" : activePage.toLowerCase()}...`} value={search} onChange={(event) => setSearch(event.target.value)} />
              <kbd>⌘ K</kbd>
            </label>
            <button type="button" className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast("You’re all caught up on notifications.")}>
              <Icon name="bell" size={18} /><span />
            </button>
            <div className="profile-avatar top-avatar">SC</div>
          </div>
        </header>

        <div className="page-content">
          <div hidden={activePage !== "Teachers"}><TeachersWorkspace search={search} onToast={notify} /></div>
          <div hidden={activePage !== "Attendance"}><AttendanceWorkspace search={search} students={students} onToast={notify} /></div>
          <div hidden={activePage !== "Examinations"}><ExaminationsWorkspace search={search} onToast={notify} /></div>
          <div hidden={activePage !== "Fees"}><FeesWorkspace search={search} onToast={notify} /></div>
          <div hidden={activePage !== "Messages"}><MessagesWorkspace search={search} onToast={notify} onUnreadCount={setUnreadMessages} /></div>
          {activePage === "Overview" ? (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">TUESDAY, DECEMBER 1, 2026</p>
                  <h1>Good morning, Sarah <span className="wave">✦</span></h1>
                  <p className="welcome-subtitle">Here&apos;s what&apos;s happening at your school today.</p>
                </div>
                <div className="welcome-actions">
                  <button type="button" className="button button-secondary" onClick={exportStudents}><Icon name="download" size={16} /> Export report</button>
                  <button type="button" className="button button-primary" onClick={() => setIsModalOpen(true)}><Icon name="plus" size={17} /> Add student</button>
                </div>
              </section>

              <section className="stats-grid" aria-label="School statistics">
                <article className="stat-card">
                  <div className="stat-top"><span className="stat-icon icon-lilac"><Icon name="users" size={18} /></span><span className="stat-trend">↗ 8.2%</span></div>
                  <p className="stat-label">Total students</p><div className="stat-value">2,458</div><p className="stat-note">vs. last semester</p>
                  <div className="mini-bars" aria-hidden="true">{[26, 42, 34, 54, 45, 70, 56, 76, 62, 88, 72, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span className="stat-icon icon-mint"><Icon name="graduation" size={18} /></span><span className="stat-trend">↗ 2.4%</span></div>
                  <p className="stat-label">Teaching staff</p><div className="stat-value">184</div><p className="stat-note">across 12 departments</p>
                  <div className="mini-bars mini-bars-green" aria-hidden="true">{[48, 34, 59, 44, 71, 52, 66, 81, 60, 92, 75, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span className="stat-icon icon-blue"><Icon name="calendar" size={18} /></span><span className="stat-trend">↗ 1.6%</span></div>
                  <p className="stat-label">Attendance rate</p><div className="stat-value">94.8<span className="stat-unit">%</span></div><p className="stat-note">This week <span className="note-dot">·</span> 2,330 present</p>
                  <div className="mini-bars mini-bars-blue" aria-hidden="true">{[30, 50, 40, 63, 54, 70, 61, 82, 72, 94, 80, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span className="stat-icon icon-peach"><Icon name="wallet" size={18} /></span><span className="stat-trend trend-neutral">This term</span></div>
                  <p className="stat-label">Fee collection</p><div className="stat-value">$84,250</div><p className="stat-note">of $102,000 collected</p>
                  <div className="progress-track"><span style={{ width: "82.5%" }} /></div><p className="progress-caption">82.5% <span>of target</span></p>
                </article>
              </section>

              <section className="middle-grid">
                <article className="panel attendance-panel">
                  <div className="panel-heading">
                    <div><h2>Attendance overview</h2><p>Daily student attendance across the school</p></div>
                    <button className="select-button" type="button" onClick={() => setPeriod(period === "This week" ? "Last week" : "This week")}>{period}<Icon name="chevron" size={14} /></button>
                  </div>
                  <div className="chart-legend"><span><i className="legend-dot present" /> Present</span><span><i className="legend-dot absent" /> Absent</span></div>
                  <div className="chart-area">
                    <div className="chart-y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
                    <div className="chart-content">
                      <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
                      <div className="chart-bars">
                        {chartData.map((item) => <div className="chart-column" key={item.day}><div className="chart-bar-stack"><span className="bar-absent" style={{ height: `${100 - item.value}%` }} /><span className="bar-present" style={{ height: `${item.value}%` }} /></div><span className="chart-day">{item.day}</span></div>)}
                      </div>
                    </div>
                  </div>
                </article>

                <article className="panel events-panel">
                  <div className="panel-heading"><div><h2>Upcoming events</h2><p>Don&apos;t miss what&apos;s coming up</p></div><button type="button" className="text-button" onClick={() => setActivePage("Examinations")}>View calendar <Icon name="arrow" size={14} /></button></div>
                  <div className="events-list">
                    {events.map((event) => <div className="event-row" key={event.title}><div className={`event-date ${event.color}`}><strong>{event.day}</strong><span>{event.month}</span></div><div className="event-copy"><strong>{event.title}</strong><span><Icon name="clock" size={13} /> {event.detail}</span></div><button className="event-more" type="button" aria-label={`More options for ${event.title}`}><Icon name="more" size={18} /></button></div>)}
                  </div>
                  <button type="button" className="add-event-button" onClick={() => setToast("Event creation is ready to connect to your school calendar.")}><Icon name="plus" size={15} /> Add new event</button>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel students-panel">
                  <div className="panel-heading students-heading">
                    <div><h2>Recent students</h2><p>A quick look at your student directory</p></div>
                    <button type="button" className="text-button" onClick={() => setActivePage("Students")}>View all students <Icon name="arrow" size={14} /></button>
                  </div>
                  <div className="table-scroll">
                    <table>
                      <thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>GRADE</th><th>ATTENDANCE</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
                      <tbody>
                        {filteredStudents.slice(0, 5).map((student) => <tr key={student.id}>
                          <td><div className="student-name-cell"><span className={`student-avatar avatar-${student.color}`}>{student.initials}</span><span><strong>{student.name}</strong><small>{student.email}</small></span></div></td>
                          <td className="id-cell">{student.id}</td><td>{student.grade}</td><td><span className="attendance-value">{student.attendance}</span></td>
                          <td><span className={`status-pill ${student.status === "Active" ? "status-active" : "status-pending"}`}><i />{student.status}</span></td>
                          <td><button className="row-more" type="button" aria-label={`More options for ${student.name}`}><Icon name="more" size={17} /></button></td>
                        </tr>)}
                        {filteredStudents.length === 0 && <tr><td className="empty-row" colSpan={6}>No students match “{search}”. Try another search.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                  <div className="table-footer"><span>Showing <strong>{Math.min(filteredStudents.length, 5)}</strong> of <strong>{filteredStudents.length}</strong> students</span><button type="button" onClick={() => setActivePage("Students")}>See student directory <Icon name="chevron" size={14} /></button></div>
                </article>

                <article className="panel activity-panel">
                  <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates from your school</p></div><button type="button" className="icon-button subtle-button" aria-label="More activity options"><Icon name="more" size={18} /></button></div>
                  <div className="activity-list">
                    <div className="activity-item"><span className="activity-icon activity-lilac"><Icon name="users" size={16} /></span><div><p><strong>12 new students</strong> enrolled in Grade 9</p><span>Today, 9:42 AM</span></div></div>
                    <div className="activity-item"><span className="activity-icon activity-green"><Icon name="check" size={16} /></span><div><p>Attendance marked for <strong>Grade 10-A</strong></p><span>Today, 9:18 AM</span></div></div>
                    <div className="activity-item"><span className="activity-icon activity-orange"><Icon name="wallet" size={15} /></span><div><p>Fee payment received from <strong>Emma Wilson</strong></p><span>Today, 8:56 AM</span></div></div>
                    <div className="activity-item"><span className="activity-icon activity-blue"><Icon name="clipboard" size={15} /></span><div><p><strong>Mid-term results</strong> are ready to review</p><span>Yesterday, 4:30 PM</span></div></div>
                  </div>
                  <button type="button" className="activity-link" onClick={() => setToast("You’re viewing the latest school activity.")}>View all activity <Icon name="arrow" size={14} /></button>
                </article>
              </section>
            </>
          ) : activePage === "Students" ? (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">ACADEMIC RECORDS</p>
                  <h1>Student directory</h1>
                  <p className="welcome-subtitle">Manage student profiles, enrollment, and academic records.</p>
                </div>
                <div className="welcome-actions">
                  <button type="button" className="button button-secondary" onClick={exportStudents}><Icon name="download" size={16} /> Export report</button>
                  <button type="button" className="button button-primary" onClick={() => setIsModalOpen(true)}><Icon name="plus" size={17} /> Add student</button>
                </div>
              </section>
              <section className="panel students-panel directory-panel">
                <div className="panel-heading students-heading">
                  <div><h2>All students <span className="directory-count">{students.length}</span></h2><p>Student profiles and current attendance</p></div>
                  <span className="directory-updated"><i /> Directory up to date</span>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>GRADE</th><th>ATTENDANCE</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
                    <tbody>
                      {filteredStudents.map((student) => <tr key={student.id}>
                        <td><div className="student-name-cell"><span className={`student-avatar avatar-${student.color}`}>{student.initials}</span><span><strong>{student.name}</strong><small>{student.email}</small></span></div></td>
                        <td className="id-cell">{student.id}</td><td>{student.grade}</td><td><span className="attendance-value">{student.attendance}</span></td>
                        <td><span className={`status-pill ${student.status === "Active" ? "status-active" : "status-pending"}`}><i />{student.status}</span></td>
                        <td><button className="row-more" type="button" aria-label={`More options for ${student.name}`}><Icon name="more" size={17} /></button></td>
                      </tr>)}
                      {filteredStudents.length === 0 && <tr><td className="empty-row" colSpan={6}>No students match “{search}”. Try another search.</td></tr>}
                    </tbody>
                  </table>
                </div>
                <div className="table-footer"><span>Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students</span><button type="button" onClick={exportStudents}><Icon name="download" size={13} /> Export directory</button></div>
              </section>
            </>
          ) : activePage === "Teachers" || activePage === "Attendance" || activePage === "Examinations" || activePage === "Fees" || activePage === "Messages" ? (
            null
          ) : (
            <section className="section-placeholder">
              <div className="placeholder-icon"><Icon name={navigation.find((item) => item.label === activePage)?.icon ?? "settings"} size={24} /></div>
              <p className="eyebrow">NORTHWOOD ACADEMY</p>
              <h1>{activePage}</h1>
              <p>{pageDescriptions[activePage] ?? pageDescriptions.Settings}</p>
              <div className="placeholder-card">
                <span className="stat-icon icon-lilac"><Icon name="sparkles" size={18} /></span>
                <div><strong>Your {activePage.toLowerCase()} workspace is ready</strong><span>Use the overview to see the latest school-wide updates, or add a student to get started.</span></div>
                <button type="button" className="button button-secondary" onClick={() => setActivePage("Overview")}>Back to overview</button>
              </div>
            </section>
          )}
        </div>
      </section>

      {isModalOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsModalOpen(false); }}>
        <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-heading"><div><span className="stat-icon icon-lilac"><Icon name="users" size={18} /></span><h2 id="modal-title">Add a student</h2><p>Add a new student to your school directory.</p></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={() => setIsModalOpen(false)}><Icon name="close" size={18} /></button></div>
          <form onSubmit={addStudent}>
            <label className="form-field">Student name<input autoFocus required value={newStudentName} onChange={(event) => setNewStudentName(event.target.value)} placeholder="e.g. Alex Morgan" /></label>
            <label className="form-field">Grade<select value={newStudentGrade} onChange={(event) => setNewStudentGrade(event.target.value)}><option>Grade 8 · A</option><option>Grade 9 · A</option><option>Grade 9 · B</option><option>Grade 10 · A</option><option>Grade 10 · B</option><option>Grade 11 · A</option><option>Grade 12 · A</option></select></label>
            <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button><button type="submit" className="button button-primary"><Icon name="plus" size={16} /> Add student</button></div>
          </form>
        </section>
      </div>}

      {toast && <div className="toast-message" role="status"><span><Icon name="check" size={16} /></span>{toast}<button type="button" aria-label="Dismiss notification" onClick={() => setToast("")}><Icon name="close" size={15} /></button></div>}
    </main>
  );
}
