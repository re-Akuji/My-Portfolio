import expenseTrackerImage from "../../public/images/expense-tracker.jpg";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  year: number;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  features: string[];
  implementation: string[];
  challenges: string[];
};

// IDs also serve as stable URL slugs.
// Detail sources: expense-tracker at ac0458dd6f87a5c86d564afd71e1a71187439a5e
// (src/App.jsx, src/services/api.js, backend/app/Http/Controllers/Api/ExpenseController.php)
// and lost-and-found at cfa05746e719d46c3f5e6832ae2cec859017f9a0
// (README.md, src/app.js, src/models/item.model.js).
export const projects: Project[] = [
  {
    id: "smartsales",
    title: "SmartSales",
    description:
      "I collaborated with a team to build SmartSales, a retail app for recording sales, tracking inventory, and forecasting revenue.",
    category: "Full-stack application",
    technologies: ["React", "Laravel", "Python", "Darts"],
    year: 2026,
    githubUrl: "https://github.com/kervsotit/SmartMonitoring-System",
    image: "/images/smartsales.jpg",
    features: [
      "Record sales at checkout and look up past transactions.",
      "See which products are running low or out of stock.",
      "Compare sales with the previous period and identify top-selling products.",
      "View sales forecasts for the next 7, 30, or 90 days.",
    ],
    implementation: [
      "The React dashboard uses a Laravel API to display sales trends, recent transactions, and stock alerts.",
      "At checkout, Laravel locks the selected product records while it checks stock and records the sale. This prevents two cashiers from selling the same last item.",
      "Laravel sends daily sales totals from up to 90 days of completed transactions to a Python service that uses Darts to forecast revenue.",
    ],
    challenges: [],
  },
  {
    id: "kiri-house",
    title: "Kiri House — Sample Landing Page",
    description:
      "A hospitality landing page concept developed using a custom WordPress theme, showcasing responsive layouts, interactive galleries, theme switching, and a simulated booking experience. Designed as a portfolio demonstration and adapted for static deployment on Vercel.",
    category: "WordPress Development",
    technologies: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
    year: 2026,
    liveUrl: "https://kiri-house.vercel.app/",
    image: "/images/kiri-house.jpg",
    features: [
      "Responsive layouts designed for desktop, tablet, and mobile devices.",
      "Light and dark modes with saved user preferences.",
      "Interactive image carousel with manual navigation and touch support.",
      "Expandable photo gallery with keyboard navigation.",
      "Simulated booking planner with date validation, guest selection, and automatic cost calculations.",
      "Responsive hamburger navigation with smooth section scrolling.",
      "Expandable frequently asked questions.",
    ],
    implementation: [
      "Kiri House was developed as a custom WordPress theme using PHP, HTML, CSS, and JavaScript. WordPress block templates and reusable content patterns provide the foundation for managing the landing page and its content.",
      "CSS custom properties manage the light and dark color schemes, while JavaScript handles theme preferences, responsive navigation, image transitions, and gallery interactions.",
      "The simulated booking planner validates selected dates, manages guest limits, and calculates estimated accommodation costs directly in the browser without processing actual reservations or payments.",
    ],
    challenges: [
      "The original WordPress implementation was adapted into a standalone static website for deployment on Vercel, preserving its visual design and client-side interactions while removing its dependency on WordPress hosting.",
    ],
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description:
      "A personal ledger for recording expenses by category and checking daily totals in Philippine pesos.",
    category: "Full-stack application",
    technologies: ["React", "Vite", "Laravel", "MySQL"],
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/expense-tracker",
    image: expenseTrackerImage.src,
    features: [
      "Record expenses with a category, amount, description, and date.",
      "Choose a date to review that day's expenses.",
      "See the selected day's total spending in PHP and number of entries.",
      "Delete expense entries from the list.",
    ],
    implementation: [
      "The React interface separates the expense form and expense list into components. A shared API module sends JSON requests to the Laravel backend using a configurable API URL.",
      "The Laravel controller filters expenses by date and loads their related categories. The interface calculates the daily total from the returned entries.",
      "Date changes show a loading state and ignore responses from earlier requests. Newly created expenses are added to the visible list only when their date matches the current result.",
    ],
    // No first-person development retrospective is available in the source.
    challenges: [],
  },
  {
    id: "lost-and-found",
    title: "Lost & Found",
    description:
      "A community board for reporting and finding lost items without publishing personal contact details.",
    category: "Community web application",
    technologies: ["Node.js", "Express.js", "MySQL"],
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/lost-and-found",
    image: "/images/lost-and-found.jpg",
    features: [
      "Post lost and found item reports.",
      "Browse listings and view active reports by item type.",
      "Review personal reports, update their status, and delete them.",
      "Keep contact email and phone details out of shared report listings.",
    ],
    implementation: [
      "Express serves the HTML, CSS, and browser JavaScript alongside the API. Routes, controllers, services, and database models are separated into dedicated modules.",
      "MySQL queries use parameters for report creation, filtering, status changes, and deletion. Updates and deletions also match the signed-in account's email to the stored report owner.",
      "Session middleware protects the application pages and report API. Personal report queries include the owner's contact fields, while shared listing queries select only the item details.",
    ],
    challenges: [
      "Persistent sessions remain a deployment requirement. The current app uses an in-memory session store for local development and refuses production startup until a persistent store is configured, as documented in the repository.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.id === slug);
}
