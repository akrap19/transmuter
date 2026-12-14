import Link from "next/link";
import { routes } from "@/lib/routes";

export type BreadcrumbItem = {
  name: string;
  path?: string;
};

export function PageBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="page-breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`}>
              {isLast || !item.path ? (
                <span aria-current={isLast ? "page" : undefined}>{item.name}</span>
              ) : (
                <Link href={item.path}>{item.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export const learnTrailBreadcrumb: BreadcrumbItem = { name: "Learn", path: routes.learn };