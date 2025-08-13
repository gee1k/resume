import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'

export default defineUserConfig({
  lang: 'zh-CN',
  title: '金守旺 - 个人简历',
  description: '金守旺的个人简历 - 前端工程师',
  
  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { name: 'keywords', content: '金守旺,前端工程师,Vue,JavaScript,TypeScript,简历' }],
  ],

  theme: defaultTheme({
    logo: null,
    navbar: false,
    sidebar: false,
    contributors: false,
    lastUpdated: false,
    editLink: false,
  }),

  bundler: viteBundler(),
})
