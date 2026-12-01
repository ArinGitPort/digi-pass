import { Flex, Typography } from 'antd'
import type { ReactNode } from 'react'

const { Text, Title } = Typography

type PageHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}

export function PageHeading({ eyebrow, title, description, action }: PageHeadingProps) {
  return (
    <Flex
      align="flex-end"
      justify="space-between"
      gap={16}
      wrap
      className="mb-[19px] [&_.ant-btn-primary]:h-[39px] [&_.ant-btn-primary]:rounded-[7px] [&_.ant-btn-primary]:px-4 [&_.ant-btn-primary]:text-[12px] [&_.ant-btn-primary]:font-semibold [&_.ant-btn-primary]:shadow-[0_3px_7px_rgb(23_107_135_/_14%)]"
    >
      <div>
        {eyebrow && (
          <Text className="text-[10px] font-bold tracking-[1.25px] text-[#79909c]">{eyebrow}</Text>
        )}
        <Title
          level={2}
          className="!my-[5px_4px] !font-sans !text-[25px] !font-bold !tracking-[-0.55px] !text-[#203847] max-[600px]:!text-[22px]"
        >
          {title}
        </Title>
        {description && (
          <Text type="secondary" className="text-[12px]">
            {description}
          </Text>
        )}
      </div>
      {action}
    </Flex>
  )
}
