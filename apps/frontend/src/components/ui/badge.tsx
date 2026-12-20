import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-lg border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#003696] text-white",
        secondary: "border-slate-200/80 bg-slate-100 text-slate-700",
        subtle: "border-blue-100 bg-[#EEF4FF] text-[#003696]",
        accent: "border-blue-100 bg-blue-50 text-[#003696]",
        success: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
        warning: "border-amber-200/80 bg-amber-50 text-amber-800",
        destructive: "border-rose-200/80 bg-rose-50 text-rose-700",
        outline: "border-slate-200 bg-transparent text-slate-700",
        ghost:
          "border-transparent bg-transparent text-slate-600 hover:bg-slate-100",
        link: "border-transparent text-[#003696] underline-offset-4 hover:underline",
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
