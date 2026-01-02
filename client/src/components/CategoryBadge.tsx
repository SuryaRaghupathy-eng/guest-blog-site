import { Link } from "wouter";

interface CategoryBadgeProps {
  category: string;
  isActive?: boolean;
}

export function CategoryBadge({ category, isActive = false }: CategoryBadgeProps) {
  return (
    <Link href={`/category/${category}`}>
      <span
        className={`
          inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer
          ${isActive 
            ? "bg-primary text-primary-foreground shadow-md" 
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-sm"}
        `}
      >
        {category}
      </span>
    </Link>
  );
}
