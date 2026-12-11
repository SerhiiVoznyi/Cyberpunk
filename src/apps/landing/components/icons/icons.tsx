import type { ReactNode, SVGProps } from 'react'

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>

/** One stroke family for every landing icon; decorative, so always hidden from assistive tech. */
const StrokeIcon = ({ children, ...rest }: IconProps & { children: ReactNode }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}>
    {children}
  </svg>
)

export const MailIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
    />
    <path d="m3 7 9 6 9-6" />
  </StrokeIcon>
)

export const ExternalIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M7 7h10v10M7 17 17 7" />
  </StrokeIcon>
)

export const ArrowRightIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </StrokeIcon>
)

export const ArrowUpIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </StrokeIcon>
)

export const CopyIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="9"
      y="9"
      width="12"
      height="12"
      rx="2"
    />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </StrokeIcon>
)

export const SendIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />
  </StrokeIcon>
)

export const ChevronDownIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="m6 9 6 6 6-6" />
  </StrokeIcon>
)

export const MenuIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </StrokeIcon>
)

export const CloseIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </StrokeIcon>
)

export const CompassIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle
      cx="12"
      cy="12"
      r="9"
    />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </StrokeIcon>
)

export const LayersIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </StrokeIcon>
)

export const UsersIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle
      cx="9"
      cy="8"
      r="3.5"
    />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-2.5-5.1" />
  </StrokeIcon>
)

export const CheckIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </StrokeIcon>
)

/** An eight-point compass star, as in the NATO emblem: one half of each point is filled. */
export const CompassStarIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path
      d="M12 12 12 1.5 13.07 9.41ZM12 12 16.81 7.19 14.59 10.93ZM12 12 22.5 12 14.59 13.07ZM12 12 16.81 16.81 13.07 14.59ZM12 12 12 22.5 10.93 14.59ZM12 12 7.19 16.81 9.41 13.07ZM12 12 1.5 12 9.41 10.93ZM12 12 7.19 7.19 10.93 9.41Z"
      fill="currentColor"
      stroke="none"
    />
    <path
      d="M12 1.5 13.07 9.41 16.81 7.19 14.59 10.93 22.5 12 14.59 13.07 16.81 16.81 13.07 14.59 12 22.5 10.93 14.59 7.19 16.81 9.41 13.07 1.5 12 9.41 10.93 7.19 7.19 10.93 9.41Z"
      strokeWidth="1.25"
    />
  </StrokeIcon>
)

export const BrainIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 5a3 3 0 0 0-5.8-1A3 3 0 0 0 4 8.5a3.5 3.5 0 0 0 .5 6.5A3 3 0 0 0 9 19.5a3 3 0 0 0 3-1.5Z" />
    <path d="M12 5a3 3 0 0 1 5.8-1A3 3 0 0 1 20 8.5a3.5 3.5 0 0 1-.5 6.5 3 3 0 0 1-4.5 4.5 3 3 0 0 1-3-1.5Z" />
    <path d="M12 5v13M8 9.5h2M14 9.5h2M8.5 14H10M14 14h1.5" />
  </StrokeIcon>
)

export const BulbIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3Z" />
  </StrokeIcon>
)

export const TargetIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle
      cx="12"
      cy="12"
      r="9"
    />
    <circle
      cx="12"
      cy="12"
      r="5"
    />
    <path d="M12 12 21 3M17 3h4v4" />
  </StrokeIcon>
)

export const BriefcaseIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="3"
      y="7"
      width="18"
      height="13"
      rx="2"
    />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" />
  </StrokeIcon>
)

export const CloudIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M7 19a5 5 0 0 1-.8-9.9A6 6 0 0 1 17.7 8 4.5 4.5 0 0 1 17.5 19H7Z" />
  </StrokeIcon>
)

export const ChipIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="6"
      y="6"
      width="12"
      height="12"
      rx="2"
    />
    <path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </StrokeIcon>
)

export const ShieldCheckIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </StrokeIcon>
)

export const TrendIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M3 20h18M4 16l5-5 4 3 7-7M15 7h5v5" />
  </StrokeIcon>
)

export const BankIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M3 9.5 12 4l9 5.5H3ZM5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" />
  </StrokeIcon>
)

export const PieIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 3a9 9 0 1 0 9 9h-9V3Z" />
    <path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5Z" />
  </StrokeIcon>
)

export const BuildingIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="5"
      y="3"
      width="14"
      height="18"
      rx="1.5"
    />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10.5 21v-2.5h3V21" />
  </StrokeIcon>
)

export const SparkleIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7ZM19 15.5c.2 1.6 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
  </StrokeIcon>
)

export const TerminalIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect
      x="3"
      y="4"
      width="18"
      height="16"
      rx="2"
    />
    <path d="m7 9 3 3-3 3M12.5 15H17" />
  </StrokeIcon>
)

export const CodeIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
  </StrokeIcon>
)

export const CursorIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M5 3.5 19 10l-6 2-2 6L5 3.5Z" />
    <path d="m13 12 6 6" />
  </StrokeIcon>
)

export const AwardIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle
      cx="12"
      cy="9"
      r="6"
    />
    <path d="m8.5 13.8-1.5 7.2 5-2.5 5 2.5-1.5-7.2M10 9l1.5 1.5L14.5 7.5" />
  </StrokeIcon>
)

export const UserCheckIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle
      cx="10"
      cy="8"
      r="4"
    />
    <path d="M3 20a7 7 0 0 1 11.5-5.4M15.5 18l2 2 4-4" />
  </StrokeIcon>
)

export const BadgeCheckIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M15.64 3.22 20.78 8.36v7.28l-5.14 5.14H8.36l-5.14-5.14V8.36l5.14-5.14Z" />
    <path d="m8.5 12.4 2.4 2.4 4.6-4.8" />
  </StrokeIcon>
)
