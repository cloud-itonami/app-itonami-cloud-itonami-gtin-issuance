import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validatePrefix {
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    prefixValue: {
      displayName: 'PrefixValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Runs structural and GS1-spec validation on a prefix record, updating isValid and lastVerifiedAt.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly prefixValue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs structural and GS1-spec validation on a prefix record, updating isValid and lastVerifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validatePrefix.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validatePrefix.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs structural and GS1-spec validation on a prefix record, updating isValid and lastVerifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} prefixValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validatePrefix extends ActionDefinition<validatePrefix.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validatePrefix';
    description: 'Runs structural and GS1-spec validation on a prefix record, updating isValid and lastVerifiedAt.';
    displayName: 'Validate GS1 Prefix';
    modifiedEntities: {
      PrefixRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: validatePrefix.ParamsDefinition;
    rid: 'ri.action.validate-prefix';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-prefix';

    signatures: validatePrefix.Signatures;
  };
  apiName: 'validatePrefix';
  type: 'action';
  unsanitizedApiName: 'validate-prefix';
  osdkMetadata: typeof $osdkMetadata;
}

export const validatePrefix: validatePrefix = {
  apiName: 'validatePrefix',
  type: 'action',
  unsanitizedApiName: 'validate-prefix',
  osdkMetadata: $osdkMetadata,
};
