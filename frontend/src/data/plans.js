export const plans = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    description: "Get started with the basics.",
    features: ["AI Tutor lessons", "Video explanations", "Basic streak tracking"],
  },
  {
    id: "student",
    name: "Student",
    monthly: 4.99,
    yearly: 39.99,
    description: "Built for students, with discounted pricing.",
    features: [
      "Extended AI coaching sessions",
      "Interactive quizzes",
      "Video & visual explanations",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 9.99,
    yearly: 79.99,
    description: "Everything, plus early access to new features.",
    features: [
      "Everything in Student",
      "Higher monthly AI limits",
      "Advanced progress insights",
      "Early access to new features",
    ],
  },
];