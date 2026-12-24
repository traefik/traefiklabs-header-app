import React from 'react'
import styled from 'styled-components'
import ChevronDown from 'components/nav/ChevronDown'
import { TextLink } from './menuData'
import { colors } from './theme'

type NavItemProps = {
  name: string
  // Position and size of the dropdown
  menuStyle?: React.CSSProperties
  children: React.ReactNode
}

// A top nav item that opens a dropdown menu on hover
const NavItem = ({ name, menuStyle, children }: NavItemProps) => (
  <Wrapper>
    <Title type="button" aria-haspopup="menu" aria-expanded={false}>
      {name}
      <ChevronDown />
    </Title>
    <Menu style={menuStyle}>
      <MenuInner>{children}</MenuInner>
    </Menu>
  </Wrapper>
)

// A top nav item that is a plain link, such as Docs or Pricing
export const NavLink = ({ link }: { link: TextLink }) => (
  <Wrapper>
    <Title as="a" href={link.url}>
      {link.title}
    </Title>
  </Wrapper>
)

const Title = styled.button<{ href?: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.textMuted};

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 2.25;
    color: ${colors.text};
  }
`

// Positioned against the header bar. The padding keeps the menu open while the
// pointer moves from the nav item to the dropdown.
const Menu = styled.div`
  position: absolute;
  z-index: 500;
  top: 100%;
  left: 50%;
  display: none;
  width: 100%;
  max-width: 1080px;
  padding-top: 8px;
  transform: translateX(-50%);
`

const MenuInner = styled.div`
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 9px 46px 8px rgba(0, 0, 0, 0.12),
    0 24px 38px 3px rgba(0, 0, 0, 0.14);
`

const Wrapper = styled.li`
  display: flex;
  margin-left: 24px;

  &:first-child {
    margin-left: 0;
  }

  &:hover {
    ${Menu} {
      display: block;
    }

    ${Title} {
      box-shadow: inset 0 -3px 0 0 ${colors.text};
    }
  }
`

export default NavItem
