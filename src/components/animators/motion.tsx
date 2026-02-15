import { motion, type MotionProps } from "motion/react"
import { AnimationPropType, type MotionChannel } from "@mzohaibnaz/ui-core/animations/motion/types"
import { mergeMotionProps } from "@mzohaibnaz/ui-core/utils"

type ChannelGroups = Record<MotionChannel, MotionProps[]>

const channelOrder: MotionChannel[] = [
  "passive",
  "lifecycle",
  "layout",
  "interaction",
]

export function AnimatorMotion({
  animation,
  children,
}: {
  animation?: AnimationPropType
  children: React.ReactNode
}) {
  if (!animation) return <>{children}</>

  const list = Array.isArray(animation) ? animation : [animation]

  const groups: ChannelGroups = {
    passive: [],
    lifecycle: [],
    interaction: [],
    layout: [],
  }

  for (const token of list) {
    groups[token.channel].push(token.config)
  }

  let node = <>{children}</>

  for (const channel of channelOrder) {
    if (groups[channel].length) {
      node = (
        <motion.div {...mergeMotionProps<MotionProps>(groups[channel])}>
          {node}
        </motion.div>
      )
    }
  }

  return node
}
