// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {flushPromises, mount} from '@vue/test-utils'
import {beforeEach, describe, expect, it, vi} from 'vitest'
import {api, loadByTagName} from '@wippy-fe/proxy'
import PrimeVue from 'primevue/config'
import Onboarding from './Onboarding.vue'

vi.mock('@wippy-fe/proxy', () => ({api:{get:vi.fn(),post:vi.fn()},loadByTagName:vi.fn()}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({useEvents:()=>vi.fn()}))
vi.mock('@iconify/vue', () => ({Icon:{template:'<span />'}}))
vi.mock('primevue/button', () => ({
  default:{props:['label'],template:'<button>{{ label }}</button>'},
}))

const modelSetupPath = '/api/v1/models/admin'
const agentPath = '/api/v1/agent-onboarding/agents'
const noClasses = {status:200,data:{success:true,classes:[]}}
const traitMaster = 'kickside.agents.traits:trait_master'
const initialCapabilities = {
  traits:[traitMaster,'example.traits:default'],
  trait_contexts:{[traitMaster]:{inject_trait_catalog:true}},
}

function modelDiscovery(canManage?:boolean) {
  vi.mocked(api.get).mockImplementation(async (path:string) => {
    if (path.endsWith('/classes')) return noClasses
    if (path === agentPath) return {status:200,data:{success:true,...initialCapabilities}}
    if (path === '/api/v1/models/list?capability=generate') return {status:200,data:{
      success:true,models:[],...(canManage === undefined ? {} : {can_manage_models:canManage}),
    }}
    throw new Error('Unexpected request')
  })
}

function modelSetupWasRequested() {
  return vi.mocked(api.get).mock.calls.some(([path]:[string, ...unknown[]]) => path === modelSetupPath)
}

function mountOnboarding() {
  return mount(Onboarding,{global:{plugins:[PrimeVue]}})
}

describe('model setup in first-agent onboarding', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('hands off to an administrator when the signed-in user is denied model setup', async () => {
    modelDiscovery(false)
    const wrapper = mountOnboarding()
    await flushPromises()

    expect(wrapper.get('h2').text()).toBe('A model is required')
    expect(wrapper.text()).toContain('A workspace administrator can set one up under System → Models.')
    expect(wrapper.findAll('button').map(button => button.text())).toEqual(['Close'])
    expect(modelSetupWasRequested()).toBe(false)
    expect(loadByTagName).not.toHaveBeenCalledWith('kickside-onboard-models', expect.anything())
    wrapper.unmount()
  })

  it('offers the model setup wizard to a caller with Models access', async () => {
    modelDiscovery(true)
    const wrapper = mountOnboarding()
    await flushPromises()

    expect(wrapper.get('h2').text()).toBe('Set up a model')
    const setupButton = wrapper.findAll('button').find(button => button.text() === 'Set up a model')
    expect(setupButton).toBeDefined()
    await setupButton?.trigger('click')
    await flushPromises()
    expect(loadByTagName).toHaveBeenCalledWith('kickside-onboard-models', expect.anything())
    expect(wrapper.find('kickside-onboard-models').exists()).toBe(true)
    wrapper.unmount()
  })

  it('keeps a System settings path on a host with older Models discovery', async () => {
    modelDiscovery()
    const wrapper = mountOnboarding()
    await flushPromises()

    expect(wrapper.get('h2').text()).toBe('A model is required')
    expect(wrapper.text()).toContain('System → Models')
    expect(wrapper.findAll('button').map(button => button.text())).toEqual(['Close'])
    expect(modelSetupWasRequested()).toBe(false)
    wrapper.unmount()
  })

  it('allows retrying failed model discovery', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Could not load the model catalog'))
    const wrapper = mountOnboarding()
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toBe('Could not load the model catalog')
    modelDiscovery(true)
    const retry = wrapper.findAll('button').find(button => button.text() === 'Retry')
    expect(retry).toBeDefined()
    await retry?.trigger('click')
    await flushPromises()
    expect(wrapper.get('h2').text()).toBe('Set up a model')
    wrapper.unmount()
  })

  it('does not read the Models admin endpoint when a generation model is available', async () => {
    configuredWorkspace()
    const wrapper = mountOnboarding()
    await flushPromises()

    expect(wrapper.get('h2').text()).toBe('Create your first agent')
    expect(modelSetupWasRequested()).toBe(false)
    wrapper.unmount()
  })
})

function configuredWorkspace(capabilities = initialCapabilities) {
  vi.mocked(api.get).mockImplementation(async (path:string) => {
    if (path === agentPath) return {status:200,data:{success:true,...capabilities}}
    if (path === '/api/v1/models/list?capability=generate') {
      return {status:200,data:{success:true,models:[{name:'available-model'}]}}
    }
    if (path === '/api/v1/models/classes') {
      return {status:200,data:{success:true,classes:[{name:'fast',models:[{name:'available-model'}]}]}}
    }
    if (path === '/api/v1/agents/list') {
      return {status:200,data:{success:true,agents:[{name:'user_agent:first',start_token:'start'}]}}
    }
    throw new Error(`Unexpected request ${path}`)
  })
  vi.mocked(api.post).mockResolvedValue({status:200,data:{success:true,component_id:'first'}})
}

describe('first-agent capability selection', () => {
  beforeEach(() => vi.resetAllMocks())

  it('shows the resolved defaults in the picker and submits those IDs and contexts', async () => {
    configuredWorkspace()
    const wrapper = mountOnboarding()
    await flushPromises()

    const picker = wrapper.get('wc-agent-trait-picker')
    expect(JSON.parse(picker.attributes('value') ?? '')).toEqual(initialCapabilities)
    await wrapper.get('form').trigger('submit')
    expect(api.post).toHaveBeenCalledWith(agentPath,{title:'My Assistant',memory:true,...initialCapabilities})
    wrapper.unmount()
  })

  it('keeps explicit edits to IDs and contexts and lets the user opt out of personal memory', async () => {
    configuredWorkspace()
    const wrapper = mountOnboarding()
    await flushPromises()

    const selection = {
      traits:['example.traits:chosen'],
      trait_contexts:{'example.traits:chosen':{focus:'Planning'}},
    }
    wrapper.get('wc-agent-trait-picker').element.dispatchEvent(new CustomEvent('change',{detail:selection}))
    await wrapper.get<HTMLInputElement>('#first-agent-memory').setValue(false)
    await wrapper.get('form').trigger('submit')
    expect(api.post).toHaveBeenCalledWith(agentPath,{title:'My Assistant',memory:false,...selection})
    wrapper.unmount()
  })

  it('keeps a removed default out of the picker and omits capability fields when cleared', async () => {
    const remaining = {...initialCapabilities,traits:[traitMaster]}
    configuredWorkspace(remaining)
    const wrapper = mountOnboarding()
    await flushPromises()

    const picker = wrapper.get('wc-agent-trait-picker')
    expect(JSON.parse(picker.attributes('value') ?? '')).toEqual(remaining)
    picker.element.dispatchEvent(new CustomEvent('change',{detail:{traits:[],trait_contexts:{}}}))
    await wrapper.get('form').trigger('submit')
    expect(api.post).toHaveBeenCalledWith(agentPath,{title:'My Assistant',memory:true})
    wrapper.unmount()
  })
})
