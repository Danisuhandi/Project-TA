import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-md border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gradient-to-b from-[#1B347A] to-[#14265E] text-white",
        secondary:
          "border-slate-200/80 bg-slate-100 text-slate-700",
        subtle:
          "border-blue-200/75 bg-gradient-to-b from-[#F5F8FF] to-[#EDF3FF] text-[#162B66] shadow-[0_1px_2px_rgba(16,31,77,0.04)]",
        accent:
          "border-blue-200/80 bg-blue-50/90 text-[#152963]",
        success:
          "border-emerald-200/80 bg-emerald-50 text-emerald-700",
        warning:
          "border-amber-200/80 bg-amber-50 text-amber-800",
        destructive:
          "border-rose-200/80 bg-rose-50 text-rose-700",
        outline:
          "border-slate-200 bg-transparent text-slate-700",
        ghost:
          "border-transparent bg-transparent text-slate-600 hover:bg-slate-100",
        link: "border-transparent text-[#162B66] underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "subtle",
    },
  }
);

function Badge({
  className,
  variant = "subtle",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
