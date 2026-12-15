import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3111 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTestProtocol = defineObject({
  apiName: "TestProtocol",
  displayName: "Test Protocol",
  pluralDisplayName: "Test Protocols",
  description: "A proposed or approved analytical test protocol for a specific measurement or analysis procedure.",
  primaryKeyPropertyApiName: "protocolId",
  titlePropertyApiName: "protocolId",
  implementsInterfaces: interfaceMapping,
  properties: {
    protocolId: str(),
    protocolName: str(),
    methodology: str(),
    status: str(),
    proposedBy: str(),
    governorApproved: bool(),
    calibrationId: str(),
    advisorId: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSampleRecord = defineObject({
  apiName: "SampleRecord",
  displayName: "Sample Record",
  pluralDisplayName: "Sample Records",
  description: "A physical sample tracked through the analytical workflow from receipt to result logging.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    sampleLabel: str(),
    materialType: str(),
    intakeTimestamp: ts(),
    verificationStatus: str(),
    chainOfCustody: str(),
    isVerified: bool(),
    protocolId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentCalibration = defineObject({
  apiName: "EquipmentCalibration",
  displayName: "Equipment Calibration",
  pluralDisplayName: "Equipment Calibrations",
  description: "A calibration event or schedule for analytical lab equipment ensuring measurement accuracy.",
  primaryKeyPropertyApiName: "calibrationId",
  titlePropertyApiName: "calibrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    calibrationId: str(),
    equipmentId: str(),
    calibrationType: str(),
    toleranceRange: dbl(),
    performedAt: ts(),
    isPassed: bool(),
    nextDueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnalysisResult = defineObject({
  apiName: "AnalysisResult",
  displayName: "Analysis Result",
  pluralDisplayName: "Analysis Results",
  description: "A logged analytical result from a test protocol execution on a sample.",
  primaryKeyPropertyApiName: "resultId",
  titlePropertyApiName: "resultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    resultId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    isOutOfSpec: bool(),
    specificationLower: dbl(),
    specificationUpper: dbl(),
    loggedAt: ts(),
    protocolId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabAdvisor = defineObject({
  apiName: "LabAdvisor",
  displayName: "Lab Advisor",
  pluralDisplayName: "Lab Advisors",
  description: "An autonomous lab advisor agent that proposes test protocols, sample analyses, and calibration schedules.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    advisorName: str(),
    expertiseDomain: str(),
    isActive: bool(),
    proposalCount: int(),
    approvalRate: dbl(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A directive issued by the Lab Technician Governor to gate, approve, or escalate lab operations.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    rationale: str(),
    integrityLevel: str(),
    issuedAt: ts(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProtocolCoversSample = defineLink({
  apiName: "protocolCoversSample",
  one: {
    object: objTestProtocol,
    metadata: {
      apiName: "coveredSamples",
      displayName: "coveredSamples",
      pluralDisplayName: "coveredSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSampleRecord,
    metadata: {
      apiName: "coveringProtocols",
      displayName: "coveringProtocols",
      pluralDisplayName: "coveringProtocols",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "protocolId",
});

export const linkProtocolYieldsResult = defineLink({
  apiName: "protocolYieldsResult",
  one: {
    object: objTestProtocol,
    metadata: {
      apiName: "producedResults",
      displayName: "producedResults",
      pluralDisplayName: "producedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnalysisResult,
    metadata: {
      apiName: "sourceProtocol",
      displayName: "sourceProtocol",
      pluralDisplayName: "sourceProtocol",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "protocolId",
});

export const linkEquipmentSupportsProtocol = defineLink({
  apiName: "equipmentSupportsProtocol",
  one: {
    object: objEquipmentCalibration,
    metadata: {
      apiName: "supportedProtocols",
      displayName: "supportedProtocols",
      pluralDisplayName: "supportedProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "supportingCalibration",
      displayName: "supportingCalibration",
      pluralDisplayName: "supportingCalibration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "calibrationId",
});

export const linkAdvisorProposesProtocol = defineLink({
  apiName: "advisorProposesProtocol",
  one: {
    object: objLabAdvisor,
    metadata: {
      apiName: "proposedProtocols",
      displayName: "proposedProtocols",
      pluralDisplayName: "proposedProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "proposingAdvisor",
      displayName: "proposingAdvisor",
      pluralDisplayName: "proposingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkGovernorDirectsProtocol = defineLink({
  apiName: "governorDirectsProtocol",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedProtocols",
      displayName: "governedProtocols",
      pluralDisplayName: "governedProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const actionProposeTestProtocol = defineCreateObjectAction({
  objectType: objTestProtocol,
  apiName: "propose-test-protocol",
  displayName: "Propose Test Protocol",
  description: "Allows the lab advisor to submit a new test protocol proposal for governor review.",
  status: "active",
  parameterConfiguration: {
    protocolId: reqStr(),
    protocolName: reqStr(),
    methodology: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProtocol = defineCreateObjectAction({
  objectType: objTestProtocol,
  apiName: "approve-protocol",
  displayName: "Approve Protocol",
  description: "Allows the Lab Technician Governor to approve a proposed test protocol for execution.",
  status: "active",
  parameterConfiguration: {
    protocolId: reqStr(),
    protocolName: reqStr(),
    methodology: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAnalysisResult = defineCreateObjectAction({
  objectType: objAnalysisResult,
  apiName: "log-analysis-result",
  displayName: "Log Analysis Result",
  description: "Records a new analytical result from a completed test protocol execution.",
  status: "active",
  parameterConfiguration: {
    resultId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    isOutOfSpec: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateOutOfSpec = defineCreateObjectAction({
  objectType: objAnalysisResult,
  apiName: "escalate-out-of-spec",
  displayName: "Escalate Out-of-Specification",
  description: "Flags an out-of-specification result for human-in-the-loop review and escalation.",
  status: "active",
  parameterConfiguration: {
    resultId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    isOutOfSpec: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentCalibration = defineCreateObjectAction({
  objectType: objEquipmentCalibration,
  apiName: "schedule-equipment-calibration",
  displayName: "Schedule Equipment Calibration",
  description: "Creates or updates a calibration schedule for lab equipment.",
  status: "active",
  parameterConfiguration: {
    calibrationId: reqStr(),
    equipmentId: reqStr(),
    calibrationType: reqStr(),
    toleranceRange: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
