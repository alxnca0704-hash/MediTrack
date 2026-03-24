// mockUsers.ts

// 1. Define the type
export type DialysisType = "Hemodialysis" | "Peritoneal Dialysis";
export type Gender = "Male" | "Female";

export type User = {
  id: string;
  name: string;
  avatar: string;
  dialysisType: DialysisType;
  gender: Gender;
  age: number;
};

export const mockUsersStatic: User[] = [
  {
    id: "1",
    name: "Alex Carbonell",
    avatar: "https://i.pravatar.cc/150?img=1",
    dialysisType: "Hemodialysis",
    gender: "Male",
    age: 45,
  },
  {
    id: "2",
    name: "Maria Santos",
    avatar: "https://i.pravatar.cc/150?img=2",
    dialysisType: "Peritoneal Dialysis",
    gender: "Female",
    age: 38,
  },
  {
    id: "3",
    name: "John Cruz",
    avatar: "https://i.pravatar.cc/150?img=3",
    dialysisType: "Hemodialysis",
    gender: "Male",
    age: 52,
  },
  {
    id: "4",
    name: "Rowell Lonzaga",
    avatar: "https://i.pravatar.cc/150?img=4",
    dialysisType: "Hemodialysis",
    gender: "Male",
    age: 61,
  },
  {
    id: "5",
    name: "Zyneer Moreno",
    avatar: "https://i.pravatar.cc/150?img=5",
    dialysisType: "Peritoneal Dialysis",
    gender: "Female",
    age: 29,
  },
  {
    id: "6",
    name: "Steven Camensa",
    avatar: "https://i.pravatar.cc/150?img=6",
    dialysisType: "Hemodialysis",
    gender: "Male",
    age: 57,
  },
];
