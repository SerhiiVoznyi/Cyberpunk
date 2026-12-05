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

export const PaletteIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" />
    <circle
      cx="7.5"
      cy="11.5"
      r="1"
    />
    <circle
      cx="10"
      cy="7.5"
      r="1"
    />
    <circle
      cx="15"
      cy="7.5"
      r="1"
    />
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
