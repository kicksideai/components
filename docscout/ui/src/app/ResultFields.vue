<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import {computed,ref} from 'vue'
import {Icon} from '@iconify/vue'
import {groupTree} from '../config'
import {verificationLabel,type PageRange,type Value} from '../models'
import FieldGroups from './FieldGroups.vue'
import FieldFailure from './FieldFailure.vue'
import NestedValue from './NestedValue.vue'
const props=defineProps<{fields:Value[];pageRange?:PageRange}>()
const groups=computed(()=>groupTree(props.fields.map(f=>f.path)))
const open=ref<string>()
const percent=(n:number)=>`${Math.round(n*100)}%`
const complex=(value:unknown)=>value!==null&&typeof value==='object'
const preview=(value:unknown)=>Array.isArray(value)?`${value.length} items`:complex(value)?`${Object.keys(value as object).length} properties`:value===null||value===undefined?'—':String(value)
const tone=(c:number)=>c>=.9?'high':c>=.7?'mid':'low'
const missingLabel=(field:Value)=>field.codes?.includes('missing_in_sections')?'Not in the selected sections'+(props.pageRange?' of the searched pages':''):'Not in the document'
const budgetExceeded=(field:Value)=>{
 const details=field.error?.details
 return !!details&&typeof details==='object'&&'code' in details&&details.code==='context_budget_exceeded'
}
const completeness=(field:Value)=>field.complete===true?'Complete':field.complete===false?'Incomplete':'Unknown'
// A value no check verified or rejected is unchecked, as the run summary counts it; a rejected value carries the check's reason.
const unchecked=(field:Value)=>!field.failed&&!field.verified&&!field.reason
const rejected=(field:Value)=>!field.failed&&!field.verified&&!!field.reason
const allUnchecked=computed(()=>props.fields.some(f=>!f.failed)&&props.fields.every(f=>f.failed||unchecked(f)))
// A card shows a status chip only when the value differs from the rest and needs the reader's attention.
const needsAttention=(field:Value)=>!field.failed&&(rejected(field)||(!field.missing&&field.complete===false)||!!field.codes?.includes('context_budget_partial'))
const verificationText=(field:Value)=>field.verified?'Verified':unchecked(field)?'Not checked':'Not verified'
const shown=(field:Value)=>field.failed?(budgetExceeded(field)?'Context budget exceeded':'Failed'):field.missing?missingLabel(field):preview(field.value)
</script>
<template>
    <p v-if="allUnchecked" class="verify-note" role="status"><Icon icon="tabler:shield-off"/><slot name="unchecked">Not verified: no check ran on these values.</slot></p>
    <div class="value-list"><FieldGroups :node="groups"><template #default="{index}"><template v-for="field in [fields[index]]" :key="field.path"><div class="value-row" :class="{open:open===field.path}">
      <button type="button" class="value-main" :aria-expanded="open===field.path" @click="open=open===field.path?undefined:field.path">
       <span class="value-name" :title="field.path">{{field.name}}</span>
       <span v-if="!field.failed&&!field.missing" class="confidence" :class="tone(field.confidence)" :title="`Confidence ${percent(field.confidence)}`">{{percent(field.confidence)}}</span>
       <span class="value-text" :class="{missing:field.missing}" :title="shown(field)">{{shown(field)}}</span>
       <span v-if="needsAttention(field)" class="value-checks"><span v-if="rejected(field)" class="chip warn" :title="field.reason"><Icon icon="tabler:shield-question"/>Check</span>
       <span v-if="!field.missing&&field.complete===false" class="chip warn">Incomplete</span>
       <span v-if="field.codes?.includes('context_budget_partial')" class="chip warn" aria-label="Context">Partial context</span></span>
       <Icon :icon="open===field.path?'tabler:chevron-up':'tabler:chevron-down'" class="value-caret"/>
      </button>
      <NestedValue v-if="open===field.path&&!field.failed&&!field.missing&&complex(field.value)" class="structured-value" :value="field.value" :schema="field.value_schema"/>
      <FieldFailure v-if="field.failed" :error="field.error"/>
      <div v-if="!field.failed" v-show="open===field.path" class="evidence">
       <p class="value-facts">
        <span><span class="fact-label">Verification</span><span aria-label="Verification">{{verificationText(field)}}</span></span>
        <span v-if="field.verification"><span class="fact-label">Method</span><span aria-label="Verification method">{{verificationLabel(field.verification)}}</span></span>
        <span v-if="!field.missing"><span class="fact-label">Completeness</span><span aria-label="Completeness">{{completeness(field)}}</span></span>
       </p>
       <blockquote v-for="(e,i) in field.evidence" :key="i" :class="{unfound:e.found===false}"><p>“{{e.quote}}”</p><cite>{{e.section}}<template v-if="e.page!==undefined&&e.page!==null"> · Page {{e.page}}</template><template v-if="e.found===false"> · not found word for word in the document</template></cite></blockquote>
       <p v-if="!field.evidence.length" class="muted">No evidence.</p>
       <p v-if="field.reason" class="muted">{{field.reason}}</p>
      </div>
    </div></template></template></FieldGroups></div>
</template>
