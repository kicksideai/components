// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {describe,it,expect,vi} from 'vitest'
import {mount,config} from '@vue/test-utils'
import {PrimeVuePlugin} from '@wippy-fe/theme/primevue-plugin'
import TestPanel from './TestPanel.vue'
import type {Extraction,TraceStep} from '../models'
vi.mock('@wippy-fe/proxy',()=>({loadByTagName:async()=>{},api:{get:vi.fn()}}))
config.global.plugins=[PrimeVuePlugin]
const step=(kind:string,status:TraceStep['status']='completed'):TraceStep=>({kind,status,duration_ms:10,input_tokens:1,output_tokens:1})
const result=(trace:TraceStep[],run_id='r1'):Extraction=>({run_id,upload_id:'u',config_revision:1,values:{},fields:[{name:'total',path:'total',value:42,confidence:1,verified:true,evidence:[]}],trace,duration_ms:1,tokens:1})
describe('Steps beside the values',()=>{
 it('keeps the steps folded below the values so the values take the full width',async()=>{
  const w=mount(TestPanel,{props:{result:result([step('read'),step('extract')]),retention:'2h'}})
  const sections=w.findAll('section.block')
  expect(sections.map(s=>s.get('h2').text())).toEqual(['Values','Steps'])
  expect(w.get('.steps .collapse').attributes('aria-expanded')).toBe('false')
  expect(w.get('.steps .count').text()).toBe('2')
  expect(w.find('.timeline').exists()).toBe(false)
  await w.get('.steps .collapse').trigger('click')
  expect(w.findAll('.timeline li')).toHaveLength(2)
 })
 it('opens the steps when a step failed, since they explain the failure',async()=>{
  const w=mount(TestPanel,{props:{result:result([step('read'),step('scout','failed')]),retention:'2h'}})
  expect(w.get('.timeline li.failed').text()).toContain('Scout')
  await w.setProps({result:result([step('read')],'r2')})
  expect(w.find('.timeline').exists()).toBe(false)
 })
})
