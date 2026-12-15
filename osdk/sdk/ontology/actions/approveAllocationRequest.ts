import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAllocationRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    gtinLength: {
      displayName: 'GtinLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    productDescription: {
      displayName: 'ProductDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedGtin: {
      displayName: 'RequestedGtin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
   * Approves a pending GTIN allocation request after governor checks pass, transitioning status to approved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtinLength: ActionParam.PrimitiveType<'integer'>;

    readonly productDescription: ActionParam.PrimitiveType<'string'>;

    readonly requestedGtin: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending GTIN allocation request after governor checks pass, transitioning status to approved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAllocationRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAllocationRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending GTIN allocation request after governor checks pass, transitioning status to approved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} gtinLength
 * @param {ActionParam.PrimitiveType<"string">} productDescription
 * @param {ActionParam.PrimitiveType<"string">} requestedGtin
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAllocationRequest extends ActionDefinition<approveAllocationRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAllocationRequest';
    description: 'Approves a pending GTIN allocation request after governor checks pass, transitioning status to approved.';
    displayName: 'Approve Allocation Request';
    modifiedEntities: {
      GtinAllocationRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAllocationRequest.ParamsDefinition;
    rid: 'ri.action.approve-allocation-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-allocation-request';

    signatures: approveAllocationRequest.Signatures;
  };
  apiName: 'approveAllocationRequest';
  type: 'action';
  unsanitizedApiName: 'approve-allocation-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAllocationRequest: approveAllocationRequest = {
  apiName: 'approveAllocationRequest',
  type: 'action',
  unsanitizedApiName: 'approve-allocation-request',
  osdkMetadata: $osdkMetadata,
};
