import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeTestProtocol {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    calibrationId: {
      displayName: 'CalibrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveId: {
      displayName: 'DirectiveId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    methodology: {
      displayName: 'Methodology';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedBy: {
      displayName: 'ProposedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    protocolId: {
      displayName: 'ProtocolId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Allows the lab advisor to submit a new test protocol proposal for governor review.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly calibrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly methodology: ActionParam.PrimitiveType<'string'>;

    readonly proposedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly protocolId: ActionParam.PrimitiveType<'string'>;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows the lab advisor to submit a new test protocol proposal for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeTestProtocol.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeTestProtocol.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows the lab advisor to submit a new test protocol proposal for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"string">} [calibrationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [directiveId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} methodology
 * @param {ActionParam.PrimitiveType<"string">} [proposedBy]
 * @param {ActionParam.PrimitiveType<"string">} protocolId
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeTestProtocol extends ActionDefinition<proposeTestProtocol.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeTestProtocol';
    description: 'Allows the lab advisor to submit a new test protocol proposal for governor review.';
    displayName: 'Propose Test Protocol';
    modifiedEntities: {
      TestProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeTestProtocol.ParamsDefinition;
    rid: 'ri.action.propose-test-protocol';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-test-protocol';

    signatures: proposeTestProtocol.Signatures;
  };
  apiName: 'proposeTestProtocol';
  type: 'action';
  unsanitizedApiName: 'propose-test-protocol';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeTestProtocol: proposeTestProtocol = {
  apiName: 'proposeTestProtocol',
  type: 'action',
  unsanitizedApiName: 'propose-test-protocol',
  osdkMetadata: $osdkMetadata,
};
