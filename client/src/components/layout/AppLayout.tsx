import { useState } from 'react'
import {
  App as AntApp,
  Avatar,
  Badge,
  Button,
  Drawer,
  Dropdown,
  Flex,
  Grid,
  Layout,
  Menu,
} from 'antd'
import type { MenuProps } from 'antd'
import {
  AppstoreOutlined,
  AuditOutlined,
  BellOutlined,
  DownOutlined,
  FileDoneOutlined,
  FileTextOutlined,
  MenuFoldOutlined,
  MenuOutlined,
  MenuUnfoldOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Link, Outlet, useLocation } from 'react-router-dom'

const { Content, Header, Sider } = Layout

const menuItems: MenuProps['items'] = [
  { key: '/', icon: <AppstoreOutlined />, label: <Link to="/">Dashboard</Link> },
  { key: '/requests', icon: <FileTextOutlined />, label: <Link to="/requests">My requests</Link> },
  { key: '/approvals', icon: <AuditOutlined />, label: <Link to="/approvals">Approvals</Link> },
  {
    key: '/pass-verification',
    icon: <SafetyCertificateOutlined />,
    label: <Link to="/pass-verification">Pass verification</Link>,
  },
  { type: 'divider' },
  {
    key: '/visitor-passes',
    icon: <UserOutlined />,
    label: <Link to="/visitor-passes">Visitor passes</Link>,
  },
  { key: '/reports', icon: <FileDoneOutlined />, label: <Link to="/reports">Reports</Link> },
  { key: '/settings', icon: <SettingOutlined />, label: <Link to="/settings">Settings</Link> },
]

const accountMenuItems: MenuProps['items'] = [
  { key: 'profile', label: 'Profile' },
  { key: 'preferences', label: 'Preferences' },
]

