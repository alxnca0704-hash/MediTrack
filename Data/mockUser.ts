// mockUsers.ts

// 1. Define the type
export type User = {
  id: string;
  name: string;
  avatar: string;
};

// 2. Optional: function to generate users dynamically
const generateUsers = (count: number): User[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `${index + 1}`,
    name: `User ${index + 1}`,
    avatar: `https://i.pravatar.cc/150?img=${index + 1}`,
  }));
};

// 3. Export mock data (choose ONE)

// 👉 Static version (manual)
export const mockUsersStatic: User[] = [
  {
    id: "1",
    name: "Alex Carbonell",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "2",
    name: "Maria Santos",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: "3",
    name: "John Cruz",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: "4",
    name: "Rowell Lonzaga",
    avatar: "https://i.pravatar.cc/150?img=4",
  },
  {
    id: "5",
    name: "Zyneer Moreno",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: "6",
    name: "Steven Camensa",
    avatar: "https://i.pravatar.cc/150?img=6",
  },
];

// 👉 Dynamic version (auto-generate)
export const mockUsers = generateUsers(10);
