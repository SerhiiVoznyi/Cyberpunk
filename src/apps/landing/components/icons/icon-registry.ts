import type { ComponentType } from 'react'

import {
  AwardIcon,
  BadgeCheckIcon,
  BankIcon,
  BrainIcon,
  BriefcaseIcon,
  BuildingIcon,
  BulbIcon,
  ChipIcon,
  CloudIcon,
  CodeIcon,
  CompassIcon,
  CursorIcon,
  LayersIcon,
  PieIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TargetIcon,
  TerminalIcon,
  TrendIcon,
  UserCheckIcon,
  UsersIcon,
} from './icons'

/** Icons that content picks by name. */
export const ICONS = {
  award: AwardIcon,
  badge: BadgeCheckIcon,
  bank: BankIcon,
  brain: BrainIcon,
  briefcase: BriefcaseIcon,
  building: BuildingIcon,
  bulb: BulbIcon,
  chip: ChipIcon,
  cloud: CloudIcon,
  code: CodeIcon,
  compass: CompassIcon,
  cursor: CursorIcon,
  layers: LayersIcon,
  pie: PieIcon,
  shield: ShieldCheckIcon,
  sparkle: SparkleIcon,
  target: TargetIcon,
  terminal: TerminalIcon,
  trend: TrendIcon,
  userCheck: UserCheckIcon,
  users: UsersIcon,
} as const satisfies Record<string, ComponentType>

export type IconName = keyof typeof ICONS