function SidebarNavigation({
  activeKey,
  collapsed = false,
  onNavigate,
}: {
  activeKey: string
  collapsed?: boolean
  onNavigate?: () => void
}) {
  return (
    <nav aria-label="Main navigation" className="flex min-h-full flex-col">
      <Link
        to="/"
        className={`flex h-[88px] items-center gap-3 text-white ${collapsed ? 'justify-center' : 'px-[23px]'}`}
        aria-label="Gate Pass dashboard"
        onClick={onNavigate}
      >
        <span className="grid size-[39px] flex-none place-items-center rounded-[11px] border border-white/20 bg-[#1b7181] font-sans text-[13px] font-extrabold tracking-[-0.4px] text-white">
          GP
        </span>
        {!collapsed && (
          <span className="flex flex-col">
            <strong className="font-sans text-[16px] leading-[1.25] font-bold text-[#f4f8fa]">
              Gate Pass
            </strong>
            <small className="mt-1 text-[9px] font-bold tracking-[1.2px] text-[#92a9b3]">
              MANAGEMENT PORTAL
            </small>
          </span>
        )}
      </Link>
      {!collapsed && (
        <div className="px-6 pt-3 pb-[9px] text-[10px] font-bold tracking-[1.35px] text-[#718d99]">
          MENU
        </div>
      )}
      <Menu
        className="border-e-0 bg-transparent px-[11px] text-[13px] [&_.ant-menu-item]:my-1 [&_.ant-menu-item]:h-[43px] [&_.ant-menu-item]:leading-[43px] [&_.ant-menu-item_.anticon]:text-[16px] [&_.ant-menu-item_.anticon]:text-[#a8bdc6] [&_.ant-menu-item-divider]:mx-3 [&_.ant-menu-item-divider]:my-[14px] [&_.ant-menu-item-divider]:border-[#cddfe5]/10 [&_.ant-menu-item-selected]:font-semibold [&_.ant-menu-item-selected_.anticon]:text-[#8ed6d1]"
        theme="dark"
        mode="inline"
        selectedKeys={[activeKey]}
        items={menuItems}
        onClick={onNavigate}
      />
      {!collapsed && (
        <div className="mx-4 mt-auto pt-5 pb-5">
          <div className="flex items-center gap-2.5 rounded-[9px] border border-[#cee1e7]/10 bg-white/[4%] px-3 py-3.5">
            <div className="grid size-[27px] flex-none place-items-center rounded-full bg-[#214655] text-[13px] font-bold text-[#d5e5e9]">
              ?
            </div>
            <div className="flex flex-col gap-[3px]">
              <strong className="text-[11px] font-semibold text-[#e2edf0]">Need assistance?</strong>
              <span className="text-[10px] text-[#90a7b0]">Contact your administrator</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export function AppLayout() {
  const location = useLocation()
  const desktop = Grid.useBreakpoint().lg
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeKey = location.pathname.startsWith('/requests') ? '/requests' : location.pathname
  const pageName = activeKey === '/' ? 'Dashboard' : activeKey.slice(1).replace('-', ' ')
  const closeMobileNavigation = () => setMobileOpen(false)

  return (
    <AntApp>
      <Layout className="min-h-screen bg-app-bg">
        {desktop && (
          <Sider
            className="relative z-[2] min-h-screen shadow-[5px_0_24px_rgb(22_44_57_/_5%)]"
            collapsible
            collapsed={collapsed}
            collapsedWidth={76}
            width={248}
            trigger={null}
          >
            <SidebarNavigation activeKey={activeKey} collapsed={collapsed} />
          </Sider>
        )}

        <Drawer
          title="Navigation"
          placement="left"
          size="min(280px, 85vw)"
          open={!desktop && mobileOpen}
          onClose={closeMobileNavigation}
          classNames={{
            section: 'bg-[#102d3b]',
            header: 'border-b-white/15',
            title: 'text-white',
            close:
              'text-teal-100 hover:bg-white/15 hover:text-white focus-visible:outline-teal-200',
            body: 'p-0',
          }}
          destroyOnHidden
        >
          <SidebarNavigation activeKey={activeKey} onNavigate={closeMobileNavigation} />
        </Drawer>

        <Layout className="min-w-0">
          <Header className="flex h-[68px] items-center justify-between border-b border-[#e9eef0] bg-white px-[34px] leading-normal max-[992px]:sticky max-[992px]:top-0 max-[992px]:z-20 max-[992px]:border-white/15 max-[992px]:bg-[#102d3b] max-[992px]:px-[22px] max-[600px]:h-[60px] max-[600px]:px-[13px]">
            <Flex align="center" gap={12} className="min-w-0">
              <Button
                type="text"
                className="!size-[34px] text-[#617582] max-[992px]:border-white/25 max-[992px]:bg-white/10 max-[992px]:text-teal-50 max-[992px]:hover:bg-white/20 max-[992px]:hover:text-white max-[992px]:focus-visible:outline-teal-200"
                aria-label={
                  desktop
                    ? collapsed
                      ? 'Expand navigation'
                      : 'Collapse navigation'
                    : 'Open navigation'
                }
                aria-expanded={desktop ? !collapsed : mobileOpen}
                aria-haspopup={desktop ? undefined : 'dialog'}
                icon={
                  desktop ? (
                    collapsed ? (
                      <MenuUnfoldOutlined />
                    ) : (
                      <MenuFoldOutlined />
                    )
                  ) : (
                    <MenuOutlined />
                  )
                }
                onClick={() => {
                  if (desktop) setCollapsed((value) => !value)
                  else setMobileOpen(true)
                }}
              />
              <div className="flex items-center gap-2.5 text-[12px] capitalize text-[#8997a0] max-[992px]:text-teal-100">
                <span className="hidden sm:inline">Workspace</span>
                <span className="hidden text-[#c1cbd0] max-[992px]:text-teal-200 sm:inline">/</span>
                <strong className="font-semibold text-[#304957] max-[992px]:text-white">
                  {pageName}
                </strong>
              </div>
            </Flex>
            <Flex align="center" gap={16} className="min-w-0 max-[600px]:!gap-[9px]">
              <Badge dot offset={[-3, 3]} color="#d28a36">
                <Button
                  type="text"
                  className="text-[17px] text-[#657985] max-[992px]:text-teal-50 max-[992px]:hover:bg-white/15 max-[992px]:hover:text-white max-[992px]:focus-visible:outline-teal-200"
                  icon={<BellOutlined />}
                  aria-label="Notifications"
                />
              </Badge>
              <div className="h-7 w-px bg-[#e8edef] max-[992px]:bg-white/20 max-[600px]:hidden" />
              <Dropdown menu={{ items: accountMenuItems }} trigger={['click']}>
                <button
                  className="flex cursor-pointer items-center gap-[9px] border-0 bg-transparent p-0 text-left text-[#283e4a] max-[992px]:text-white"
                  type="button"
                  aria-label="My account"
                >
                  <Avatar className="bg-[#dcefeb] text-[11px] font-bold text-[#286c66] max-[992px]:bg-[#1c4858] max-[992px]:text-teal-50">
                    ME
                  </Avatar>
                  <span className="flex flex-col gap-[3px] max-[600px]:hidden">
                    <strong className="text-[11px] font-semibold">My account</strong>
                    <small className="text-[10px] text-[#85949c] max-[992px]:text-teal-100">
                      Employee
                    </small>
                  </span>
                  <DownOutlined className="ms-[3px] text-[10px] text-[#8999a2] max-[992px]:text-teal-100 max-[600px]:hidden" />
                </button>
              </Dropdown>
            </Flex>
          </Header>
          <Content className="flex min-h-[calc(100vh-68px)] flex-col px-[34px] pt-[31px] pb-[18px] max-[991px]:px-[22px] max-[991px]:pt-[26px] max-[600px]:min-h-[calc(100vh-60px)] max-[600px]:px-[14px] max-[600px]:pt-[22px] max-[600px]:pb-[15px]">
            <Outlet />
            <footer className="mx-auto mt-auto flex w-full max-w-[1440px] justify-between pt-[27px] text-[9px] text-[#9aa7ad] max-[600px]:text-[8px]">
              <span>Gate Pass Management System</span>
              <span>Frontend preview</span>
            </footer>
          </Content>
        </Layout>
      </Layout>
    </AntApp>
  )
}
