import React from 'react'
import { ReactComponent as AiGatewayIcon } from 'images/menu/ai-gateway.svg'
import { ReactComponent as AirGappedApiManagementIcon } from 'images/menu/air-gapped-api-management.svg'
import { ReactComponent as ApiGatewayIcon } from 'images/menu/api-gateway.svg'
import { ReactComponent as ApiGovernanceIcon } from 'images/menu/api-governance.svg'
import { ReactComponent as ApiMockingIcon } from 'images/menu/api-mocking.svg'
import { ReactComponent as FipsIcon } from 'images/menu/fips.svg'
import { ReactComponent as GitOpsApiManagementIcon } from 'images/menu/gitops-api-management.svg'
import { ReactComponent as HardenedSecureImageIcon } from 'images/menu/hardened-secure-image.svg'
import { ReactComponent as IngressNginxProviderIcon } from 'images/menu/ingress-nginx-provider.svg'
import { ReactComponent as KnativeServingIcon } from 'images/menu/knative-serving.svg'
import { ReactComponent as KubernetesGatewayApiIcon } from 'images/menu/kubernetes-gateway-api.svg'
import { ReactComponent as KubernetesIngressIcon } from 'images/menu/kubernetes-ingress.svg'
import { ReactComponent as McpGatewayIcon } from 'images/menu/mcp-gateway.svg'
import { ReactComponent as OssSupportIcon } from 'images/menu/oss-support.svg'
import { ReactComponent as HashiCorpIcon } from 'images/menu/partner-hashicorp.svg'
import { ReactComponent as MicrosoftIcon } from 'images/menu/partner-microsoft.svg'
import { ReactComponent as NutanixIcon } from 'images/menu/partner-nutanix.svg'
import { ReactComponent as OracleIcon } from 'images/menu/partner-oracle.svg'
import { ReactComponent as SpectroCloudIcon } from 'images/menu/partner-spectro-cloud.svg'
import { ReactComponent as SuseIcon } from 'images/menu/partner-suse.svg'
import { ReactComponent as VmwareIcon } from 'images/menu/partner-vmware.svg'
import { ReactComponent as TraefikHubApiGatewayIcon } from 'images/menu/traefik-hub-api-gateway.svg'
import { ReactComponent as TraefikHubApiManagementIcon } from 'images/menu/traefik-hub-api-management.svg'
import { ReactComponent as TraefikMcpServerIcon } from 'images/menu/traefik-mcp-server.svg'
import { ReactComponent as TraefikProxyIcon } from 'images/menu/traefik-proxy.svg'
import { ReactComponent as TripleGateIcon } from 'images/menu/triple-gate.svg'
import { ReactComponent as VerifiableAgentEvidenceIcon } from 'images/menu/verifiable-agent-evidence.svg'
import { ReactComponent as WebApplicationFirewallIcon } from 'images/menu/web-application-firewall.svg'

// Links and icons shared by the desktop and mobile menus

// A plain text link, as in the Why Traefik and Resources menus
export type TextLink = {
  title: string
  url: string
}

// Icons that use currentColor get darker on hover
export type IconLink = TextLink & {
  icon: React.ReactNode
  badge?: string
}

export type MenuLink = IconLink & {
  description: string
}

export type LinkGroup<T> = {
  title: string
  links: T[]
}

type ProductGroup = {
  product: MenuLink
  // Shorter name used in the mobile menu
  mobileTitle: string
  subLinks: IconLink[]
}

export const platformProducts: ProductGroup[] = [
  {
    product: {
      title: 'Traefik Proxy',
      url: 'https://traefik.io/traefik/',
      icon: <TraefikProxyIcon />,
      description: 'OSS Cloud-Native Application Proxy',
    },
    mobileTitle: 'Traefik Proxy',
    subLinks: [
      {
        title: 'Kubernetes Gateway API',
        url: 'https://traefik.io/solutions/gateway-api/',
        icon: <KubernetesGatewayApiIcon />,
      },
      { title: 'Knative Serving', url: 'https://traefik.io/solutions/knative/', icon: <KnativeServingIcon /> },
      {
        title: 'Ingress NGINX Provider',
        url: 'https://traefik.io/choose-traefik-oss/',
        icon: <IngressNginxProviderIcon />,
      },
      { title: 'OSS Support', url: 'https://traefik.io/solutions/oss-support/', icon: <OssSupportIcon /> },
    ],
  },
  {
    product: {
      title: 'Traefik Hub API Gateway',
      url: 'https://traefik.io/traefik-hub-api-gateway/',
      icon: <TraefikHubApiGatewayIcon />,
      description: 'Seamless Upgrade from Traefik Proxy',
    },
    mobileTitle: 'Traefik API Gateway',
    subLinks: [
      {
        title: 'Web Application Firewall',
        url: 'https://traefik.io/solutions/waf/',
        icon: <WebApplicationFirewallIcon />,
      },
      { title: 'AI Gateway', url: 'https://traefik.io/solutions/ai-gateway/', icon: <AiGatewayIcon /> },
      { title: 'MCP Gateway', url: 'https://traefik.io/solutions/mcp-gateway/', icon: <McpGatewayIcon /> },
    ],
  },
  {
    product: {
      title: 'Traefik Hub API Management',
      url: 'https://traefik.io/traefik-hub/',
      icon: <TraefikHubApiManagementIcon />,
      description: 'GitOps-Driven API Management',
    },
    mobileTitle: 'Traefik API Management',
    subLinks: [
      { title: 'API Governance', url: 'https://traefik.io/solutions/api-governance/', icon: <ApiGovernanceIcon /> },
      {
        title: 'Air-Gapped APIM',
        url: 'https://traefik.io/solutions/air-gapped-ai-and-api-management/',
        icon: <AirGappedApiManagementIcon />,
      },
      { title: 'API Mocking', url: 'https://traefik.io/solutions/api-mocking/', icon: <ApiMockingIcon /> },
    ],
  },
]

