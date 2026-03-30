import { McpServerMcpLayer } from '@node-in-layers/mcp-server'
import { KnowledgeFeatures, KnowledgeServices } from './knowledge/types'

export type System = Readonly<{
  services: KnowledgeServices
  features: KnowledgeFeatures
  mcp: McpServerMcpLayer
}>
