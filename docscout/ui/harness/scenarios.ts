// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {newField,newProperty,setValue} from '../src/config'
import {snapshot,result,evaluation,evaluations} from './fixtures'
export function scenario(state:string|null){
 const data=structuredClone(snapshot),run=structuredClone(result),current=structuredClone(evaluation),history=structuredClone(evaluations)
 if(state==='nested'&&data.can_edit){
  data.config.fields.push({...newField(),name:'terms',group:'contract',type:'object',required:true,description:'Payment schedule with amounts and due dates.',properties:[{...newProperty(),name:'currency',type:'enum',enum_values:['USD','EUR'],required:true},{...newProperty(),name:'payments',type:'list',item:{type:'object',properties:[{...newProperty(),name:'amount',type:'number',required:true},{...newProperty(),name:'due',type:'date'}]}}]})
  run.values.terms={currency:'USD',payments:[{amount:625,due:'2026-12-01'},{amount:625,due:'2027-01-01'}]}
  run.fields.push({name:'terms',path:'terms',value:run.values.terms,confidence:.96,verified:true,evidence:[{quote:'Payment is due in two installments of USD 625.',section:'Payment terms',page:2,chunk_id:'terms',found:true}]})
  data.runs[0].result={fields:run.fields,values:run.values}
  data.field_count=data.config.fields.length
 }
 if(state==='many'&&data.can_edit){
  data.title='Vendor agreement'
  data.config.fields=Array.from({length:24},(_,index)=>({...newField(),group:index<12?'agreement':'parties',name:`field_${index+1}`,search_hints:index%2?'':'Locate this agreement value',strategy:index%3?'standard':'deep',search_within:index%4?'document':'sections'}))
  data.field_count=data.config.fields.length
 }
 if(state==='wide'&&data.can_edit){
  const spec:[string,string,'text'|'number'|'date'|'boolean'|'enum',unknown][]=[
   ['policy','policy_number','text','PL-2026-0048213'],
   ['policy','policy_holder_full_registered_legal_name','text','Northwind Traders International Holdings Limited Liability Company'],
   ['policy','effective_date','date','2026-01-01'],
   ['policy','expiry_date','date','2026-12-31'],
   ['policy','annual_premium_amount_including_all_taxes','number',184250.75],
   ['policy','currency','enum','EUR'],
   ['policy','auto_renewal','boolean',true],
   ['policy','governing_law_and_jurisdiction_for_disputes','text','The laws of the Federal Republic of Germany, with exclusive jurisdiction of the courts of Hamburg'],
   ['insured','registered_office_address','text','Speicherstadt 14, Block B, 4th floor, 20457 Hamburg, Germany'],
   ['insured','tax_identification_number','text','DE 812 345 678'],
   ['insured','number_of_employees','number',1240],
   ['insured','industry_classification_code','text','NACE 46.90 Non-specialised wholesale trade'],
   ['insured','contact_person_email','text','risk.management.department@northwind-traders.example'],
   ['coverage','property_damage_limit_per_occurrence','number',25000000],
   ['coverage','business_interruption_indemnity_period_months','number',18],
   ['coverage','deductible_per_claim','number',50000],
   ['coverage','flood_and_earthquake_included','boolean',false],
   ['coverage','territorial_scope','text','Worldwide excluding sanctioned territories listed in Annex C'],
   ['coverage','excluded_perils','text',null],
   ['broker','broker_firm_name','text','Contoso Insurance Brokers GmbH'],
   ['broker','broker_commission_rate_percent','number',12.5],
   ['broker','claims_notification_deadline','text','Within 30 days of the insured becoming aware of the loss, in writing to the claims office'],
   ['broker','signature_date','date','2025-12-12'],
   ['broker','signatory_name_and_title','text','Dr. Annette Lindqvist-Ramirez, Chief Underwriting Officer, Property and Casualty Division'],
  ]
  data.title='Commercial property policy'
  data.config.fields=spec.map(([group,name,type])=>({...newField(),group,name,type,...(type==='enum'?{enum_values:['EUR','USD','GBP']}:{})}))
  data.field_count=data.config.fields.length
  run.values={}
  run.fields=spec.map(([group,name,,value],i)=>({name,path:`${group}.${name}`,value,missing:value===null,confidence:value===null?0:[.98,.91,.74,.66][i%4],verified:i%3!==2,complete:i%5===0?true:undefined,reason:i%3===2?'The support check gave no verdict':undefined,evidence:value===null?[]:[{quote:`${name.replace(/_/g,' ')}: ${String(value)}`,section:group,page:1+i%3,chunk_id:`c${i}`,found:true}]})) as typeof run.fields
  for(const f of run.fields)setValue(run.values,f.path,f.value)
  data.runs[0].result={fields:run.fields,values:run.values}
  data.cases=[{id:'case-wide',upload_id:'preview-upload',upload_name:'Northwind property policy 2026.pdf',expected:run.values}]
  current.fields=data.config.fields
  current.metrics=run.fields.map((f,i)=>({field:f.path,accuracy:i%3===2?.5:1,verified:f.verified?1:0}))
  current.results=[{case_id:'case-wide',upload_name:'Northwind property policy 2026.pdf',status:'completed',tokens:9100,duration_ms:21400,scores:run.fields.map((f,i)=>({field:f.path,expected:f.value,value:f.value,score:i%3===2?.5:1,verified:f.verified}))}]
  history[0]=current
 }
 if(state==='groups'&&data.can_edit){
  data.title='Credit agreement'
  data.config.fields=[
   {...newField(),group:'agreement',name:'title',required:true,description:'Formal title of the agreement, including the document version and any amendment.'},
   {...newField(),group:'agreement',name:'effective_date',type:'date',description:'The date on which this agreement becomes effective.'},
   {...newField(),group:'agreement',name:'governing_law',description:'The jurisdiction whose laws govern the agreement.'},
   {...newField(),group:'parties',name:'issuing_lenders',type:'list',item:{type:'text'},description:'Lenders that issue letters of credit under this agreement.'},
   {...newField(),group:'parties.borrower',name:'legal_name',required:true,description:'Full legal name of the borrower, including its registered legal form.'},
   {...newField(),group:'parties.borrower',name:'notice_address',strategy:'deep',search_within:'sections',required:true,description:'Registered address used for formal notices, including the attention line and postal code.'},
   {...newField(),group:'parties.borrower',name:'registered_office',type:'object',description:'The borrower’s registered office.',properties:[{...newProperty(),name:'city',description:'City of registration.'},{...newProperty(),name:'country',description:'Country of registration.',required:true}]},
   {...newField(),group:'parties.agent',name:'legal_name',description:'The administrative agent’s full legal name.'},
  ]
  data.field_count=data.config.fields.length
 }
 if(state==='partial'){
  const error={kind:'UNAVAILABLE',message:'The payment section could not be read.',retryable:true,details:{section:'Payment terms'}}
  run.status='partial';Object.assign(run.fields[1],{failed:true,error,value:null,verified:false,confidence:0,evidence:[]})
  setValue(run.values,'payment.payment_terms',null)
  data.runs[0].status='partial';data.runs[0].result={fields:run.fields,values:run.values}
  current.status='partial';current.error=undefined
  current.results![0].status='partial';Object.assign(current.results![0].scores[1],{failed:true,error,value:null,verified:false,score:0})
  history[0]=current
 }
 return {data,run,current,history}
}
