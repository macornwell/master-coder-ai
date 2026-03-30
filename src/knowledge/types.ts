import { NilAnnotatedFunction } from '@node-in-layers/core'
import { JsonObj } from 'functional-models'
import { z } from 'zod'

export type KnowledgeServices = Readonly<object>

export type KnowledgeServicesLayer = Readonly<{
  knowledge: KnowledgeServices
}>

export type GetMasterCoderTrainingProps = Readonly<JsonObj>

export type GetMasterCoderTrainingOutput = Readonly<{
  knowledge: readonly KnowledgeEntry[]
}>

export type KnowledgeEntry = Readonly<{
  id: string
  name: string
  description: string
  content: string
  tags: readonly string[]
}>

export const KnowledgeEntrySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  content: z.string(),
  tags: z.array(z.string()),
})

export type KnowledgeFeatures = Readonly<{
  getMasterCoderTraining: NilAnnotatedFunction<
    GetMasterCoderTrainingProps,
    GetMasterCoderTrainingOutput
  >
}>

export type KnowledgeFeaturesLayer = Readonly<{
  knowledge: KnowledgeFeatures
}>