export const solutionGroups: LinkGroup<MenuLink>[] = [
  {
    title: 'Application Proxy',
    links: [
      {
        title: 'Kubernetes Ingress',
        url: 'https://traefik.io/solutions/kubernetes-ingress/',
        icon: <KubernetesIngressIcon />,
        description: 'A centralized routing solution for your Kubernetes deployment.',
      },
      {
        title: 'Kubernetes Gateway API',
        url: 'https://traefik.io/solutions/gateway-api/',
        icon: <KubernetesGatewayApiIcon />,
        description: 'Deploy Gateway API with confidence.',
      },
      {
        title: 'Knative Serving',
        url: 'https://traefik.io/solutions/knative/',
        icon: <KnativeServingIcon />,
        description: 'The universal Kubernetes gateway for all workloads.',
      },
      {
        title: 'Ingress NGINX Provider',
        url: 'https://traefik.io/choose-traefik-oss/',
        icon: <IngressNginxProviderIcon />,
        description: 'Don’t wait for the next vulnerability. Migrate now!',
        badge: 'New!',
      },
      {
        title: 'OSS Support',
        url: 'https://traefik.io/solutions/oss-support/',
        icon: <OssSupportIcon />,
        description: 'Access the engineers who built the code running your infrastructure.',
      },
    ],
  },
  {
    title: 'API Gateway',
    links: [
      {
        title: 'Modern API Gateway',
        url: 'https://traefik.io/solutions/api-gateway/',
        icon: <ApiGatewayIcon />,
        description: 'Centralize security and routing in a single entry point for microservices deployments.',
      },
      {
        title: 'Web Application Firewall',
        url: 'https://traefik.io/solutions/waf/',
        icon: <WebApplicationFirewallIcon />,
        description: 'Protect your APIs from threats with speed and efficiency.',
      },
      {
        title: 'Hardened Secure Image',
        url: 'https://traefik.io/solutions/hardened-secure-image/',
        icon: <HardenedSecureImageIcon />,
        description: 'Distro Zero, memory-safe Go binary with FIPS 140-3',
        badge: 'New!',
      },
      {
        title: 'FIPS 140-3',
        url: 'https://traefik.io/solutions/application-level-fips-140-3/',
        icon: <FipsIcon />,
        description: 'Validated Module in a Compliant Application Out-of-the-Box',
        badge: 'New!',
      },
      {
        title: 'The Triple Gate Pattern',
        url: 'https://traefik.io/solutions/agentic-ai-governance',
        icon: <TripleGateIcon />,
        description: 'Govern AI, MCP, and API traffic under one control plane.',
        badge: 'New!',
      },
    ],
  },
  {
    title: 'AI & MCP Gateway',
    links: [
      {
        title: 'AI Gateway',
        url: 'https://traefik.io/solutions/ai-gateway/',
        icon: <AiGatewayIcon />,
        description: 'Enterprise AI Gateway with Built-In, Responsible AI Guardrails',
      },
      {
        title: 'MCP Gateway',
        url: 'https://traefik.io/solutions/mcp-gateway/',
        icon: <McpGatewayIcon />,
        description: 'Secure Agent-to-Tool Access. No Slowdowns.',
      },
      {
        title: 'Verifiable Agent Evidence',
        url: 'https://traefik.io/solutions/verifiable-agent-evidence/',
        icon: <VerifiableAgentEvidenceIcon />,
        description: 'Prove what your agents did.',
        badge: 'New!',
      },
      {
        title: 'Traefik MCP Server',
        url: 'https://traefik.io/solutions/traefik-mcp-server',
        icon: <TraefikMcpServerIcon />,
        description: 'Understand what happened and why',
        badge: 'New!',
      },
    ],
  },
  {
    title: 'API Management',
    links: [
      {
        title: 'GitOps-Driven API Management',
        url: 'https://traefik.io/solutions/api-management/',
        icon: <GitOpsApiManagementIcon />,
        description: 'Simplifies and Accelerates API lifecycle management.',
      },
      {
        title: 'API Runtime Governance',
        url: 'https://traefik.io/solutions/api-governance/',
        icon: <ApiGovernanceIcon />,
        description: 'Ensure secure, reliable, and compliant APIs by enforcing critical runtime API policies.',
      },
      {
        title: 'Air-Gapped API Management',
        url: 'https://traefik.io/solutions/air-gapped-ai-and-api-management/',
        icon: <AirGappedApiManagementIcon />,
        description: 'Air-gapped AI & API Platform with Policy-as-Code & Zero-Egress Ops.',
      },
      {
        title: 'API Mocking',
        url: 'https://traefik.io/solutions/api-mocking/',
        icon: <ApiMockingIcon />,
        description: 'Create, publish, and consume mock APIs with production-like UX and SLAs.',
      },
    ],
  },
]

