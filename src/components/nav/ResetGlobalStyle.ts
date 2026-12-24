import { createGlobalStyle } from 'styled-components'

// The header renders in a shadow root, so these rules never reach the host page.
// Plain element selectors keep them weaker than any component style.
const ResetGlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li, p {
    margin: 0;
    padding: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    margin: 0;
    padding: 0;
    border: 0;
    font-family: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    cursor: pointer;
  }

  svg {
    display: block;
    flex-shrink: 0;
  }
`

export default ResetGlobalStyle
