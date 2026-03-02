import React from "react"

interface LogoProps {
    className?: string
    color?: string
}

export function AuctiBidLogo({ className = "h-8 w-auto", color = "currentColor" }: LogoProps) {
    return (
        <svg
            viewBox="0 0 500 120"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            preserveAspectRatio="xMidYMid meet"
        >
            {/* "AUC" */}
            <text
                x="20"
                y="85"
                fontFamily="Arial, sans-serif"
                fontWeight="800"
                fontSize="58"
                fill={color}
                letterSpacing="-3"
            >
                AUC
            </text>

            {/* Styled 'T' (Gavel) */}
            <g transform="translate(150, 10)">
                {/* Gavel Handle (Vertical bar of T) */}
                <path
                    d="M38 35 L52 35 L42 105 L28 105 Z"
                    fill="#FFBB00"
                    transform="rotate(-12, 40, 70)"
                />
                {/* Gavel Head (Horizontal bar of T) */}
                <path
                    d="M10 20 L75 20 L80 45 L5 45 Z"
                    fill="#FFBB00"
                    transform="rotate(-12, 40, 30)"
                />
                {/* Detail on gavel head */}
                <rect x="35" y="15" width="8" height="35" rx="2" fill="#FFBB00" opacity="0.6" transform="rotate(-12, 40, 30)" />
            </g>

            {/* "ibid" */}
            <text
                x="245"
                y="85"
                fontFamily="Arial, sans-serif"
                fontWeight="800"
                fontSize="58"
                fill={color}
                letterSpacing="-3"
            >
                ibid
            </text>

            {/* "SUBASTAS ONLINE" */}
            <text
                x="245"
                y="108"
                fontFamily="Arial, sans-serif"
                fontWeight="600"
                fontSize="21"
                fill={color}
                letterSpacing="2"
            >
                SUBASTAS ONLINE
            </text>
        </svg>
    )
}
