import type { ThemeConfig } from 'antd'

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: '#176b87',
    colorInfo: '#176b87',
    colorSuccess: '#2d8069',
    colorWarning: '#b7791f',
    colorError: '#bd4b4b',
    colorText: '#233746',
    colorTextSecondary: '#71808c',
    colorBgLayout: '#f4f7f9',
    colorBorderSecondary: '#e8edf0',
    borderRadius: 8,
    fontFamily: 'var(--font-sans)',
    controlHeight: 38,
  },
  components: {
    Layout: { bodyBg: '#f4f7f9', siderBg: '#102d3b', headerBg: '#ffffff' },
    Menu: {
      darkItemBg: '#102d3b',
      darkSubMenuItemBg: '#102d3b',
      darkItemSelectedBg: '#1c4858',
      darkItemSelectedColor: '#ffffff',
      darkItemColor: '#b5c6cd',
      itemBorderRadius: 7,
    },
    Card: { borderRadiusLG: 10 },
    Table: { headerBg: '#f7f9fa', headerColor: '#73828d' },
  },
}
