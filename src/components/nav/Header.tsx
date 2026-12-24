import React, { useState, useEffect, useMemo } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import Logo from 'components/Logo'
import Link from 'components/Link'
import SkipLink from 'components/Link/Skip'
import MainNav from 'components/nav/MainNav'
import DrawerNav from 'components/nav/DrawerNav'
import { ReactComponent as CloseIcon } from 'images/menu/icon-close.svg'
import { ReactComponent as MenuIcon } from 'images/menu/icon-menu.svg'
import { ReactComponent as SearchIcon } from 'images/menu/icon-search.svg'
import { colors, DESKTOP_QUERY, media } from './theme'

const MOBILE_MENU_ID = 'mobile-menu'

const Wrapper = styled.header`
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  width: 100%;
  font-family: Rubik, sans-serif;
`

// The dropdown menus are positioned against this bar. It sits above the mobile
// menu, so its shadow shows on top of it.
const Bar = styled.div<{ $isCompact: boolean }>`
  position: relative;
  z-index: 1;
  height: ${({ $isCompact }) => ($isCompact ? '52px' : '64px')};
  background: #fff;
  box-shadow: 0 1px 6px 0 rgba(0, 0, 0, 0.09);
  transition: height 0.1s;
`

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1274px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;

  ${media.tablet} {
    padding: 0 24px;
  }
`

const Group = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
`

const SearchButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-right: 4px;
  padding: 6px;
  border-radius: 9999px;
  color: #12162a;

  &:hover {
    color: #03192d;
    background: #f8faff;
  }

  ${media.tablet} {
    margin-right: 10px;
  }
`

const DemoButton = styled.a`
  display: none;
  padding: 0 16px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 32px;
  white-space: nowrap;
  color: ${colors.buttonText};
  background: ${colors.button};

  ${media.tablet} {
    display: block;
  }
`

// The -6px lines the 24px icon up with the edge of the page
const MenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-right: -6px;
  color: ${colors.text};

  ${media.tablet} {
    margin-left: 16px;
  }

  ${media.desktop} {
    display: none;
  }
`

// HACK: Menu component is adding inline styles to the body avoiding to use onMouseEnter event correctly
// Side effect: Menu component is now stateless, DropdownMenu is not working anymore (stateful component)
const GlobalStyle = createGlobalStyle`
  body {
    pointer-events: auto !important;
    overflow-x: hidden;
    overflow-y: auto !important;
    padding: 0 !important;
  }
`

const Header = ({ product }: { product?: string }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isHeaderScrolled, setHeaderScrolled] = useState(false)

  const demoLink = useMemo(() => {
    if (product === 'hub') return 'https://info.traefik.io/traefik-hub-signup'

    return 'https://info.traefik.io/en/request-demo'
  }, [product])

  useEffect(() => {
    const adjustHeaderHeight = function () {
      const breakpoint = 40

      if (document.body.scrollTop > breakpoint || document.documentElement.scrollTop > breakpoint) {
        setHeaderScrolled(true)
      } else {
        setHeaderScrolled(false)
      }
    }
    window.addEventListener('scroll', adjustHeaderHeight)
    return () => {
      window.removeEventListener('scroll', adjustHeaderHeight)
    }
  }, [])

  // While the mobile menu is open, stop the page behind it from scrolling, and
  // close the menu on Escape or when the desktop menu takes over
  useEffect(() => {
    if (!isDrawerOpen) return

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeDrawer = () => setIsDrawerOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer()
    }
    const pageStyle = document.documentElement.style
    const previousOverflowY = pageStyle.overflowY

    pageStyle.overflowY = 'hidden'
    desktop.addEventListener('change', closeDrawer)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      pageStyle.overflowY = previousOverflowY
      desktop.removeEventListener('change', closeDrawer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isDrawerOpen])

  return (
    <>
      <GlobalStyle />
      <SkipLink />
      <Wrapper>
        {/* The bar keeps its full height above the open mobile menu */}
        <Bar $isCompact={isHeaderScrolled && !isDrawerOpen}>
          <Container>
            <Group>
              <Link href="https://traefik.io" aria-label="Traefik Labs">
                <Logo traefikLabs />
              </Link>
              <MainNav />
            </Group>
            <Group>
              <SearchButton href="https://traefik.io/search" title="Search" aria-label="Search">
                <SearchIcon aria-hidden="true" />
              </SearchButton>
              <DemoButton href={demoLink}>Request Demo</DemoButton>
              <MenuButton
                type="button"
                aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isDrawerOpen}
                aria-controls={MOBILE_MENU_ID}
                onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              >
                {isDrawerOpen ? <CloseIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
              </MenuButton>
            </Group>
          </Container>
        </Bar>
        <DrawerNav id={MOBILE_MENU_ID} isOpen={isDrawerOpen} demoLink={demoLink} />
      </Wrapper>
    </>
  )
}

export default Header
