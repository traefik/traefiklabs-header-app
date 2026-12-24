import React from 'react'
import styled from 'styled-components'
import * as MenuColumn from './MenuColumn'
import { MenuLinkItem, MenuLinks, SubLinks } from './MenuLink'
import NavItem, { NavLink } from './NavItem'
import SuccessStoryCard from './SuccessStoryCard'
import {
  allComparisonsLink,
  chooseTraefikGroup,
  compareGroup,
  LinkGroup,
  MenuLink,
  partnerGroup,
  platformProducts,
  resourceGroups,
  solutionGroups,
  topLinks,
} from './menuData'
import { media } from './theme'

const Nav = styled.nav`
  display: none;
  height: 100%;
  margin-left: 70px;

  > ul {
    display: flex;
  }

  ${media.desktop} {
    display: flex;
  }

  ${media.desktopWide} {
    margin-left: 107px;
  }
`

const PlatformGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 24px;
`

const SolutionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 312px));
  gap: 16px;
  padding: 16px;

  ${media.wide} {
    gap: 24px;
    padding: 24px;
  }
`

const PartnersPanel = styled.div`
  padding: 24px;
`

const WhyTraefikGrid = styled.div`
  display: grid;
  grid-template-columns: 256px 192px;
  gap: 48px;
  padding: 24px;
`

const ResourcesPanel = styled.div`
  display: flex;
  gap: 48px;
  padding: 24px;
  white-space: nowrap;
`

const IconLinkColumn = ({ group }: { group: LinkGroup<MenuLink> }) => (
  <div>
    <MenuColumn.Title>{group.title}</MenuColumn.Title>
    <MenuLinks>
      {group.links.map((link) => (
        <MenuLinkItem key={link.url} link={link} />
      ))}
    </MenuLinks>
  </div>
)

// Places a dropdown the given distance to the left of its nav item
const offsetLeft = (px: number): React.CSSProperties => ({ left: 'auto', transform: `translateX(-${px}px)` })

const MainNav = () => (
  <Nav aria-label="Main menu">
    <ul>
      <NavItem name="Platform" menuStyle={{ maxWidth: '1032px' }}>
        <PlatformGrid>
          {platformProducts.map(({ product, subLinks }) => (
            <div key={product.url}>
              <MenuLinks>
                <MenuLinkItem link={product} />
              </MenuLinks>
              <SubLinks links={subLinks} />
            </div>
          ))}
        </PlatformGrid>
      </NavItem>

      <NavItem name="Solutions" menuStyle={{ maxWidth: '1368px' }}>
        <SolutionsGrid>
          {solutionGroups.map((group) => (
            <IconLinkColumn key={group.title} group={group} />
          ))}
        </SolutionsGrid>
      </NavItem>

      <NavItem name="Partners" menuStyle={{ maxWidth: '415px', ...offsetLeft(96) }}>
        <PartnersPanel>
          <IconLinkColumn group={partnerGroup} />
        </PartnersPanel>
      </NavItem>

      <NavItem name="Why Traefik" menuStyle={{ maxWidth: '544px', ...offsetLeft(143) }}>
        <WhyTraefikGrid>
          <div>
            <MenuColumn.Column group={chooseTraefikGroup} />
            <SuccessStoryCard />
          </div>
          <MenuColumn.Column group={compareGroup} buttonLink={allComparisonsLink} />
        </WhyTraefikGrid>
      </NavItem>

      <NavItem name="Resources" menuStyle={{ width: 'auto', ...offsetLeft(104) }}>
        <ResourcesPanel>
          {resourceGroups.map((group) => (
            <MenuColumn.Column key={group.title} group={group} />
          ))}
        </ResourcesPanel>
      </NavItem>

      {topLinks.map((link) => (
        <NavLink key={link.url} link={link} />
      ))}
    </ul>
  </Nav>
)

export default MainNav
