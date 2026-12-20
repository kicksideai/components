// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {describe,it,expect} from 'vitest'
import {mount} from '@vue/test-utils'
import ResultFields from './ResultFields.vue'
import type {Value} from '../models'
const field:Value={name:'total',path:'invoice.total',value:1250,confidence:1,verified:false,missing:false,evidence:[]}
describe('Verification reasons',()=>{
 for(const reason of ['Quote does not support the value','A quote is not in the document','Value is not a date in the format YYYY-MM-DD','Structured reply does not match its schema']){
  it(`shows the saved reason: ${reason}`,async()=>{
   const w=mount(ResultFields,{props:{fields:[{...field,reason}]}})
   expect(w.get('.value-text').text()).toBe('1250')
   expect(w.get('.chip').text()).toBe('Check')
   expect(w.get('.chip').attributes('title')).toBe(reason)
   await w.get('.value-main').trigger('click')
   expect(w.get('.evidence').isVisible()).toBe(true)
   expect(w.get('.evidence').text()).toContain(reason)
  })
 }
 it('treats an unverified field without a reason as not checked',async()=>{
  const w=mount(ResultFields,{props:{fields:[field]}})
  expect(w.find('.value-checks').exists()).toBe(false)
  await w.get('.value-main').trigger('click')
  expect(w.get('.evidence [aria-label="Verification"]').text()).toBe('Not checked')
  expect(w.get('.value-text').text()).toBe('1250')
 })
 it('does not label verified or failed fields with a missing reason',async()=>{
  for(const saved of [{...field,verified:true},{...field,failed:true}]){
   const w=mount(ResultFields,{props:{fields:[saved]}})
   await w.get('.value-main').trigger('click')
   expect(w.text()).not.toContain('No reason recorded')
  }
 })
})

describe('Missing value scope',()=>{
 for(const pageRange of [undefined,{first:1,last:1}]){
  it(`labels selected sections with page range ${JSON.stringify(pageRange)}`,()=>{
   const w=mount(ResultFields,{props:{fields:[{...field,value:undefined,missing:true,codes:['missing_in_sections']}],pageRange}})
   expect(w.get('.value-text').text()).toBe('Not in the selected sections'+(pageRange?' of the searched pages':''))
  })
  for(const codes of [undefined,[],['no_passage']]){
   it(`keeps the missing label without the scoped code ${JSON.stringify(codes)} and range ${JSON.stringify(pageRange)}`,()=>{
    const w=mount(ResultFields,{props:{fields:[{...field,value:undefined,missing:true,codes}],pageRange}})
    expect(w.get('.value-text').text()).toBe('Not in the document')
   })
  }
 }
})

describe('Context budget outcomes',()=>{
 it('labels a budget-exhausted field separately from a missing value',()=>{
  const budget={...field,path:'budget',failed:true,missing:false,error:{kind:'INVALID',message:'Extraction exceeds the available context',retryable:false,details:{code:'context_budget_exceeded',estimated_tokens:900,available_tokens:400}}}
  const w=mount(ResultFields,{props:{fields:[budget]}})
  expect(w.get('.value-text').text()).toBe('Context budget exceeded')
  expect(w.get('[data-error-code="context_budget_exceeded"]').text()).toContain('Context budget exceeded')
  expect(w.text()).not.toContain('Not in the document')
 })
 it('shows partial context without changing a verified value into a check',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,verified:true,codes:['context_budget_partial']}]}})
  expect(w.get('[aria-label="Context"]').text()).toBe('Partial context')
  expect(w.findAll('.value-checks .chip').map(c=>c.text())).toEqual(['Partial context'])
  expect(w.get('.value-main').attributes('title')).toBeUndefined()
 })
})

describe('Completeness judgments',()=>{
 for(const [complete,label] of [[true,'Complete'],[false,'Incomplete'],[undefined,'Unknown']] as const){
  it(`shows ${label} in the opened card`,async()=>{
   const w=mount(ResultFields,{props:{fields:[{...field,verified:true,complete}]}})
   await w.get('.value-main').trigger('click')
   expect(w.get('.evidence [aria-label="Completeness"]').text()).toBe(label)
  })
 }
 it('omits completeness for missing and failed fields',async()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,missing:true},{...field,path:'failed',failed:true}]}})
  for(const row of w.findAll('.value-main'))await row.trigger('click')
  expect(w.find('[aria-label="Completeness"]').exists()).toBe(false)
 })
})

