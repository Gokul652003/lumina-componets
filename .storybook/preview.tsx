import type { Preview } from '@storybook/react-vite'
import React, { useEffect } from 'react'
import '../src/index.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) || 'light'

      useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        document.body.style.background = 'var(--surface-bg)'
        document.body.style.color = 'var(--text-primary)'
      }, [theme])

      return (
        <div
          data-theme={theme}
          style={{
            background: 'var(--surface-bg)',
            color: 'var(--text-primary)',
            minHeight: '100%',
            padding: '1rem',
            boxSizing: 'border-box',
          }}
        >
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    backgrounds: {
      disable: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
}

export default preview
