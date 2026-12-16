import {
  Search,
  SlidersHorizontal,
  MessageCircle,
} from "lucide-react";

export const processSteps = [
  {
    id: 1,
    number: "01",
    title: "Search Your Property",
    description:
      "Start by exploring properties based on your preferred location, property type, and budget.",
    icon: Search,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  {
    id: 2,
    number: "02",
    title: "Explore Property Details",
    description:
      "Review photos, pricing, property features, and other important information to find the right match.",
    icon: SlidersHorizontal,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
  },
  {
    id: 3,
    number: "03",
    title: "Connect & Take Action",
    description:
      "Contact the property owner or agent to ask questions and take the next step.",
    icon: MessageCircle,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
  },
];