import { Card, Statistic, Typography } from 'antd'
import type { ReactNode } from 'react'

const { Text } = Typography

const toneClasses = {
  teal: 'bg-[#e4f2f1] text-[#247f7a]',
  amber: 'bg-[#fbf1df] text-[#b17a25]',
  green: 'bg-[#e8f3ed] text-[#398168]',
  slate: 'bg-[#eaf0f4] text-[#5a788b]',
}

type MetricCardProps = {
  title: string
  value: number
  icon: ReactNode
  tone: 'teal' | 'amber' | 'green' | 'slate'
  caption: string
}

export function MetricCard({ title, value, icon, tone, caption }: MetricCardProps) {
  return (
    <Card className="h-full border border-[#e8edef] shadow-[0_2px_8px_rgb(24_54_68_/_2%)] [&_.ant-card-body]:px-[18px] [&_.ant-card-body]:pt-[17px] [&_.ant-card-body]:pb-[15px] [&_.ant-statistic-title]:mb-3 [&_.ant-statistic-title]:text-[11px] [&_.ant-statistic-title]:font-medium [&_.ant-statistic-title]:text-[#778892] [&_.ant-statistic-content]:flex [&_.ant-statistic-content]:items-center [&_.ant-statistic-content]:gap-[11px] [&_.ant-statistic-content]:font-sans [&_.ant-statistic-content]:text-[25px] [&_.ant-statistic-content]:font-bold [&_.ant-statistic-content]:text-[#203847]">
      <Statistic
        title={title}
        value={value}
        prefix={
          <span
            className={`grid size-[35px] flex-none place-items-center rounded-[9px] text-[15px] ${toneClasses[tone]}`}
          >
            {icon}
          </span>
        }
      />
      <Text className="mt-1 block pl-[46px] text-[10px] text-[#98a5ab]">{caption}</Text>
    </Card>
  )
}
