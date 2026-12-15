import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runAdvisoryEvaluation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryMode: {
      displayName: 'AdvisoryMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    duplicateThreshold: {
      displayName: 'DuplicateThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers the advisor to scan recent allocations and flag potential duplicates or invalid GTIN patterns.
   */
  export interface Params {
    readonly advisoryMode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly duplicateThreshold: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the advisor to scan recent allocations and flag potential duplicates or invalid GTIN patterns.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runAdvisoryEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runAdvisoryEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the advisor to scan recent allocations and flag potential duplicates or invalid GTIN patterns.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisoryMode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} duplicateThreshold
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAdvisoryEvaluation extends ActionDefinition<runAdvisoryEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAdvisoryEvaluation';
    description: 'Triggers the advisor to scan recent allocations and flag potential duplicates or invalid GTIN patterns.';
    displayName: 'Run Advisory Evaluation';
    modifiedEntities: {
      AllocationAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: runAdvisoryEvaluation.ParamsDefinition;
    rid: 'ri.action.run-advisory-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-advisory-evaluation';

    signatures: runAdvisoryEvaluation.Signatures;
  };
  apiName: 'runAdvisoryEvaluation';
  type: 'action';
  unsanitizedApiName: 'run-advisory-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runAdvisoryEvaluation: runAdvisoryEvaluation = {
  apiName: 'runAdvisoryEvaluation',
  type: 'action',
  unsanitizedApiName: 'run-advisory-evaluation',
  osdkMetadata: $osdkMetadata,
};
