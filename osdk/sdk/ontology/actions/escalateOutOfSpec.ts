import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateOutOfSpec {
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
    isOutOfSpec: {
      displayName: 'IsOutOfSpec';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    protocolId: {
      displayName: 'ProtocolId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resultId: {
      displayName: 'ResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specificationLower: {
      displayName: 'SpecificationLower';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    specificationUpper: {
      displayName: 'SpecificationUpper';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Flags an out-of-specification result for human-in-the-loop review and escalation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOutOfSpec: ActionParam.PrimitiveType<'boolean'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly protocolId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultId: ActionParam.PrimitiveType<'string'>;

    readonly specificationLower?: ActionParam.PrimitiveType<'double'> | null;

    readonly specificationUpper?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an out-of-specification result for human-in-the-loop review and escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateOutOfSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateOutOfSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an out-of-specification result for human-in-the-loop review and escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOutOfSpec
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} [protocolId]
 * @param {ActionParam.PrimitiveType<"string">} resultId
 * @param {ActionParam.PrimitiveType<"double">} [specificationLower]
 * @param {ActionParam.PrimitiveType<"double">} [specificationUpper]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateOutOfSpec extends ActionDefinition<escalateOutOfSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateOutOfSpec';
    description: 'Flags an out-of-specification result for human-in-the-loop review and escalation.';
    displayName: 'Escalate Out-of-Specification';
    modifiedEntities: {
      AnalysisResult: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateOutOfSpec.ParamsDefinition;
    rid: 'ri.action.escalate-out-of-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-out-of-spec';

    signatures: escalateOutOfSpec.Signatures;
  };
  apiName: 'escalateOutOfSpec';
  type: 'action';
  unsanitizedApiName: 'escalate-out-of-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateOutOfSpec: escalateOutOfSpec = {
  apiName: 'escalateOutOfSpec',
  type: 'action',
  unsanitizedApiName: 'escalate-out-of-spec',
  osdkMetadata: $osdkMetadata,
};