describe('Dense field grid',()=>{
 const long='Northwind Traders International Holdings Limited Liability Company'
 it('gives each cut label and value its full text on hover',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,name:'policy_holder_full_registered_legal_name',path:'policy.policy_holder_full_registered_legal_name',value:long}]}})
  expect(w.get('.value-name').attributes('title')).toBe('policy.policy_holder_full_registered_legal_name')
  expect(w.get('.value-text').attributes('title')).toBe(long)
 })
 it('names a missing value in its hover text',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,value:undefined,missing:true}]}})
  expect(w.get('.value-text').attributes('title')).toBe('Not in the document')
 })
 it('opens a field across the full row of the grid and closes it again',async()=>{
  const w=mount(ResultFields,{props:{fields:[field,{...field,name:'tax',path:'invoice.tax'}]}})
  const rows=w.findAll('.value-row')
  expect(rows[0].classes()).not.toContain('open')
  await rows[0].get('.value-main').trigger('click')
  expect(w.findAll('.value-row')[0].classes()).toContain('open')
  expect(w.findAll('.value-row')[1].classes()).not.toContain('open')
  await w.findAll('.value-row')[0].get('.value-main').trigger('click')
  expect(w.findAll('.value-row')[0].classes()).not.toContain('open')
 })
 it('shows confidence as one number without a bar',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,confidence:.91}]}})
  expect(w.get('.confidence').text()).toBe('91%')
  expect(w.get('.confidence').attributes('title')).toBe('Confidence 91%')
  expect(w.find('.confidence .bar').exists()).toBe(false)
 })
})

describe('Status chips only where the value needs attention',()=>{
 it('shows no chip on a verified value and its verification and completeness in the opened card',async()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,verified:true,verification:{kind:'page_image',status:'passed',checks:{value_support:'passed'}}}]}})
  expect(w.find('.value-checks').exists()).toBe(false)
  await w.get('.value-main').trigger('click')
  expect(w.get('.evidence [aria-label="Verification"]').text()).toBe('Verified')
  expect(w.get('.evidence [aria-label="Verification method"]').text()).toBe('Visual · passed')
  expect(w.get('.evidence [aria-label="Completeness"]').text()).toBe('Unknown')
 })
 it('marks a value a check rejected for review and an incomplete value in the card',async()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,complete:false,reason:'Quote does not support the value'}]}})
  expect(w.findAll('.value-checks .chip').map(c=>c.text())).toEqual(['Check','Incomplete'])
  await w.get('.value-main').trigger('click')
  expect(w.get('.evidence [aria-label="Verification"]').text()).toBe('Not verified')
 })
 it('marks a rejected missing value for review without a completeness chip',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,value:undefined,missing:true,complete:false,reason:'No quote supports this value'}]}})
  expect(w.findAll('.value-checks .chip').map(c=>c.text())).toEqual(['Check'])
 })
 it('says once above the values that no check ran when every value is unchecked',()=>{
  const w=mount(ResultFields,{props:{fields:[field,{...field,name:'tax',path:'invoice.tax'},{...field,path:'failed',failed:true}]}})
  expect(w.findAll('.verify-note')).toHaveLength(1)
  expect(w.get('.verify-note').text()).toBe('Not verified: no check ran on these values.')
  expect(w.findAll('.value-checks')).toHaveLength(0)
 })
 it('keeps the note away when a check verified or rejected a value',()=>{
  for(const other of [{...field,verified:true},{...field,reason:'A quote is not in the document'}]){
   const w=mount(ResultFields,{props:{fields:[field,{...other,path:'other'}]}})
   expect(w.find('.verify-note').exists()).toBe(false)
  }
 })
 it('keeps failed values free of status chips',()=>{
  const w=mount(ResultFields,{props:{fields:[{...field,failed:true}]}})
  expect(w.find('.value-checks').exists()).toBe(false)
 })
})
