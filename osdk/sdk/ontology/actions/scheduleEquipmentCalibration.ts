import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleEquipmentCalibration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationId: {
      displayName: 'CalibrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    calibrationType: {
      displayName: 'CalibrationType';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equipmentId: {
      displayName: 'EquipmentId';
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
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nextDueDate: {
      displayName: 'NextDueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toleranceRange: {
      displayName: 'ToleranceRange';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates or updates a calibration schedule for lab equipment.
   */
  export interface Params {
    readonly calibrationId: ActionParam.PrimitiveType<'string'>;

    readonly calibrationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nextDueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly performedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toleranceRange: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a calibration schedule for lab equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleEquipmentCalibration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleEquipmentCalibration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a calibration schedule for lab equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} calibrationId
 * @param {ActionParam.PrimitiveType<"string">} calibrationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextDueDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [performedAt]
 * @param {ActionParam.PrimitiveType<"double">} toleranceRange
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleEquipmentCalibration extends ActionDefinition<scheduleEquipmentCalibration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleEquipmentCalibration';
    description: 'Creates or updates a calibration schedule for lab equipment.';
    displayName: 'Schedule Equipment Calibration';
    modifiedEntities: {
      EquipmentCalibration: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleEquipmentCalibration.ParamsDefinition;
    rid: 'ri.action.schedule-equipment-calibration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-equipment-calibration';

    signatures: scheduleEquipmentCalibration.Signatures;
  };
  apiName: 'scheduleEquipmentCalibration';
  type: 'action';
  unsanitizedApiName: 'schedule-equipment-calibration';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleEquipmentCalibration: scheduleEquipmentCalibration = {
  apiName: 'scheduleEquipmentCalibration',
  type: 'action',
  unsanitizedApiName: 'schedule-equipment-calibration',
  osdkMetadata: $osdkMetadata,
};
