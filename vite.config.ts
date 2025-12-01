import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    AutoImport({
      imports: ['vue', 'vue-router'],
      dts: 'src/auto-imports.d.ts'
    }),
    Components({
      resolvers: [VantResolver()],
      dts: 'src/components.d.ts'
    })
  ],
  // H5适配：配置移动端rem适配（可选）
  css: {
    postcss: {
      plugins: [
        require('postcss-pxtorem')({
          rootValue: 37.5, // 设计稿宽度375px（Vant默认37.5）
          propList: ['*'], // 所有属性转rem
          selectorBlackList: ['van-'] // 忽略Vant自带样式
        })
      ]
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }

})
