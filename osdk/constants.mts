export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.labanalyticalchemistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3111" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lab Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous lab advisor operations covering test protocols, sample analysis, equipment calibration, and result logging under governor-gated actor control for ISCO-08 3111 (Chemical and Phy" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lab-analytical-chemistry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TestProtocol": "protocolId",
  "SampleRecord": "sampleId",
  "EquipmentCalibration": "calibrationId",
  "AnalysisResult": "resultId",
  "LabAdvisor": "advisorId",
  "GovernorDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "propose-test-protocol": {
    "objectType": "TestProtocol",
    "primaryKey": "protocolId"
  },
  "approve-protocol": {
    "objectType": "TestProtocol",
    "primaryKey": "protocolId"
  },
  "log-analysis-result": {
    "objectType": "AnalysisResult",
    "primaryKey": "resultId"
  },
  "escalate-out-of-spec": {
    "objectType": "AnalysisResult",
    "primaryKey": "resultId"
  },
  "schedule-equipment-calibration": {
    "objectType": "EquipmentCalibration",
    "primaryKey": "calibrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
