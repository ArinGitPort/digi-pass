import { Card, Empty, Typography } from 'antd'
import { PageHeading } from './PageHeading'
import { pageContainerClasses } from '../../styles/uiClasses'

const { Text } = Typography

export function PreviewPage({ title }: { title: string }) {
  return (
    <div className={pageContainerClasses}>
      <PageHeading eyebrow="WORKSPACE" title={title} />
      <Card className="mt-[22px] border border-[#e8edef] shadow-[0_2px_8px_rgb(24_54_68_/_2%)] [&_.ant-card-body]:px-5 [&_.ant-card-body]:py-[75px] [&_.ant-empty-description]:leading-[1.8]">
        <Empty
          description={
            <span>
              <Text strong>{title} view</Text>
              <br />
              <Text type="secondary">
                This screen is part of the frontend preview. No live records or actions are
                connected.
              </Text>
            </span>
          }
        />
      </Card>
    </div>
  )
}
