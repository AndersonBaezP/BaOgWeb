import React from "react";
import { cn } from "@/lib/utils"; // Assuming cn utility

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props}>
        {children}
      </div>
    );
  }
);
Container.displayName = "Container";

export { Container };
