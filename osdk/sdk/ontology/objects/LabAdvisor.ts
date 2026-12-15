import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TestProtocol } from './TestProtocol.js';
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

export namespace LabAdvisor {
  export type PropertyKeys =
    | 'advisorId'
    | 'advisorName'
    | 'approvalRate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expertiseDomain'
    | 'governanceStatus'
    | 'isActive'
    | 'lastActiveAt'
    | 'proposalCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposedProtocols: TestProtocol.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdvisorName'
     */
    readonly advisorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalRate'
     */
    readonly approvalRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExpertiseDomain'
     */
    readonly expertiseDomain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActiveAt'
     */
    readonly lastActiveAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalCount'
     */
    readonly proposalCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LabAdvisor, LabAdvisor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LabAdvisor.Props = keyof LabAdvisor.Props,
  > = $Osdk.Instance<LabAdvisor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LabAdvisor.Props = keyof LabAdvisor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LabAdvisor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LabAdvisor';
  primaryKeyApiName: 'advisorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LabAdvisor.ObjectSet;
    props: LabAdvisor.Props;
    linksType: LabAdvisor.Links;
    strictProps: LabAdvisor.StrictProps;
    requiredProps: 'advisorId';
    apiName: 'LabAdvisor';
    description: 'An autonomous lab advisor agent that proposes test protocols, sample analyses, and calibration schedules.';
    displayName: 'Lab Advisor';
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
      proposedProtocols: $ObjectMetadata.Link<TestProtocol, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisorName'
       */
      advisorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalRate'
       */
      approvalRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExpertiseDomain'
       */
      expertiseDomain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActiveAt'
       */
      lastActiveAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalCount'
       */
      proposalCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.LabAdvisor';
    status: 'ACTIVE';
    titleProperty: 'advisorId';
    type: 'object';
    visibility: undefined;
  };
}

export const LabAdvisor = {
  type: 'object',
  apiName: 'LabAdvisor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LabAdvisor',
  },
} satisfies LabAdvisor & { internalDoNotUseMetadata: { rid: string } } as LabAdvisor;
