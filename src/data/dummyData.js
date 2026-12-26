export const BRAND_INFO = {
  brand: 'Dev Crew',
  subtitle: 'A Multi-Agent AI Framework for Automated SDLC',
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', footerTitle: 'Project dashboard' },
  { id: 'new-project', label: 'New project', footerTitle: 'Submitting a project idea' },
  { id: 'orchestrator', label: 'Orchestrator', footerTitle: 'Main Orchestrator Agent' },
  { id: 'requirements', label: 'Requirements', footerTitle: 'Requirements Agent' },
  { id: 'architect', label: 'Architect', footerTitle: 'Architect Agent' },
  { id: 'development', label: 'Development', footerTitle: 'Development Agent' },
  { id: 'qa', label: 'Quality assurance', footerTitle: 'Quality Assurance Agent' },
  { id: 'deliverables', label: 'Deliverables', footerTitle: 'Final deliverables' },
  { id: 'tech-stack', label: 'Technology stack', footerTitle: 'Technology stack' },
];

export const DASHBOARD_AGENTS = [
  {
    id: 'orchestrator',
    name: 'Orchestrator',
    description: 'Coordinates the workflow',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.12)',
    stepIndex: 0,
    route: 'orchestrator',
  },
  {
    id: 'requirements',
    name: 'Requirements',
    description: 'Requirements and SRS',
    accent: '#3b82f6',
    accentSoft: 'rgba(59, 130, 246, 0.12)',
    stepIndex: 1,
    route: 'requirements',
  },
  {
    id: 'architect',
    name: 'Architect',
    description: 'Design and UML',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.12)',
    stepIndex: 2,
    route: 'architect',
  },
  {
    id: 'development',
    name: 'Development',
    description: 'Structure and code preview',
    accent: '#ec4899',
    accentSoft: 'rgba(236, 72, 153, 0.12)',
    stepIndex: 3,
    route: 'development',
  },
  {
    id: 'qa',
    name: 'Quality Assurance',
    description: 'Tests and review',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.12)',
    stepIndex: 4,
    route: 'qa',
  },
];

export const WORKFLOW_PROGRESS_STEPS = [
  { id: 'idea', label: 'Idea' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'development', label: 'Development' },
  { id: 'quality', label: 'Quality' },
  { id: 'deliverables', label: 'Deliverables' },
];

export const GENERATED_DOCS_TILES = [
  { id: 'srs', label: 'SRS document', route: 'requirements', docId: 'srs' },
  { id: 'architecture', label: 'Architecture', route: 'architect', docId: 'architecture' },
  { id: 'tests', label: 'Test cases', route: 'qa', docId: 'tests' },
  { id: 'report', label: 'Final report', route: 'deliverables', docId: 'final-doc' },
];

export const PROJECT_TYPES = [
  'Web Application',
  'Management System',
  'REST API Service',
  'Academic Portal',
];

export const LANGUAGE_PRESETS = {
  English: {
    label: 'English',
    projectName: 'Smart Library Management System',
    description:
      'A web application where students can search books, and librarians can issue and return them, track due dates and manage library inventory.',
    projectType: 'Web Application',
    dir: 'ltr',
  },
  'Urdu (اردو)': {
    label: 'Urdu (اردو)',
    projectName: 'Smart Library Management System',
    description:
      'مجھے لائبریری کے لیے ایک ویب ایپلیکیشن چاہیے جہاں طلبہ کتابیں تلاش کر سکیں اور لائبریرین کتابیں ایشو اور واپس لے سکیں اور مقررہ تاریخوں کا ریکارڈ رکھ سکیں۔',
    projectType: 'Web Application',
    dir: 'rtl',
  },
  'Roman Urdu': {
    label: 'Roman Urdu',
    projectName: 'Smart Library Management System',
    description:
      'Mujhe library ke liye aik system chahiye jahan students books search aur issue karwa sakein, aur librarians due dates aur return records manage kar sakein.',
    projectType: 'Web Application',
    dir: 'ltr',
  },
};

