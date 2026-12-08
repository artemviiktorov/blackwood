import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { defineConfig, runnerImport } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [{
    name: 'blackwood-static-html',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      async handler(html, { bundle }) {
        const { module } = await runnerImport('./src/App.tsx', { configFile: false, mode })
        const page = renderToString(createElement(module.default))
        const document = html.replace('<div id="root"></div>', () => '<div id="root">' + page + '</div>')

        // This single-page site uses one small stylesheet. Inline its built version
        // so the first paint does not depend on a separate CSS request.
        return document.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g, (tag, file) => {
          const stylesheet = bundle?.[file]
          return stylesheet?.type === 'asset' ? '<style>' + stylesheet.source + '</style>' : tag
        })
      },
    },
  }],
}))
