import type { HtmlHTMLAttributes } from "react";
import type React from "react";


export const ImageContaienr: React.FC<HtmlHTMLAttributes<HTMLDivElement>> = ({
    children,
    className,
    ...props
}) => {
    
    return (
        <div className={`flex items-center justify-center w-[20em] h-[12em] rounded-2xl shadow-[0px_4px_16px_1px_#01010125] overflow-hidden cursor-pointer hover:scale-105 transition-all ease-linear relative ${className}`}{...props}>{children}</div>
    )
}