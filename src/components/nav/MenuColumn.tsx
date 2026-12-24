import React from 'react'
import styled from 'styled-components'
import { LinkGroup, TextLink } from './menuData'
import { colors } from './theme'

// Small grey uppercase title above a column of menu links
export const Title = styled.p`
  margin: 0 0 17px;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 2.18px;
  text-transform: uppercase;
  color: ${colors.textMuted};
`

const Links = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Anchor = styled.a`
  display: block;
  width: fit-content;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${colors.textMuted};

  &:hover {
    color: ${colors.text};
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`

const ButtonAnchor = styled(Anchor)`
  padding: 8px;
  border-radius: 8px;
  white-space: nowrap;
  background: ${colors.hoverBg};
`

type ColumnProps = {
  group: LinkGroup<TextLink>
  // Grey link at the end of the column, such as "See more comparisons"
  buttonLink?: TextLink
}

// A titled column of text links
export const Column = ({ group, buttonLink }: ColumnProps) => (
  <div>
    <Title>{group.title}</Title>
    <Links>
      {group.links.map((link) => (
        <li key={link.url}>
          <Anchor href={link.url}>{link.title}</Anchor>
        </li>
      ))}
      {buttonLink && (
        <li>
          <ButtonAnchor href={buttonLink.url}>{buttonLink.title}</ButtonAnchor>
        </li>
      )}
    </Links>
  </div>
)
