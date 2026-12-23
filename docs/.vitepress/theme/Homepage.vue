<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  PhArrowRight, PhArrowUpRight, PhBookOpen, PhBuildings, PhCheck, PhCode,
  PhDesktop, PhHardDrives, PhHouse, PhTerminalWindow, PhUser, PhWifiHigh,
} from '@phosphor-icons/vue'

const networks = [
  { id: 'work', label: '公司 Wi-Fi', icon: PhBuildings },
  { id: 'home', label: '家庭网络', icon: PhHouse }
]
const models = [
  { id: 'personal', label: '个人模型', icon: PhUser, route: '个人账号' },
  { id: 'code', label: '团队编程模型', icon: PhCode, route: '公司网关' },
  { id: 'general', label: '团队通用模型', icon: PhBuildings, route: '公司网关' }
]
const products = [
  { name: 'Server', status: '内部试用', icon: PhHardDrives, link: '/server.html',
    description: '自托管模型网关，集中保管供应商密钥。' },
  { name: 'Desktop', status: '原型验证', icon: PhDesktop, link: '/progress.html#desktop',
    description: '已支持检测本机开发工具，正在验证联网发现与模型切换。' },
  { name: 'CLI', status: '规划中', icon: PhTerminalWindow, link: '/progress.html#cli',
    description: '为终端用户设计，正在征集首批命令。' }
]

const network = ref('work')
const selected = ref<string | null>('code')
const available = computed(() => network.value === 'work' ? models : models.slice(0, 1))
const current = computed(() => available.value.find(m => m.id === selected.value))
function switchTo(id: string) {
  network.value = id
  // Never silently move a company request to a personal account.
  if (!current.value) selected.value = null
}
</script>

<template>
  <main>
    <section class="signal">
      <div class="wrap intro">
        <div>
          <p class="eyebrow"><PhWifiHigh :size="20" weight="bold" /> AIRAI · 团队模型网关</p>
          <h1>连上公司 Wi-Fi，<br><span>就能用公司模型。</span></h1>
          <p class="lead">在熟悉的开发工具里选择团队或个人模型。<br>公司统一管理密钥，个人账号照常使用。</p>
          <div class="links">
            <a class="primary" href="/start.html">快速开始 <PhArrowRight weight="bold" /></a>
            <a href="/how-it-works.html"><PhBookOpen /> 工作原理</a>
          </div>
        </div>

        <section class="demo" aria-label="模型分流交互演示">
          <div class="bar">
            <strong><img src="/airai.svg" alt="" width="32" height="32"> AirAI Desktop</strong>
            <span>交互演示</span>
          </div>
          <div class="networks" role="group" aria-label="模拟切换网络">
            <button v-for="item in networks" :key="item.id" :aria-pressed="network === item.id"
                    @click="switchTo(item.id)">
              <component :is="item.icon" :size="18" />{{ item.label }}
            </button>
          </div>
          <div class="models" role="group" aria-label="选择模型">
            <p>可用模型 <span>{{ available.length }}</span></p>
            <button v-for="m in available" :key="m.id" :aria-pressed="selected === m.id" @click="selected = m.id">
              <component :is="m.icon" :size="19" />
              {{ m.label }}
              <PhCheck v-if="selected === m.id" weight="bold" class="check" :size="18" />
            </button>
            <p v-if="network === 'home'" class="note">已离开公司网络，团队模型已收起。</p>
          </div>
          <div class="route" role="status">
            <template v-if="current">
              <span>{{ current.label }}</span><PhArrowRight :size="17" /><strong>{{ current.route }}</strong>
            </template>
            <span v-else>公司请求已停止，请自行选择个人模型。</span>
          </div>
        </section>
      </div>
    </section>
    <section class="wrap product">
      <div class="heading">
        <h2>AirAI 产品进展</h2>
        <a href="/progress.html">查看计划 <PhArrowRight /></a>
      </div>
      <p>自动接入仍在验证中。上方演示仅在浏览器内模拟，不读取真实网络，也不会发送模型请求。</p>
      <a v-for="p in products" :key="p.name" :href="p.link" class="product-link">
        <component :is="p.icon" :size="28" :weight="'regular'" />
        <h3>AirAI {{ p.name }}</h3>
        <span>{{ p.status }}</span>
        <p>{{ p.description }}</p>
        <PhArrowUpRight :size="20" />
      </a>
    </section>
  </main>
</template>
