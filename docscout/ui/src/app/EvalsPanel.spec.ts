// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {describe,it,expect,vi} from 'vitest'
import {mount,config} from '@vue/test-utils'
import {PrimeVuePlugin} from '@wippy-fe/theme/primevue-plugin'
config.global.plugins=[PrimeVuePlugin]
vi.mock('@wippy-fe/proxy',()=>({loadByTagName:async()=>{},api:{get:vi.fn()}}))
import EvalsPanel from './EvalsPanel.vue'
import UploadPicker from './UploadPicker.vue'
import {newField} from '../config'
import type {Evaluation} from '../models'
const fields=[{...newField(),name:'total',type:'number' as const},{...newField(),name:'paid',type:'boolean' as const},{...newField(),name:'vendor'}]
const cases=[{id:'c1',upload_id:'u1',upload_name:'invoice.pdf',expected:{total:1250}}]
function evaluation(over:Partial<Evaluation>={}):Evaluation{
 return {id:'e2',config_revision:4,fields,status:'completed',case_count:2,tokens:5200,duration_ms:31000,created_at:'2026-10-28T10:00:00Z',
  metrics:[{field:'total',accuracy:1,verified:1},{field:'paid',accuracy:.5,verified:.5},{field:'vendor',accuracy:.9,verified:1}],
  results:[
   {case_id:'c1',upload_name:'invoice.pdf',status:'completed',tokens:2600,duration_ms:15000,scores:[{field:'total',expected:1250,value:1250,score:1,verified:true},{field:'paid',expected:false,value:true,score:0,verified:false},{field:'vendor',expected:'Northwind GmbH',value:'Northwind GmbH, Hamburg',score:.8,verified:true}]},
   {case_id:'c2',upload_name:'scan.pdf',status:'failed',tokens:0,duration_ms:400,scores:[],error:{kind:'UNAVAILABLE',message:'the upload has no extracted text yet',retryable:true,details:{upload_id:'u2'}}},
  ],...over}
}
const before:Evaluation={...evaluation({id:'e1',config_revision:3,created_at:'2026-10-27T10:00:00Z',metrics:[{field:'total',accuracy:.5,verified:.5},{field:'paid',accuracy:.5,verified:.5}]}),results:undefined}
const mountPanel=(props:Record<string,unknown>={})=>mount(EvalsPanel,{props:{cases,fields,evaluations:[],revision:4,...props}})
describe('Docscout evaluations',()=>{
 it('displays persisted visual verification for a scored case',async()=>{
  const current=evaluation()
  Object.assign(current.results![0].scores[0],{extraction_kind:'page_image',source_revision:'revision',verification:{kind:'page_image',status:'passed',checks:{value_support:'passed'}}})
  const w=mountPanel({evaluation:current,evaluations:[current]})
  await w.findAll('button').find(b=>b.text()==='invoice.pdf')!.trigger('click')
  expect(w.get('[aria-label="Verification method"]').text()).toBe('Visual · passed')
  w.unmount()
 })
 it('preserves case inputs across wakeups and clears them only after its addition succeeds',async()=>{
  const w=mountPanel()
  await w.findAll('button').find(b=>b.text()==='Add case')!.trigger('click')
  w.getComponent(UploadPicker).vm.$emit('select','u2','receipt.pdf')
  await w.get('input[type=number]').setValue('99.5')
  await w.setProps({cases:cases.map(item=>({...item}))})
  expect((w.get('input[type=number]').element as HTMLInputElement).value).toBe('99.5')
  const remote={id:'remote',upload_id:'u3',upload_name:'other.pdf',expected:{total:10}}
  await w.setProps({cases:[...cases,remote]})
  expect(w.getComponent(UploadPicker).props('value')).toBe('u2')
  expect((w.get('input[type=number]').element as HTMLInputElement).value).toBe('99.5')
  await w.get('form').trigger('submit')
  expect(w.emitted('add-case')?.[0][0]).toEqual({upload_id:'u2',expected:{total:99.5}})
  await w.setProps({addedCaseId:'saved-case',cases:[...cases,remote,{id:'saved-case',upload_id:'u2',upload_name:'receipt.pdf',expected:{total:99.5}}]})
  expect(w.find('form').exists()).toBe(false)
  await w.findAll('button').find(b=>b.text()==='Add case')!.trigger('click')
  expect(w.getComponent(UploadPicker).props('value')).toBe('')
  expect((w.get('input[type=number]').element as HTMLInputElement).value).toBe('')
  w.unmount()
 })
 it('renders structured case error messages and retains their kind in summary and detail',async()=>{
  const current=evaluation()
  const w=mountPanel({evaluations:[current],evaluation:current})
  const failed=w.findAll('.result-row')[1]
  expect(failed.get('[data-error-kind="UNAVAILABLE"]').text()).toBe('the upload has no extracted text yet')
  expect(failed.text()).not.toContain('[object Object]')
  await failed.get('.case-toggle').trigger('click')
  expect(w.get('.result-detail [data-error-kind="UNAVAILABLE"]').text()).toBe('the upload has no extracted text yet')
 })
 it('saves blank expected values as not stated',async()=>{
  const w=mountPanel()
  await w.findAll('button').find(b=>b.text()==='Add case')!.trigger('click')
  w.getComponent(UploadPicker).vm.$emit('select','u2','receipt.pdf')
  await w.get('input[type=number]').setValue('99.5')
  await w.get('form').trigger('submit')
  expect(w.emitted('add-case')?.[0][0]).toEqual({upload_id:'u2',expected:{total:99.5}})
 })
 it('rejects malformed JSON for list and object values',async()=>{
  const w=mountPanel({fields:[{...newField(),name:'items',type:'list'}]})
  await w.findAll('button').find(b=>b.text()==='Add case')!.trigger('click')
  await w.get('textarea').setValue('[oops')
  await w.get('form').trigger('submit')
  expect(w.emitted('add-case')).toBeUndefined()
  expect(w.get('[role=alert]').text()).toContain('valid JSON')
 })
 it('starts an evaluation and says unsaved changes are not measured',async()=>{
  const w=mountPanel({changed:true})
  expect(w.text()).toContain('Unsaved changes are not evaluated')
  await w.findAll('button').find(b=>b.text()==='Run all cases')!.trigger('click')
  expect(w.emitted('evaluate')).toHaveLength(1)
 })
 it('cannot start without cases',()=>{
  const w=mountPanel({cases:[]})
  expect(w.findAll('button').find(b=>b.text()==='Run all cases')!.attributes('disabled')).toBeDefined()
 })
 it('shows progress while an evaluation runs and blocks another start',()=>{
  const running=evaluation({status:'running',results:[{...evaluation().results![0]},{case_id:'c2',upload_name:'scan.pdf',status:'queued',tokens:0,duration_ms:0,scores:[]}]})
  const w=mountPanel({evaluations:[running],evaluation:running})
  expect(w.get('.eval-progress').text()).toContain('1 of 2 cases')
  expect(w.findAll('button').find(b=>b.text().includes('Evaluating'))!.attributes('disabled')).toBeDefined()
  expect(w.text()).toContain('Waiting')
 })
 it('compares field accuracy with the previous revision',()=>{
  const current=evaluation()
  const w=mountPanel({evaluations:[current,before],evaluation:current})
  const total=w.findAll('.accuracy-item').find(r=>r.get('.field-name').text()==='total')!
  expect(total.get('.acc-value').text()).toBe('100%');expect(total.get('.acc-change').text()).toContain('+50 pts')
  expect(total.get('.acc-verified').text()).toBe('100% verified')
  expect(w.findAll('.accuracy-item').find(r=>r.get('.field-name').text()==='vendor')!.get('.acc-change').text()).toBe('New field')
  expect(w.find('.accuracy-table').exists()).toBe(false)
  expect(w.get('.stat-row').text()).toContain('vs revision 3')
 })
 it('grades each case and field and expands to expected against extracted',async()=>{
  const current=evaluation()
  const w=mountPanel({evaluations:[current],evaluation:current})
  expect(w.findAll('.result-row')[0].find('.cell').exists()).toBe(false)
  expect(w.findAll('.result-row')[1].text()).toContain('no extracted text')
  await w.get('.case-toggle').trigger('click')
  const cells=w.get('.result-detail').findAll('.compare .cell')
  expect(cells.map(c=>c.classes().find(x=>['pass','partial','fail'].includes(x)))).toEqual(['pass','fail','partial'])
  const detail=w.get('.result-detail').text()
  expect(detail).toContain('Expected');expect(detail).toContain('Northwind GmbH, Hamburg');expect(detail).toContain('Unverified')
 })
 it('lists history and opens an earlier evaluation',async()=>{
  const current=evaluation()
  const w=mountPanel({evaluations:[current,before],evaluation:current})
  await w.findAll('.eval-history button')[1].trigger('click')
  expect(w.emitted('open')?.[0]).toEqual(['e1'])
 })
})