export const ORCHESTRATOR_STEPS = [
  {
    step: 0,
    activeNode: 'input',
    subtitle: 'Step 0: User idea received and queued for the Main Orchestrator.',
    progress: 14,
  },
  {
    step: 1,
    activeNode: 'requirements',
    subtitle: 'Step 1: the Requirements Agent analyses the idea and drafts the SRS.',
    progress: 34,
  },
  {
    step: 2,
    activeNode: 'architect',
    subtitle: 'Step 2: the Architect Agent designs the database schema and UML diagrams.',
    progress: 54,
  },
  {
    step: 3,
    activeNode: 'development',
    subtitle: 'Step 3: the Development Agent prepares a code preview.',
    progress: 72,
  },
  {
    step: 4,
    activeNode: 'qa',
    subtitle: 'Step 4: the QA Agent reviews outputs, runs test checks, and flags issues.',
    progress: 88,
  },
  {
    step: 5,
    activeNode: 'deliverables',
    subtitle: 'Step 5: Final deliverables and previews are compiled for team review.',
    progress: 100,
  },
];

export const REQUIREMENTS_DATA = {
  analysis: [
    { label: 'Domain', value: 'Education' },
    { label: 'Users', value: 'Student, Librarian, Admin' },
    { label: 'Goal', value: 'Manage books and loans' },
    { label: 'Modules', value: 'Accounts, Catalogue, Loans' },
  ],
  functional: [
    {
      id: 'FR-01',
      text: 'User authentication and role-based dashboard access for Students, Librarians, and Admins',
    },
    {
      id: 'FR-02',
      text: 'Search and filter library book catalogue by title, author, or copy availability',
    },
    {
      id: 'FR-03',
      text: 'Issue books to students after validating available copies and recording due dates',
    },
    {
      id: 'FR-04',
      text: 'Record book returns and automatically increment available catalogue inventory',
    },
    {
      id: 'FR-05',
      text: 'Add, update, and remove book entries with non-negative copy validation',
    },
    {
      id: 'FR-06',
      text: 'View active student loans, due date alerts, and borrowing history',
    },
  ],
  nonFunctional: [
    { id: 'NFR-01', text: 'Role-based access control' },
    { id: 'NFR-02', text: 'Simple, responsive interface' },
    { id: 'NFR-03', text: 'Passwords handled securely' },
    { id: 'NFR-04', text: 'Clear error messages' },
    { id: 'NFR-05', text: 'Maintainable modular design' },
  ],
  srsSections: [
    {
      heading: '1. Introduction & Purpose',
      body: 'This Software Requirements Specification (SRS) defines functional and non-functional requirements for the Smart Library Management System. It supports multilingual requirement capture (English, Urdu, and Roman Urdu) translated into structured engineering artifacts.',
    },
    {
      heading: '2. Scope & Target Users',
      body: 'The platform enables Students to search catalogue titles and monitor loan status, Librarians to issue and return books with due date tracking, and Administrators to oversee user roles and catalogue health across three modular subsystems: Accounts, Catalogue, and Loans.',
    },
    {
      heading: '3. Core Constraints & Security',
      body: 'Protected endpoints enforce role verification (Librarian/Admin for catalogue edits and loan issuance). Passwords are salted and hashed before persistence, and all API validation errors return human-readable HTTP status messages.',
    },
    {
      heading: '4. Verification Mapping',
      body: 'Each functional requirement (FR-01 through FR-06) maps directly to automated Pytest verification cases reviewed by the Quality Assurance Agent before final deliverable compilation.',
    },
  ],
};

