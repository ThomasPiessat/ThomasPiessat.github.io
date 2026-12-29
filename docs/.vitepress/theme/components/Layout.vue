<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Versions from './Versions.vue'

const { Layout } = DefaultTheme
const { localeIndex } = useData()

const messages = {
  root: { job: 'Software Engineer', company: 'Working for LVCIM', about: 'About Me', aboutLink: '/aboutMe' },
  fr: { job: 'Ingénieur logiciel', company: 'Je travaille chez LVCIM', about: 'À propos de moi', aboutLink: '/fr/aboutMe' }
}
const t = computed(() => messages[localeIndex.value] ?? messages.root)
</script>

<template>
  <Layout>
    <template #home-hero-before>
      <div class="shareCard">
        <h1 class="title">
          <span>Thomas Piessat - {{ t.job }}</span>
        </h1>
        <p class="description">
          {{ t.company }}
        </p>
        <ClientOnly>
          <Versions />
        </ClientOnly>
        <div style="height: 20px;"></div>
        <nav class="button">
        <div class="button-container">
          <ul class="button-menu">
            <li class="button-item"><a :href="t.aboutLink">{{ t.about }}</a></li>
          </ul>
        </div>
       </nav>
  </div>
    </template>
  </Layout>
</template>

<script lang="ts" setup></script>
<style scoped>
.shareCard {
  padding-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.title {
  color : #646cff;
  display: flex;
  align-items: center;
  font-size: 2.2em;
  font-weight: bold;
}
.description {
  margin: 1em 0;
}
.button-item {

  margin-left: 20px;
}

.button-item a {
  color: #fff;
  text-decoration: none;
}

.button-item {
      display: inline-block;
      padding: 16px 32px;
      font-size: 16px;
      color: #fff;
      background-color: #272827;
      border: 1px solid #ccc;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.3s ease;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
.button-item:hover {
  border-color: #646cff;
    }
    
</style>

