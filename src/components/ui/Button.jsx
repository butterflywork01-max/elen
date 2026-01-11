import { cn } from "../../lib/utils"

export const Button = ({ children, variant = 'primary', size = 'md', className, ...props }) => {
    const baseStyles = "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"

    const variants = {
        primary: "bg-gold-500 text-prime hover:bg-gold-400 active:scale-95",
        outline: "border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-prime active:scale-95",
        ghost: "text-stone-100 hover:text-gold-400 hover:scale-105",
        white: "bg-stone-100 text-prime hover:bg-white active:scale-95"
    }

    const sizes = {
        sm: "text-sm px-4 py-2",
        md: "text-base px-6 py-3",
        lg: "text-lg px-8 py-4",
        icon: "p-2 aspect-square"
    }

    return (
        <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
            {children}
        </button>
    )
}
