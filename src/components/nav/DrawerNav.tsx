import React, { useId, useState } from 'react'
import styled from 'styled-components'
import ChevronDown from './ChevronDown'
import * as MenuColumn from './MenuColumn'
import { IconTile, MenuBadge, MenuLinks } from './MenuLink'
import SuccessStoryCard from './SuccessStoryCard'
import {
  allComparisonsLink,
  chooseTraefikGroup,
  compareGroup,
  IconLink,
  partnerGroup,
  platformProducts,
  resourceGroups,
  solutionGroups,
  topLinks,
} from './menuData'
import { colors, media } from './theme'

// Fills the screen under the top bar. The links scroll and the footer with the
// Request Demo button stays at the bottom.
const Drawer = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 64px;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transform: ${({ $isOpen }) => ($isOpen ? 'none' : 'translateY(-8px)')};
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;

  ${media.desktop} {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Nav = styled.nav`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 20px 24px;

  ${media.tablet} {
    padding-right: 24px;
    padding-left: 24px;
  }
`

const SectionItem = styled.li`
  border-bottom: 1px solid ${colors.divider};
`

const MenuItem = styled.button<{ href?: string }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 55px;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  text-align: left;
  color: ${colors.text};

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 1.8;
    transition: transform 0.2s ease;
  }

  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
`

const Submenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 8px 0 24px;

  &[hidden] {
    display: none;
  }
`

const IconAnchor = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.text};

  /* 12px between the icon and the title */
  ${IconTile} {
    margin-right: 4px;
  }
`

const Footer = styled.div`
  flex-shrink: 0;
  padding: 16px 20px;
  padding-bottom: calc(16px + env(safe-area-inset-bottom));
  border-top: 1px solid ${colors.divider};
  background: #fff;

  /* The top bar already has a Request Demo button from this width up */
  ${media.tablet} {
    display: none;
  }
`

const DemoLink = styled.a`
  display: block;
  border-radius: 12px;
  font-size: 14px;
  line-height: 32px;
  text-align: center;
  color: ${colors.buttonText};
  background: ${colors.button};
`

// A menu item that opens and closes its links on tap
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const id = useId()

  return (
    <SectionItem>
      <MenuItem type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setIsOpen(!isOpen)}>
        {title}
        <ChevronDown />
      </MenuItem>
      <Submenu id={id} hidden={!isOpen}>
        {children}
      </Submenu>
    </SectionItem>
  )
}

const IconLinks = ({ title, links }: { title?: string; links: IconLink[] }) => (
  <div>
    {title && <MenuColumn.Title>{title}</MenuColumn.Title>}
    <MenuLinks>
      {links.map((link) => (
        <li key={link.url}>
          <IconAnchor href={link.url}>
            <IconTile>{link.icon}</IconTile>
            <span>{link.title}</span>
            {link.badge && <MenuBadge>{link.badge}</MenuBadge>}
          </IconAnchor>
        </li>
      ))}
    </MenuLinks>
  </div>
)

const platformLinks: IconLink[] = platformProducts.map(({ product, mobileTitle }) => ({
  title: mobileTitle,
  url: product.url,
  icon: product.icon,
}))

type Props = {
  id: string
  isOpen: boolean
  demoLink: string
}

const DrawerNav = ({ id, isOpen, demoLink }: Props) => (
  <Drawer id={id} $isOpen={isOpen}>
    <Nav aria-label="Mobile menu">
      <ul>
        <Section title="Platform">
          <IconLinks links={platformLinks} />
        </Section>

        <Section title="Solutions">
          {solutionGroups.map((group) => (
            <IconLinks key={group.title} title={group.title} links={group.links} />
          ))}
        </Section>

        <Section title="Partners">
          <IconLinks title={partnerGroup.title} links={partnerGroup.links} />
        </Section>

        <Section title="Why Traefik">
          <div>
            <MenuColumn.Column group={chooseTraefikGroup} />
            <SuccessStoryCard />
          </div>
          <MenuColumn.Column group={compareGroup} buttonLink={allComparisonsLink} />
        </Section>

        <Section title="Resources">
          {resourceGroups.map((group) => (
            <MenuColumn.Column key={group.title} group={group} />
          ))}
        </Section>

        {topLinks.map((link) => (
          <SectionItem key={link.url}>
            <MenuItem as="a" href={link.url}>
              {link.title}
            </MenuItem>
          </SectionItem>
        ))}
      </ul>
    </Nav>

    <Footer>
      <DemoLink href={demoLink}>Request Demo</DemoLink>
    </Footer>
  </Drawer>
)

export default DrawerNav