export const ARCHITECT_DATA = {
  technicalDesign: [
    'Layered web architecture',
    'REST API between client and server',
    'Firestore collections for data',
    'Role checks on protected actions',
    'Modules: accounts, catalogue, loans',
    'Diagrams: use case, class, sequence',
  ],
  entities: {
    users: {
      name: 'users',
      fields: [
        { name: 'userId', type: 'string (PK)', isKey: true },
        { name: 'name', type: 'string' },
        { name: 'email', type: 'string (unique)' },
        { name: 'role', type: 'student | librarian | admin' },
      ],
    },
    books: {
      name: 'books',
      fields: [
        { name: 'bookId', type: 'string (PK)', isKey: true },
        { name: 'title', type: 'string' },
        { name: 'author', type: 'string' },
        { name: 'copies', type: 'integer >= 0' },
      ],
    },
    loans: {
      name: 'loans',
      fields: [
        { name: 'loanId', type: 'string (PK)', isKey: true },
        { name: 'userId → users', type: 'string (FK)', isFk: true, target: 'users' },
        { name: 'bookId → books', type: 'string (FK)', isFk: true, target: 'books' },
        { name: 'dueDate', type: 'ISO date' },
      ],
    },
  },
};

export const CODE_FILES = {
  'app/main.py': {
    name: 'main.py',
    language: 'python',
    notes: [
      'Entry point mounts modular FastAPI routers',
      'CORS middleware enables frontend preview integration',
    ],
    content: `# Preview only: suggested template
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import books, loans

app = FastAPI(title="Smart Library Management System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(books.router)
app.include_router(loans.router)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "smart-library"}`,
  },
  'app/routes/books.py': {
    name: 'books.py',
    language: 'python',
    notes: [
      'Folder structure follows the architecture',
      'Routes, models and services are separated',
    ],
    content: `# Preview only: suggested template
from fastapi import APIRouter, HTTPException
from app.models.book import Book
from app.services import book_service

router = APIRouter(prefix="/books")

@router.get("/")
def search_books(title: str = ""):
    return book_service.search(title)

@router.post("/")
def add_book(book: Book):
    if book.copies < 0:
        raise HTTPException(400, "Invalid copies")
    return book_service.create(book)`,
  },
  'app/routes/loans.py': {
    name: 'loans.py',
    language: 'python',
    notes: [
      'Handles book issuance and return endpoints',
      'Linked to FR-03 availability check in QA review',
    ],
    content: `# Preview only: suggested template
from fastapi import APIRouter, HTTPException
from app.services import book_service

router = APIRouter(prefix="/loans")

@router.post("/issue")
def issue_book(user_id: str, book_id: str, due_date: str):
    book = book_service.get_by_id(book_id)
    if not book:
        raise HTTPException(404, "Book not found")
    # Pending QA-01: availability check before issuing
    return book_service.create_loan(user_id, book_id, due_date)

@router.post("/return/{loan_id}")
def return_book(loan_id: str):
    return book_service.mark_returned(loan_id)`,
    patchedContent: `# Preview only: patched after QA-01 correction
from fastapi import APIRouter, HTTPException
from app.services import book_service

router = APIRouter(prefix="/loans")

@router.post("/issue")
def issue_book(user_id: str, book_id: str, due_date: str):
    book = book_service.get_by_id(book_id)
    if not book:
        raise HTTPException(404, "Book not found")
    if book.copies <= 0:
        raise HTTPException(400, "Book is currently unavailable")
    return book_service.create_loan(user_id, book_id, due_date)

@router.post("/return/{loan_id}")
def return_book(loan_id: str):
    return book_service.mark_returned(loan_id)`,
  },
  'app/models/book.py': {
    name: 'book.py',
    language: 'python',
    notes: [
      'Pydantic schema aligns with Firestore books collection',
      'Explicit types enforce validation at API boundary',
    ],
    content: `# Preview only: suggested template
from pydantic import BaseModel, Field

class Book(BaseModel):
    bookId: str = Field(..., description="Unique catalogue ID")
    title: str = Field(..., min_length=1)
    author: str = Field(..., min_length=1)
    copies: int = Field(default=1)`,
  },
  'app/services/book_service.py': {
    name: 'book_service.py',
    language: 'python',
    notes: [
      'Isolates Firestore persistence from FastAPI routes',
      'Supports case-insensitive title search',
    ],
    content: `# Preview only: suggested template
from typing import List
from app.models.book import Book

_books_store: List[Book] = []

def search(title: str = "") -> List[Book]:
    query = title.strip().lower()
    if not query:
        return _books_store
    return [b for b in _books_store if query in b.title.lower()]

def create(book: Book) -> Book:
    _books_store.append(book)
    return book

def get_by_id(book_id: str):
    return next((b for b in _books_store if b.bookId == book_id), None)`,
  },
  'frontend/src/App.jsx': {
    name: 'App.jsx',
    language: 'jsx',
    notes: [
      'React root component fetching /books from FastAPI',
      'Matches NFR-02 simple, responsive interface requirement',
    ],
    content: `// Preview only: suggested React template
import { useState, useEffect } from "react";
import BookCard from "./BookCard";

const API_BASE = "http://localhost:8000";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch(\`\${API_BASE}/books/?title=\${encodeURIComponent(query)}\`)
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, [query]);

  return (
    <main className="catalogue-page">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search books by title..."
      />
      <div className="catalogue-grid">
        {books.map((b) => <BookCard key={b.bookId} book={b} />)}
      </div>
    </main>
  );
}`,
  },
  'frontend/src/BookCard.jsx': {
    name: 'BookCard.jsx',
    language: 'jsx',
    notes: [
      'Reusable React card showing title, author, and copy status',
      'Disables loan trigger cleanly when copies reach zero',
    ],
    content: `// Preview only: suggested React component
export default function BookCard({ book, onIssue }) {
  const available = book.copies > 0;

  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <span>{available ? \`\${book.copies} copies\` : "Unavailable"}</span>
      <button disabled={!available} onClick={() => onIssue(book.bookId)}>
        Issue Book
      </button>
    </article>
  );
}`,
  },
  'frontend/src/index.css': {
    name: 'index.css',
    language: 'css',
    notes: [
      'Responsive grid styling for the React library UI',
      'Clean spacing and neutral light background tokens',
    ],
    content: `/* Preview only: suggested template */
.catalogue-page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px;
}

.catalogue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  margin-top: 20px;
}`,
  },
  'tests/test_books.py': {
    name: 'test_books.py',
    language: 'python',
    notes: [
      'Generated alongside QA test cases TC-01 and TC-02',
      'Uses FastAPI TestClient with Pytest assertions',
    ],
    content: `# Preview only: proposed Pytest suite
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_search_books_by_title():
    response = client.get("/books/?title=Python")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_add_book_negative_copies_rejected():
    payload = {
        "bookId": "B-101",
        "title": "Clean Architecture",
        "author": "Robert C. Martin",
        "copies": -2,
    }
    response = client.post("/books/", json=payload)
    assert response.status_code == 400`,
  },
  'README.md': {
    name: 'README.md',
    language: 'markdown',
    notes: [
      'Summarizes project setup and folder conventions',
      'Included inside the Final Project Documentation bundle',
    ],
    content: `# Smart Library Management System

Generated template structure by **Dev Crew — Development Agent**.

## Modules
- \`app/routes/\` — FastAPI REST endpoints (\`books.py\`, \`loans.py\`)
- \`app/models/\` — Pydantic data models matching Firestore collections
- \`app/services/\` — Business logic and data access abstraction
- \`frontend/\` — Responsive React web client
- \`tests/\` — Proposed Pytest verification suite`,
  },
};

