import * as React from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumbs";

type BreadcrumbItem = {
  label: string;
  href?: string;
}

type PageLayoutProps = {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  children: React.ReactNode;
}

export const PageLayout = (props: PageLayoutProps) => {
  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8 py-8">
      {props.breadcrumbs && props.breadcrumbs.length > 0 && (
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            {props.breadcrumbs.map((breadcrumb, index) => (
              <React.Fragment key={breadcrumb.label}>
                <BreadcrumbItem>
                  {breadcrumb.href ? (
                    <BreadcrumbLink href={breadcrumb.href}>
                      {breadcrumb.label}
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {index < (props.breadcrumbs?.length || 0) - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      )}

      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">{props.title}</h1>
        {props.description && (
          <p className="text-lg text-muted-foreground">
            {props.description}
          </p>
        )}
      </div>

      {props.children}
    </div>
  );
};