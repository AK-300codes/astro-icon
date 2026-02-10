<script setup lang="ts">
import { computed, onMounted, onServerPrefetch, ref, watch } from 'vue';
import type { IconSize } from '../types';

export interface BaseIconProps {
  name: string;
  iconPath?: string;
  size?: IconSize;
}

const props = withDefaults(defineProps<BaseIconProps>(), {
  iconPath: '/icons',
  size: 'md',
});

const sizeClasses: Record<IconSize, string> = {
  '2xs': 'w-3 min-w-3 h-3',
  'xs': 'w-4 min-w-4 h-4',
  'sm': 'w-5 min-w-5 h-5',
  'md': 'w-6 min-w-6 h-6',
  'lg': 'w-8 min-w-8 h-8',
  'xl': 'w-10 min-w-10 h-10',
  '2xl': 'w-12 min-w-12 h-12',
  '3xl': 'w-16 min-w-16 h-16',
  'auto': '',
};

const iconClasses = computed(() => sizeClasses[props.size]);

const svgHtml = ref('');
const spanRef = ref<HTMLElement | null>(null);
const isServer = typeof window === 'undefined';
const notFound = '<svg xmlns="http://www.w3.org/2000/svg" fill="#abc" viewBox="0 0 256 256"><path d="M48,48V208H80a8,8,0,0,1,0,16H40a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16ZM216,32H176a8,8,0,0,0,0,16h32V208H176a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Z"></path></svg>'

async function getSvgContent(name: string): Promise<string> {
  const warnNotFound = () => console.warn(`[astro-icon] Icon "${name}" not found at ${props.iconPath}/${name}.svg`);

  if (isServer) {
    const path = await import('path');
    const fs = await import('fs/promises');

    try {
      const filePath = path.join(process.cwd(), 'public', props.iconPath, `${name}.svg`);
      return await fs.readFile(filePath, 'utf8');
    } catch {
      warnNotFound();
      return notFound;
    }
  } else {
    try {
      const res = await fetch(`${props.iconPath}/${name}.svg`);
      if (res.ok) return await res.text();
      throw new Error();
    } catch {
      warnNotFound();
      return notFound
    }
  }
}

// SSR - prefetch before render
if (isServer) {
  onServerPrefetch(async () => {
    svgHtml.value = await getSvgContent(props.name);
  });
}

// Client-side - watch for prop changes
watch(
  () => props.name,
  async (newName) => {
    svgHtml.value = await getSvgContent(newName);
  },
);

onMounted(async () => {
  // On client mount, if spanRef is still empty, fetch content for initial prop value
  if (!spanRef.value?.innerHTML.length) {
    svgHtml.value = await getSvgContent(props.name);
  }
});
</script>

<template>
  <span ref="spanRef" class="inline-flex justify-content align-center" :class="iconClasses" v-html="svgHtml" />
</template>

<style scoped>
:deep(svg) {
  width: 100%;
  height: 100%;
}
</style>
