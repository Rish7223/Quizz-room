import React from "react";
import { cn } from "../../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  bordered?: boolean;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  bordered = false,
  hoverable = false,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "bg-white rounded-lg overflow-hidden",
        "shadow-md",
        bordered && "border border-gray-200",
        hoverable &&
          "transition-all duration-200 hover:shadow-lg transform hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export const CardHeader: React.FC<CardHeaderProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn("p-4 border-b border-gray-200", className)} {...props}>
      {children}
    </div>
  );
};

type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

export const CardTitle: React.FC<CardTitleProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <h3
      className={cn("text-lg font-medium text-gray-900", className)}
      {...props}
    >
      {children}
    </h3>
  );
};

type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export const CardDescription: React.FC<CardDescriptionProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <p className={cn("text-sm text-gray-500", className)} {...props}>
      {children}
    </p>
  );
};

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export const CardContent: React.FC<CardContentProps> = ({
  className,
  padded = true,
  children,
  ...props
}) => {
  return (
    <div className={cn(padded && "p-6", className)} {...props}>
      {children}
    </div>
  );
};

type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

export const CardFooter: React.FC<CardFooterProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn("p-4 border-t border-gray-200 bg-gray-50", className)}
      {...props}
    >
      {children}
    </div>
  );
};
