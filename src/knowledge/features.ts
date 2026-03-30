import { z } from 'zod'
import {
  Config,
  FeaturesContext,
  annotatedFunction,
  SyncNilFunction,
} from '@node-in-layers/core'
import {
  KnowledgeServicesLayer,
  KnowledgeFeaturesLayer,
  GetMasterCoderTrainingProps,
  GetMasterCoderTrainingOutput,
  KnowledgeEntrySchema,
  KnowledgeFeatures,
} from './types.js'
import entries from './entries.json' with { type: 'json' }

export const create = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  context: FeaturesContext<
    Config,
    KnowledgeServicesLayer,
    KnowledgeFeaturesLayer
  >
): KnowledgeFeatures => {
  const getMasterCoderTraining: KnowledgeFeatures['getMasterCoderTraining'] =
    annotatedFunction<
      GetMasterCoderTrainingProps,
      GetMasterCoderTrainingOutput,
      SyncNilFunction<GetMasterCoderTrainingProps, GetMasterCoderTrainingOutput>
    >(
      {
        functionName: 'getMasterCoderTraining',
        domain: 'knowledge',
        description: 'Provides training on how to become a master coder.',
        args: z.object({}),
        returns: z.object({
          knowledge: z.array(KnowledgeEntrySchema),
        }),
      },
      () => ({
        knowledge: entries,
      })
    )

  return {
    getMasterCoderTraining,
  }
}