export const EXPLORER_TREE = [
  {
    name: 'smart-library',
    type: 'folder',
    defaultOpen: true,
    children: [
      {
        name: 'app',
        type: 'folder',
        defaultOpen: true,
        children: [
          { name: 'main.py', type: 'file', path: 'app/main.py' },
          {
            name: 'routes',
            type: 'folder',
            defaultOpen: true,
            children: [
              { name: 'books.py', type: 'file', path: 'app/routes/books.py' },
              { name: 'loans.py', type: 'file', path: 'app/routes/loans.py' },
            ],
          },
          {
            name: 'models',
            type: 'folder',
            defaultOpen: true,
            children: [{ name: 'book.py', type: 'file', path: 'app/models/book.py' }],
          },
          {
            name: 'services',
            type: 'folder',
            defaultOpen: true,
            children: [{ name: 'book_service.py', type: 'file', path: 'app/services/book_service.py' }],
          },
        ],
      },
      {
        name: 'frontend',
        type: 'folder',
        defaultOpen: true,
        children: [
          {
            name: 'src',
            type: 'folder',
            defaultOpen: true,
            children: [
              { name: 'App.jsx', type: 'file', path: 'frontend/src/App.jsx' },
              { name: 'BookCard.jsx', type: 'file', path: 'frontend/src/BookCard.jsx' },
              { name: 'index.css', type: 'file', path: 'frontend/src/index.css' },
            ],
          },
        ],
      },
      {
        name: 'tests',
        type: 'folder',
        defaultOpen: true,
        children: [{ name: 'test_books.py', type: 'file', path: 'tests/test_books.py' }],
      },
      { name: 'README.md', type: 'file', path: 'README.md' },
    ],
  },
];

