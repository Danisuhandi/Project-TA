import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const cardVariants = cva(
  "rounded-2xl border bg-white text-slate-900 transition-[transform,border-color,box-shadow] duration-200 ease-out",
  {
    variants: {
      variant: {
        default:
          "border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(0,54,150,0.1)]",
        elevated:
          "border-slate-200/80 shadow-[0_10px_28px_-14px_rgba(0,54,150,0.14)]",
        subtle: "border-slate-200/75 bg-[#F5F7FB] shadow-none",
        interactive:
          "border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(0,54,150,0.1)] hover:-translate-y-0.5 hover:border-[#003696]/30",
        dashed: "border-dashed border-slate-300 bg-white shadow-none",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Card({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5 p-6", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn(
        "text-base leading-snug font-semibold tracking-tight text-slate-900",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-sm leading-relaxed text-slate-500", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 pb-6", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center border-t border-slate-100 px-6 py-4",
        className
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
};
