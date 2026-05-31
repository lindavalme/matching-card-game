import '../src/styles/globals.css'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import { MotionConfig } from 'framer-motion'

export const decorators = [
  // Toggles [data-theme="dark"] on the preview root — matches our CSS
  withThemeByDataAttribute({
    themes: {
      light: '',
      dark: 'dark',
    },
    defaultTheme: 'light',
    attributeName: 'data-theme',
  }),

  // Disable animations in stories so they don't interfere with visual review
  (Story) => (
    <MotionConfig reducedMotion="always">
      <div style={{ padding: 24, backgroundColor: 'var(--bg-app)', minHeight: '100vh' }}>
        <Story />
      </div>
    </MotionConfig>
  ),
]

export const parameters = {
  backgrounds: { disable: true },
  layout: 'fullscreen',
}
