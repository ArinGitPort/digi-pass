import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import { StyleProvider } from '@ant-design/cssinjs'
import { BrowserRouter } from 'react-router-dom'
import { appModalConfig, appTheme } from './app/theme'
import { DemoDataProvider } from './app/DemoDataProvider'
import { queryClient } from './app/query-client'
import '@fontsource-variable/inter'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyleProvider layer>
      <ConfigProvider theme={appTheme} modal={appModalConfig}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <DemoDataProvider>
              <App />
            </DemoDataProvider>
          </BrowserRouter>
        </QueryClientProvider>
      </ConfigProvider>
    </StyleProvider>
  </StrictMode>,
)
