import React from 'react'
import styled from 'styled-components'
import useGetLastPost from 'hooks/use-get-last-post'
import { colors } from './theme'

// Shown until the latest story is fetched, or if the request fails
const fallbackStory = {
  title: 'How SERVICE-REISEN Modernized a 30-Year-Old Travel Platform with Traefik Hub',
  slug: 'service-reisen-case-study',
  feature_image:
    'https://storage.ghost.io/c/9f/0d/9f0dcb4f-3eeb-4186-b453-8ff9bae963b2/content/images/2026/09/service-reisen-logo.jpg',
}

// Bordered card with the latest success story, in the Why Traefik menu
const SuccessStoryCard = () => {
  const post = useGetLastPost('success-stories')
  const story = post?.slug ? post : fallbackStory

  return (
    <Card href={`https://traefik.io/success-stories/${story.slug}`}>
      {story.feature_image && <img src={story.feature_image} alt="" loading="lazy" />}
      <p>{story.title}</p>
    </Card>
  )
}

const Card = styled.a`
  display: block;
  margin-top: 24px;
  padding: 16px;
  border: 1px solid rgba(4, 8, 27, 0.25);
  border-radius: 8px;

  img {
    display: block;
    width: 163px;
    height: auto;
    margin: 0 auto 24px;
  }

  p {
    font-size: 14px;
    font-weight: 500;
    line-height: 16px;
    color: ${colors.textMuted};
  }

  &:hover p {
    color: ${colors.text};
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`

export default SuccessStoryCard
