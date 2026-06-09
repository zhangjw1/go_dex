import { createConfig, http } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { sepolia } from 'wagmi/chains'

export const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: http(
      process.env.SEPOLIA_RPC_URL ||
        'https://sepolia.infura.io/v3/3fb192ba9f724e6497fff0a0abd04f98'
    ),
  },
  ssr: true,
})

export { sepolia }
