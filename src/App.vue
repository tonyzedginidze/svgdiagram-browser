<script setup>
import { ref } from 'vue';
import Makers from './maker/App.vue';
import { cleanSvg, svgDataUrl } from './svg.js';
import { generateDiagram } from './generation-api.mjs';

const extension = globalThis.browser || globalThis.chrome;
const params = new URLSearchParams(location.hash.slice(1));
const initialPrompt = params.get('prompt') || '';
history.replaceState(null, '', location.pathname);
const mode = ref(initialPrompt ? 'ai' : 'makers');
const prompt = ref(initialPrompt.slice(0, 2000));
const apiKey = ref('');
const rememberKey = ref(false);
const svg = ref('');
const busy = ref(false);
const error = ref('');
extension.storage.local.get('apiKey').then(result => { if (result.apiKey) { apiKey.value = result.apiKey; rememberKey.value = true; } });

function save({ svg: value, name }) {
  const link = document.createElement('a');
  link.href = svgDataUrl(value);
  link.download = `${(name || 'diagram').replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'diagram'}.svg`;
  link.click();
}

async function generate() {
  if (busy.value || !apiKey.value.trim() || prompt.value.trim().length < 3) return;
  error.value = '';
  try {
    const allowed = !extension.runtime.getManifest().browser_specific_settings?.gecko || await extension.permissions.request({ data_collection: ['authenticationInfo', 'websiteContent'] });
    if (!allowed) { error.value = 'Permission is required to send your prompt and API key.'; return; }
    busy.value = true;
    if (rememberKey.value) await extension.storage.local.set({ apiKey: apiKey.value.trim() });
    else await extension.storage.local.remove('apiKey');
    svg.value = cleanSvg(await generateDiagram(apiKey.value.trim(), prompt.value.trim()));
  } catch (cause) { error.value = cause.message || 'Could not generate the diagram.'; }
  finally { busy.value = false; }
}
</script>

<template>
  <main class="browser-app">
    <header><h1>SVG Diagram</h1><p>Create a diagram and save it as SVG.</p></header>
    <nav class="sd-tabs" aria-label="Creation method"><button :aria-pressed="mode === 'makers'" @click="mode = 'makers'">Free makers</button><button :aria-pressed="mode === 'ai'" @click="mode = 'ai'">AI generation</button></nav>
    <Makers v-if="mode === 'makers'" maker-only target="Save your diagram as an SVG file" insert-label="Save SVG" :insert="save" />
    <section v-else class="ai-panel">
      <p>Generate with an SVG Diagram Power or Max API key. Each generation uses a diagram credit.</p>
      <label class="sd-field"><span>API key</span><input v-model="apiKey" type="password" autocomplete="off" /></label>
      <label class="sd-check"><input v-model="rememberKey" type="checkbox" /> Remember the key in this browser's extension storage.</label>
      <label class="sd-field"><span>Describe your diagram</span><textarea v-model="prompt" maxlength="2000" rows="5" /></label>
      <p class="sd-muted">When you generate, your prompt and API key are sent to svgdiagram.ai. Selected text stays in the extension until you generate. <a href="https://svgdiagram.ai/privacy" target="_blank" rel="noreferrer">Privacy</a></p>
      <button class="mod-cta" :disabled="busy || !apiKey.trim() || prompt.trim().length < 3" @click="generate">{{ busy ? 'Generating…' : 'Generate diagram' }}</button>
      <p v-if="error" role="alert">{{ error }}</p>
      <div v-if="svg" class="sd-preview"><img :src="svgDataUrl(svg)" alt="Generated diagram preview" /></div>
      <button v-if="svg" @click="save({ svg, name: prompt })">Save SVG</button>
    </section>
  </main>
</template>
