import { defineConfig } from 'vitepress'

const guide = [
  { text: '快速开始', link: '/start' },
  { text: '工作原理', link: '/how-it-works' },
  { text: '产品进度', link: '/progress' },
]
const server = [
  { text: '部署与配置', link: '/server' },
  { text: '接口参考', link: '/api' },
]
const github = 'https://github.com/AirAI-HQ'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AirAI',
  description: '团队自托管的模型网关。了解如何接入团队模型、保留个人账号，查看 AirAI Server、Desktop 和 CLI 的进度。',
  appearance: { initialValue: 'dark' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/airai.svg' }],
    ['meta', { property: 'og:site_name', content: 'AirAI' }],
    ['meta', { name: 'theme-color', content: '#061426' }],
  ],
  sitemap: { hostname: 'https://airai-hq.github.io' },
  themeConfig: {
    logo: '/airai.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '文档', link: '/start', activeMatch: '^/(start|how-it-works|server|api)' },
      guide[2],
      { text: '反馈', link: github + '/.github/issues' },
    ],
    socialLinks: [{ icon: 'github', link: github, ariaLabel: 'AirAI GitHub' }],
    sidebar: [
      { text: '了解 AirAI', items: guide },
      { text: 'AirAI Server', items: server },
    ],
    search: {
      provider: 'local',
      options: {
        miniSearch: { options: {
          tokenize: (text: string) => text.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]/g) || [],
        }, searchOptions: { combineWith: 'AND' } },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关文档', resetButtonTitle: '清除搜索',
            displayDetails: '显示摘要', backButtonTitle: '返回',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    outline: { label: '本页内容' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '目录', returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观', lightModeSwitchTitle: '切换到浅色', darkModeSwitchTitle: '切换到深色',
    notFound: { title: '页面不存在', quote: '请检查链接，或回到首页浏览产品和文档。', linkText: '回到首页' },
    footer: { message: 'AirAI · Connect to Wi-Fi. Access AI.' }
  }
})