export const partnerGroup: LinkGroup<MenuLink> = {
  title: 'Better Together',
  links: [
    {
      title: 'HashiCorp',
      url: 'https://traefik.io/solutions/hashicorp-and-traefik/',
      icon: <HashiCorpIcon />,
      description: 'A comprehensive API gateway for HashiCorp Stack',
    },
    {
      title: 'Microsoft',
      url: 'https://traefik.io/solutions/microsoft-and-traefik/',
      icon: <MicrosoftIcon />,
      description: 'Run your APIs and AI across any infrastructure, any Kubernetes.',
    },
    {
      title: 'Nutanix for Enterprises',
      url: 'https://traefik.io/solutions/nutanix-and-traefik/',
      icon: <NutanixIcon />,
      description: 'A holistic solution for modern AI & API management.',
    },
    {
      title: 'Nutanix for Service Providers',
      url: 'https://traefik.io/solutions/traefik-hub-and-nutanix-for-service-providers',
      icon: <NutanixIcon />,
      description: 'Complete your catalog. Keep the margin.',
    },
    {
      title: 'Oracle OCI',
      url: 'https://traefik.io/solutions/oracle-and-traefik/',
      icon: <OracleIcon />,
      description: 'Full runtime API management without boundaries.',
    },
    {
      title: 'SUSE AI Factory',
      url: 'https://traefik.io/solutions/traefik-and-suse-ai-factory',
      icon: <SuseIcon />,
      description: 'One factory. One runtime. Every call governed.',
    },
    {
      title: 'Spectro Cloud',
      url: 'https://traefik.io/solutions/traefik-hub-spectro-cloud-paletteai',
      icon: <SpectroCloudIcon />,
      description: 'Inference anywhere. Governance everywhere.',
    },
    {
      title: 'VMware',
      url: 'https://traefik.io/solutions/vmware-and-traefik/',
      icon: <VmwareIcon />,
      description: 'One front door for the whole VCF estate',
    },
  ],
}

export const chooseTraefikGroup: LinkGroup<TextLink> = {
  title: 'Why to Choose Traefik',
  links: [
    { title: 'Traefik Labs Manifesto', url: 'https://traefik.io/blog/why-choose-traefik' },
    { title: 'Success Stories', url: 'https://traefik.io/success-stories' },
  ],
}

export const compareGroup: LinkGroup<TextLink> = {
  title: 'Compare Traefik',
  links: [
    { title: 'vs Apigee', url: 'https://traefik.io/compare/traefik-vs-apigee' },
    { title: 'vs AWS', url: 'https://traefik.io/compare/traefik-vs-aws-api-gateway' },
    { title: 'vs Azure', url: 'https://traefik.io/compare/traefik-vs-azure-api-management' },
    { title: 'vs Gravitee', url: 'https://traefik.io/compare/traefik-vs-gravitee' },
    { title: 'vs Kong', url: 'https://traefik.io/compare/traefik-hub-vs-kong' },
    { title: 'vs Tyk', url: 'https://traefik.io/compare/traefik-vs-tyk' },
  ],
}

export const allComparisonsLink: TextLink = { title: 'See more comparisons', url: 'https://traefik.io/compare' }

export const resourceGroups: LinkGroup<TextLink>[] = [
  {
    title: 'Learn',
    links: [
      { title: 'Blog', url: 'https://traefik.io/blog' },
      { title: 'Resource Library', url: 'https://traefik.io/resources' },
      { title: 'Videos', url: 'https://traefik.io/tag/video' },
      { title: 'Glossary', url: 'https://traefik.io/glossary' },
      { title: 'Events', url: 'https://traefik.io/events' },
    ],
  },
  {
    title: 'Community',
    links: [
      { title: 'Plugin Catalog', url: 'https://plugins.traefik.io/' },
      { title: 'Community Forum', url: 'https://community.traefik.io/' },
    ],
  },
]

// Top nav items without a submenu
export const topLinks: TextLink[] = [
  { title: 'Docs', url: 'https://doc.traefik.io/' },
  { title: 'Pricing', url: 'https://traefik.io/pricing' },
]
