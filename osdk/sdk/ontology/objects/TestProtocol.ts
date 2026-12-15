import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SampleRecord } from './SampleRecord.js';
import type { AnalysisResult } from './AnalysisResult.js';
import type { EquipmentCalibration } from './EquipmentCalibration.js';
import type { LabAdvisor } from './LabAdvisor.js';
import type { GovernorDirective } from './GovernorDirective.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TestProtocol {
  export type PropertyKeys =
    | 'advisorId'
    | 'calibrationId'
    | 'createdAt'
    | 'directiveId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'methodology'
    | 'proposedBy'
    | 'protocolId'
    | 'protocolName'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredSamples: SampleRecord.ObjectSet;
    readonly governingDirective: $SingleLinkAccessor<GovernorDirective>;
    readonly producedResults: AnalysisResult.ObjectSet;
    readonly proposingAdvisor: $SingleLinkAccessor<LabAdvisor>;
    readonly supportingCalibration: $SingleLinkAccessor<EquipmentCalibration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CalibrationId'
     */
    readonly calibrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DirectiveId'
     */
    readonly directiveId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Methodology'
     */
    readonly methodology: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedBy'
     */
    readonly proposedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtocolId'
     */
    readonly protocolId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProtocolName'
     */
    readonly protocolName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TestProtocol, TestProtocol.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestProtocol.Props = keyof TestProtocol.Props,
  > = $Osdk.Instance<TestProtocol, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestProtocol.Props = keyof TestProtocol.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestProtocol extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestProtocol';
  primaryKeyApiName: 'protocolId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestProtocol.ObjectSet;
    props: TestProtocol.Props;
    linksType: TestProtocol.Links;
    strictProps: TestProtocol.StrictProps;
    requiredProps: 'protocolId';
    apiName: 'TestProtocol';
    description: 'A proposed or approved analytical test protocol for a specific measurement or analysis procedure.';
    displayName: 'Test Protocol';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveredSamples: $ObjectMetadata.Link<SampleRecord, true>;
      governingDirective: $ObjectMetadata.Link<GovernorDirective, false>;
      producedResults: $ObjectMetadata.Link<AnalysisResult, true>;
      proposingAdvisor: $ObjectMetadata.Link<LabAdvisor, false>;
      supportingCalibration: $ObjectMetadata.Link<EquipmentCalibration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'protocolId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CalibrationId'
       */
      calibrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DirectiveId'
       */
      directiveId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Methodology'
       */
      methodology: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedBy'
       */
      proposedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolId'
       */
      protocolId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolName'
       */
      protocolName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TestProtocol';
    status: 'ACTIVE';
    titleProperty: 'protocolId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestProtocol = {
  type: 'object',
  apiName: 'TestProtocol',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'protocolId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestProtocol',
  },
} satisfies TestProtocol & { internalDoNotUseMetadata: { rid: string } } as TestProtocol;
