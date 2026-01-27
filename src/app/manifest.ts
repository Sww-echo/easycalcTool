export default function manifest() {
  return {
    name: 'EasyCalc - 免费在线计算器',
    short_name: 'EasyCalc',
    description: '免费在线计算器工具，涵盖金融、汇率、单位换算、生活和数学等多种实用计算器。',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#3b82f6',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