export const QA_DATA = {
  stages: ['Review output', 'Issue found', 'Correction', 'Re-check'],
  testCases: [
    {
      id: 'TC-01',
      name: 'Search book by title',
      expected: 'Matching books listed',
      initialStatus: 'pass',
    },
    {
      id: 'TC-02',
      name: 'Add book with negative copies',
      expected: 'Request rejected',
      initialStatus: 'pass',
    },
    {
      id: 'TC-03',
      name: 'Issue unavailable book',
      expected: 'Clear error message',
      initialStatus: 'issue',
    },
    {
      id: 'TC-04',
      name: 'Log in with wrong password',
      expected: 'Access denied',
      initialStatus: 'pass',
    },
  ],
  codeReview: [
    { text: 'Route and model names are consistent', resolvedText: 'Route and model names are consistent', ok: true },
    { text: 'Input validation present for copies', resolvedText: 'Input validation present for copies', ok: true },
    {
      text: 'Loan rules need an availability check',
      resolvedText: 'Loan availability check added to loans.py (FR-03)',
      ok: false,
    },
  ],
  identifiedIssue: 'QA-01: Requirement FR-03 has no availability check before a book is issued.',
  resolvedIssue:
    'QA-01 Resolved (Attempt 1): Added `if book.copies <= 0: raise HTTPException(400, "Book is currently unavailable")` in `app/routes/loans.py`. All 4 Pytest checks pass.',
};

