import React from 'react'
import styled from 'styled-components'
import { IconLink, MenuLink as MenuLinkData } from './menuData'
import { colors } from './theme'

// White raised square that holds a 24px icon
export const IconTile = styled.span.attrs({ 'aria-hidden': true })`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  color: ${colors.textMuted};
  background: #fff;
  box-shadow: 0 4px 6px 0 rgba(0, 0, 0, 0.06), 0 2px 4px 0 rgba(0, 0, 0, 0.15), 0 1px 2px -1px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(0, 0, 0, 0.07);

  svg {
    width: 24px;
    height: 24px;
  }
`

export const MenuBadge = styled.span`
  flex-shrink: 0;
  padding: 0 6px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  color: ${colors.text};
  background: ${colors.badge};
`

export const MenuLinks = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Title = styled.div`
  display: flex;
  /* The badge goes under a long title instead of squeezing it */
  flex-wrap: wrap;
  align-items: center;
  gap: 0 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.text};
`

const Description = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
  color: ${colors.textMuted};
`

const Anchor = styled.a`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 4px;
  border-radius: 8px;
  transition: background-color 0.1s ease;

  &:hover {
    background-color: ${colors.hoverBg};

    ${Title} > span:first-child {
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    ${IconTile} {
      color: ${colors.text};
    }
  }
`

// One icon link in the Platform, Solutions or Partners menu
export const MenuLinkItem = ({ link }: { link: MenuLinkData }) => (
  <li>
    <Anchor href={link.url}>
      <IconTile>{link.icon}</IconTile>
      <div>
        <Title>
          <span>{link.title}</span>
          {link.badge && <MenuBadge>{link.badge}</MenuBadge>}
        </Title>
        <Description>{link.description}</Description>
      </div>
    </Anchor>
  </li>
)

const SubLinkList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0 0 44px;
`

const SubLinkIcon = styled.span.attrs({ 'aria-hidden': true })`
  flex-shrink: 0;
  width: 20px;
  height: 20px;

  svg {
    width: 100%;
    height: 100%;
  }

  /* Keeps lines 1.5px wide when the 24px icons are drawn at 20px */
  svg * {
    vector-effect: non-scaling-stroke;
  }
`

const SubLinkAnchor = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: ${colors.textMuted};

  &:hover {
    font-weight: 500;
    color: ${colors.text};

    span:last-child {
      text-decoration: underline;
      text-underline-offset: 2px;
    }
  }
`

// Smaller links under each product in the Platform menu
export const SubLinks = ({ links }: { links: IconLink[] }) => (
  <SubLinkList>
    {links.map((link) => (
      <li key={link.url}>
        <SubLinkAnchor href={link.url}>
          <SubLinkIcon>{link.icon}</SubLinkIcon>
          <span>{link.title}</span>
        </SubLinkAnchor>
      </li>
    ))}
  </SubLinkList>
)
