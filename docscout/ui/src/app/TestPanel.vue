<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import {computed,ref,watch} from 'vue'
import {Icon} from '@iconify/vue'
import Button from 'primevue/button'
import UploadPicker from './UploadPicker.vue'
import ResultFields from './ResultFields.vue'
import {stageIcons,stageLabels,type StageKey} from '../config'
import type {Extraction} from '../models'
const props=defineProps<{result:Extraction|null;retention:string;running?:boolean;canRun?:boolean;canEdit?:boolean}>()
const emit=defineEmits<{run:[upload_id:string];configure:[]}>()
const upload=ref('')
const seconds=(ms:number)=>`${(ms/1000).toFixed(1)}s`
const longest=computed(()=>Math.max(1,...(props.result?.trace.map(t=>t.duration_ms)??[1])))
const extra:Record<string,{label:string;icon:string}>={read:{label:'Read document',icon:'tabler:file-text'},highlight:{label:'Highlighter',icon:'tabler:highlight'}}
const label=(kind:string)=>extra[kind]?.label??stageLabels[kind as StageKey]??kind
const icon=(kind:string)=>extra[kind]?.icon??stageIcons[kind as StageKey]??'tabler:point'
// Steps stay folded below the values; a run with a failed step opens them, since they explain the failure.
const stepsOpen=ref(false)
const verifyRan=computed(()=>!!props.result?.trace.some(t=>t.kind==='verify'))
watch(()=>props.result?.run_id,()=>{stepsOpen.value=!!props.result?.trace.some(t=>t.status==='failed')},{immediate:true})
</script>
<template>
 <div class="test">
  <section class="run-bar">
   <div class="run-input"><UploadPicker :value="upload" @select="upload=$event"/></div>
   <Button :label="running?'Extracting…':'Run extraction'" :loading="running" :disabled="!upload||running||!canRun" @click="emit('run',upload)"/>
   <p class="muted run-note">{{canRun?'':'Add fields in the Builder first. '}}Processed documents and runs expire after {{retention}}.</p>
  </section>
  <p v-if="!result" class="empty">No extraction results yet.</p>
  <p v-if="result?.status==='failed'" class="run-failed" role="alert"><Icon icon="tabler:alert-triangle"/>The run stopped: {{result.error}}</p>
  <p v-if="result?.status==='partial'" class="eval-warning" role="status"><Icon icon="tabler:alert-triangle"/>Partial result · Some fields failed. Successful values are available below.</p>
  <template v-if="result">
   <section class="block">
    <header class="block-head"><h2 class="block-title">Values</h2><span class="muted push">{{result.tokens.toLocaleString()}} tokens · {{seconds(result.duration_ms)}}<template v-if="result.page_range"> · Pages {{result.page_range.first}}–{{result.page_range.last}}</template><template v-else-if="result.pages"> · {{result.pages}} pages</template></span></header>
    <ResultFields :fields="result.fields" :page-range="result.page_range"><template v-if="!verifyRan" #unchecked>Not verified: this configuration has no Verify step.<button v-if="canEdit" type="button" class="kx-btn kx-btn-ghost kx-focus-halo sm" @click="emit('configure')">Add verification in the Builder</button></template></ResultFields>
   </section>
   <section class="block steps">
    <header class="block-head"><button type="button" class="collapse" :aria-expanded="stepsOpen" aria-controls="steps-body" @click="stepsOpen=!stepsOpen"><Icon :icon="stepsOpen?'tabler:chevron-down':'tabler:chevron-right'"/><h2>Steps</h2><span class="count">{{result.trace.length}}</span></button></header>
    <ol v-if="stepsOpen" id="steps-body" class="timeline">
     <li v-for="(step,i) in result.trace" :key="i" :class="step.status">
      <span class="tl-icon"><Icon :icon="icon(step.kind)"/></span>
      <div class="tl-main">
       <div class="tl-head"><strong>{{label(step.kind)}}</strong><span class="muted push">{{seconds(step.duration_ms)}}</span></div>
       <span class="tl-bar"><span :style="{width:`${Math.max(4,step.duration_ms/longest*100)}%`}"/></span>
       <p class="muted">{{step.scope}}<template v-if="step.pages"> · Pages {{step.pages.first}}–{{step.pages.last}}</template><template v-if="step.model"> · {{step.model}}</template> · {{(step.input_tokens+step.output_tokens).toLocaleString()}} tokens</p>
       <p v-if="step.message" class="tl-msg">{{step.message}}</p>
       <div v-if="step.queries?.length" class="chips"><span v-for="q in step.queries" :key="q" class="chip">{{q}}</span></div>
      </div>
     </li>
    </ol>
   </section>
  </template>
 </div>
</template>