export const DELIVERABLES_DATA = [
  {
    id: 'srs',
    title: 'SRS Document',
    formats: 'PDF, DOCX',
    badge: 'PDF',
    badgeBg: '#ef4444',
    summary: 'Complete functional (FR-01..FR-06) and non-functional (NFR-01..NFR-05) specification for the Smart Library Management System.',
    previewLines: [
      'Document: Software Requirements Specification (IEEE Style)',
      'Project: Smart Library Management System',
      'Domain: Education | Users: Student, Librarian, Admin',
      'Modules: Accounts, Catalogue, Loans',
      'Requirements Covered: 6 Functional, 5 Non-Functional',
    ],
  },
  {
    id: 'architecture',
    title: 'System Architecture',
    formats: 'PDF',
    badge: 'PDF',
    badgeBg: '#ef4444',
    summary: 'Layered web architecture specification mapping React frontend, FastAPI REST API, service layer, and Firebase Firestore.',
    previewLines: [
      'Pattern: Layered Web Architecture + Modular REST API',
      'Client: Responsive React UI',
      'Server: Python FastAPI (Books & Loans Routers)',
      'Security: Role-based checks on protected Librarian/Admin endpoints',
      'Persistence: Firebase Firestore Document Collections',
    ],
  },
  {
    id: 'uml',
    title: 'UML Diagrams',
    formats: 'PDF',
    badge: 'PDF',
    badgeBg: '#ef4444',
    summary: 'Vector Use Case, Class, and Sequence diagrams modeling Student, Librarian, and Admin library interactions.',
    previewLines: [
      'Included Diagrams:',
      '1. Use Case Diagram — Student, Librarian, Admin actors',
      '2. Class Diagram — User, Book, Loan entities & methods',
      '3. Sequence Diagram — Book availability check & loan issue flow',
    ],
  },
  {
    id: 'database',
    title: 'Database Design',
    formats: 'PDF, DOCX',
    badge: 'DOCX',
    badgeBg: '#2563eb',
    summary: 'Firestore collection definitions, primary/foreign key mappings, and relationship constraints across users, books, and loans.',
    previewLines: [
      'Collection: users { userId, name, email, role }',
      'Collection: books { bookId, title, author, copies }',
      'Collection: loans { loanId, userId -> users, bookId -> books, dueDate }',
      'Constraints: copies >= 0, unique email, valid FK references',
    ],
  },
  {
    id: 'source-code',
    title: 'Source Code Preview',
    formats: 'Code files',
    badge: '</>',
    badgeBg: '#7c3aed',
    summary: 'Structured project template folder (`smart-library/`) containing FastAPI routes, models, services, frontend files, and Pytest templates.',
    previewLines: [
      'smart-library/app/main.py',
      'smart-library/app/routes/books.py & loans.py',
      'smart-library/app/models/book.py',
      'smart-library/app/services/book_service.py',
      'smart-library/frontend/src/ (App.jsx, BookCard.jsx, index.css)',
    ],
  },
  {
    id: 'tests',
    title: 'Test Cases',
    formats: 'DOCX, code files',
    badge: 'PY',
    badgeBg: '#0d9488',
    summary: 'Pytest test matrix covering catalogue search, validation boundaries, loan availability guards, and authentication checks.',
    previewLines: [
      'TC-01: Search book by title -> Matching books listed',
      'TC-02: Add book with negative copies -> Request rejected (400)',
      'TC-03: Issue unavailable book -> Clear error message (FR-03)',
      'TC-04: Log in with wrong password -> Access denied (401)',
    ],
  },
  {
    id: 'final-doc',
    title: 'Final Project Documentation',
    formats: 'PDF, DOCX',
    badge: 'DOCX',
    badgeBg: '#2563eb',
    summary: 'Consolidated FYP engineering package compiling SRS, Architecture, UML, Database Design, Code Templates, and QA Report.',
    previewLines: [
      'Compiled Package: Dev Crew Multi-Agent SDLC Report',
      'Project: Smart Library Management System',
      'Included: SRS, Architecture, UML, Database, Code & QA Tests',
      'Review Status: Ready for final team sign-off',
    ],
  },
];

export const TECH_STACK_ITEMS = [
  { category: 'Frontend', name: 'React', accent: '#06b6d4' },
  { category: 'Backend', name: 'Python with FastAPI', accent: '#3b82f6' },
  { category: 'Database', name: 'Firebase Firestore', accent: '#f59e0b' },
  { category: 'AI integration', name: 'OpenAI API', accent: '#8b5cf6' },
  { category: 'Workflow orchestration', name: 'n8n', accent: '#ec4899' },
  { category: 'Agent logic', name: 'Python', accent: '#10b981' },
  { category: 'Testing', name: 'Pytest', accent: '#14b8a6' },
  { category: 'Code editor', name: 'Visual Studio Code', accent: '#0ea5e9' },
  { category: 'Version control', name: 'Git and GitHub', accent: '#6366f1' },
];
