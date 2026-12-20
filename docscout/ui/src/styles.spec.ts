// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
const css=readFileSync(resolve('src/styles.css'),'utf8')
import {parse} from 'postcss'
import {describe,expect,it} from 'vitest'

const styles=parse(css)
function declarations(selector:string,context?:string){
 const values:Record<string,string>={}
 styles.walkRules(rule=>{
  if(!context&&rule.parent?.type!=='root')return
  if(context&&!(rule.parent?.type==='atrule'&&'params' in rule.parent&&rule.parent.params===context))return
  if(rule.selector===selector)rule.walkDecls(decl=>{values[decl.prop]=decl.value})})
 return values
}

describe('Surface style contract',()=>{
 it('gives the full-height page and create form their own scrolling',()=>{
  expect(declarations('.docscout')).toMatchObject({height:'100%','min-height':'0','overflow-y':'auto'})
  expect(declarations('.create-pane')).toMatchObject({'max-height':'100%','overflow-y':'auto'})
 })
 it('uses the shared product font pair',()=>{
  expect(declarations('.docscout')['font-family']).toBe('var(--kx-font-body)')
  expect(declarations('h1,h2,h3,h4')['font-family']).toBe('var(--kx-font-heading)')
 })
 it('uses one shared geometry scale for card inset, hierarchy and compact row rhythm',()=>{
  expect(css).toContain('--docscout-space:calc(var(--kx-row-height)/8)')
  expect(declarations('#fields-body')['padding']).toBe('calc(var(--docscout-space)*4)')
  expect(declarations('.group-content')['padding-inline-start']).toBe('calc(var(--docscout-space)*4 - 1px)')
  expect(declarations('.shape-tree-node .row-main')['min-height']).toBe('var(--kx-row-height)')
  expect(declarations('.shape-tree-node .row-main','fields (max-width:400px)')['min-height']).toBe('var(--kx-row-height)')
  expect(declarations('.shape-tree-node .row-name')['font-family']).toBe('var(--kx-font-body)')
 })
 it('uses overflow reorder only at narrow field-container widths',()=>{
  expect(declarations('.row-actions')).toMatchObject({display:'flex',opacity:'0'})
  expect(declarations('.row-item:hover .row-actions,.row-item:focus-within .row-actions')['opacity']).toBe('1')
  expect(declarations('.row-overflow')['display']).toBe('none')
  expect(declarations('.row-overflow>.kx-iconbtn')).toMatchObject({'min-width':'32px','min-height':'32px'})
  expect(declarations('.row-actions','fields (max-width:400px)')['display']).toBe('none')
  expect(declarations('.row-overflow','fields (max-width:400px)')['display']).toBe('flex')
 })
 it('uses semantic tokens for colors and shadows',()=>{
  expect(css).not.toMatch(/#[\da-f]{3,8}\b|rgba?\(|hsla?\(|--p-[\w-]+-\d{2,3}\b/i)
 })
 it('uses shared controls and focus treatments',()=>{
  expect(css).toContain("@import '@kickside/ui-kit/kx-controls.css'")
  expect(css).toContain("@import '@kickside/ui-kit/focus.css'")
  expect(declarations('.icon-btn')).toEqual({})
  expect(declarations('.btn')).toEqual({})
  styles.walkRules(rule=>{
   if(!rule.selector.includes(':focus'))return
   rule.walkDecls(decl=>{expect(['outline','outline-offset','box-shadow']).not.toContain(decl.prop)})
  })
 })
 it('responds to panel width while retaining reduced-motion preferences',()=>{
  const media:string[]=[]
  styles.walkAtRules('media',rule=>{media.push(rule.params)})
  expect(media).toEqual(['(prefers-reduced-motion:reduce)'])
  expect(declarations('.docscout')['container-type']).toBe('inline-size')
 })
 it('uses the full page width for the Test, Evals and Runs tabs',()=>{
  expect(declarations('.panel')['max-width']).toBeUndefined()
  expect(declarations('.test,.evals')['max-width']).toBeUndefined()
  expect(declarations('.test-grid')).toEqual({})
 })
 it('lets the Builder canvas fill the page beside the inspector',()=>{
  expect(declarations('.canvas-inner')['max-width']).toBeUndefined()
  expect(declarations('.canvas-inner')['margin']).toBeUndefined()
  expect(declarations('.field-tree .rows')).toMatchObject({display:'grid','grid-template-columns':'repeat(auto-fill,minmax(min(100%,360px),1fr))'})
  expect(declarations('.field-tree .rows>li:has(.tree-children)')['grid-column']).toBe('1/-1')
 })
 it('lays field accuracy out in columns, one line per field',()=>{
  expect(declarations('.accuracy-list')).toMatchObject({display:'grid','grid-template-columns':'repeat(auto-fill,minmax(min(100%,380px),1fr))'})
  expect(declarations('.accuracy-item>.field-name')).toMatchObject({'white-space':'nowrap',overflow:'hidden','text-overflow':'ellipsis'})
 })
 it('lays steps out in columns when they are opened below the values',()=>{
  expect(declarations('.timeline')).toMatchObject({display:'grid','grid-template-columns':'repeat(auto-fill,minmax(min(100%,300px),1fr))'})
 })
 it('lays fields out in a grid that adds columns as the page widens',()=>{
  const grid='repeat(auto-fill,minmax(min(100%,240px),1fr))'
  expect(declarations('.value-list .rows')).toMatchObject({display:'grid','grid-template-columns':grid})
  expect(declarations('.value-list .rows>li:has(.value-row.open)')['grid-column']).toBe('1/-1')
  expect(declarations('.case-values .rows')).toMatchObject({display:'grid','grid-template-columns':grid})
  expect(declarations('.case-form .rows')).toMatchObject({display:'grid','grid-template-columns':grid})
  expect(declarations('.result-detail .rows')).toMatchObject({display:'grid','grid-template-columns':grid})
 })
 it('keeps every label and value on one line',()=>{
  for(const selector of ['.value-name','.case-value>strong'])expect(declarations(selector)['font-family'],selector).toBe('var(--kx-font-body)')
  for(const selector of ['.value-name','.value-text','.case-value>strong','.case-value>.case-text','.compare dt','.cmp-text'])
   expect(declarations(selector),selector).toMatchObject({'white-space':'nowrap',overflow:'hidden','text-overflow':'ellipsis'})
 })
})
