import Header from 'components/nav/Header'
import React, { ReactNode, ComponentProps } from 'react'
import { Provider } from '@containous/faency'
import { SWRConfig } from 'swr'
import fetcher from 'utils/fetcher'
import ResetGlobalStyle from 'components/nav/ResetGlobalStyle'
import FontGlobalStyle from 'components/nav/FontGlobalStyle'

const FaencyProvider = Provider as React.FC<ComponentProps<typeof Provider> & { children: ReactNode }>

function App({ product }: { product?: string }) {
  return (
    <SWRConfig
      value={{
        refreshInterval: process.env.REACT_APP_POLLING_INTERVAL ? parseInt(process.env.REACT_APP_POLLING_INTERVAL, 10) : 300000, // default 5min
        fetcher,
      }}
    >
      <FaencyProvider>
        <ResetGlobalStyle />
        <FontGlobalStyle />
        <Header product={product} />
      </FaencyProvider>
    </SWRConfig>
  )
}

export default App
