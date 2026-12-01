import type { ConfigProviderProps, ThemeConfig } from 'antd'

const primaryColor = '#176b87'

export const appModalConfig: ConfigProviderProps['modal'] = {
  classNames: {
    container: 'flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden p-0',
    header: 'm-0 shrink-0 px-4 py-4 pe-12 sm:px-6 sm:pe-14',
    body: 'min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6',
    footer: 'm-0 shrink-0 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6',
    close:
      'end-3 top-3 text-white hover:bg-white/15 hover:text-white active:bg-white/25 focus-visible:outline-white',
  },
}

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: primaryColor,
    colorInfo: primaryColor,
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
    Button: { primaryShadow: 'none' },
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
    Modal: { headerBg: primaryColor, titleColor: '#ffffff' },
    Table: { headerBg: '#f7f9fa', headerColor: '#73828d' },
  },
}
