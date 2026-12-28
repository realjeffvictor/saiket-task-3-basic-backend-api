// In-memory data store (replaced by SQL database in Task 5)
const items = [
  {
    id: 1,
    title: "Complete Task 1 Portfolio",
    description: "Static portfolio with standalone ember intro and form validation.",
    status: "completed",
    createdAt: "2026-12-10T09:00:00.000Z"
  },
  {
    id: 2,
    title: "Complete Task 2 Landing Page",
    description: "Responsive e-commerce storefront with cart drawer and category filters.",
    status: "completed",
    createdAt: "2026-12-18T14:30:00.000Z"
  },
  {
    id: 3,
    title: "Build Task 3 REST API",
    description: "Express server with CRUD endpoints, validation, and error handling.",
    status: "in-progress",
    createdAt: "2026-12-28T08:00:00.000Z"
  }
];

let nextId = items.length + 1;

const generateId = () => nextId++;

module.exports = {
  items,
  generateId
};
