import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-sans text-sm font-semibold tracking-tight transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-mid/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white whitespace-nowrap cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-emerald-deep text-white hover:bg-emerald-mid shadow-[0_3px_0_0_#00422b] hover:-translate-y-0.5 hover:shadow-[0_5px_0_0_#00422b] active:translate-y-[2px] active:shadow-none",
        soft: "bg-emerald-soft text-emerald-deep hover:bg-emerald-mid/15 active:scale-[0.98]",
        gold: "bg-white text-ink border border-gold-base/45 hover:border-gold-base hover:bg-gold-light/25 hover:-translate-y-0.5",
        ghost:
          "bg-transparent text-ink-muted hover:text-emerald-deep hover:bg-surface-soft",
        outline:
          "bg-white text-ink border-2 border-border-soft hover:border-emerald-mid/50 hover:text-emerald-deep hover:bg-surface-soft shadow-[0_3px_0_0_rgba(15,26,21,0.05)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none",
        link: "bg-transparent text-emerald-deep hover:text-emerald-mid underline-offset-4 hover:underline decoration-emerald-mid/50 px-0",
      },
      size: {
        sm: "h-9 px-4 rounded-full text-xs",
        md: "h-11 px-6 rounded-full",
        lg: "h-12 px-7 rounded-full text-[0.95rem]",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children?: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button({ className, variant, size, ...props }, ref) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if ("href" in props && props.href !== undefined) {
    const { href, children, ...rest } = props;
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...rest}
      >
        {children}
      </Link>
    );
  }
  const { children, type = "button", ...rest } = props as ButtonAsButton;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
});

export { buttonVariants };