describe('Results by case',()=>{
 it('summarises each case as accuracy and pass and fail counts without a column per field',()=>{
  const current=evaluation()
  const w=mountPanel({evaluations:[current],evaluation:current})
  const summary=w.findAll('.result-row')[0].get('.case-summary')
  const scores=current.results![0].scores
  const accuracy=Math.round(scores.reduce((sum,s)=>sum+(s.failed?0:s.score),0)/scores.length*100)
  expect(summary.get('.case-accuracy').text()).toBe(`${accuracy}%`)
  expect(summary.text()).toContain('1 passed');expect(summary.text()).toContain('1 partial');expect(summary.text()).toContain('1 failed')
  expect(w.find('.result-matrix').exists()).toBe(false)
  expect(w.findAll('.result-list th')).toHaveLength(0)
 })
})

describe('Dense case values',()=>{
 it('shows each expected value on one line with its full text on hover',()=>{
  const w=mountPanel({cases:[{id:'c1',upload_id:'u1',upload_name:'invoice.pdf',expected:{total:1250,vendor:'Northwind Traders International Holdings'}}]})
  const vendor=w.findAll('.case-value').find(v=>v.get('strong').text()==='vendor')!
  expect(vendor.get('strong').attributes('title')).toBe('vendor')
  expect(vendor.get('.case-text').attributes('title')).toBe('Northwind Traders International Holdings')
  const paid=w.findAll('.case-value').find(v=>v.get('strong').text()==='paid')!
  expect(paid.get('.case-text').text()).toBe('Not stated')
 })
 it('opens a case comparison below the results table with one card per field',async()=>{
  const current=evaluation()
  const w=mountPanel({evaluation:current,evaluations:[current]})
  await w.findAll('button').find(b=>b.text()==='invoice.pdf')!.trigger('click')
  expect(w.find('table .result-detail').exists()).toBe(false)
  expect(w.get('.result-list>li.active .case-toggle').text()).toBe('invoice.pdf')
  expect(w.findAll('.result-detail')).toHaveLength(1)
  const vendor=w.findAll('.result-detail .compare').find(c=>c.get('dt').text()==='vendor')!
  expect(vendor.findAll('.cmp-text').map(t=>t.attributes('title'))).toEqual(['Northwind GmbH','Northwind GmbH, Hamburg'])
 })
})
