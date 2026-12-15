export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-smr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.smrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Smr" as const;
export const ONTOLOGY_DISPLAY_NAME = "San Marino Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance in the Republic of San Marino, covering procurement engagements, company registration, business licensing, and statutory tax obligations und" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/smr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementEngagement": "entityId",
  "BidderEntity": "entityId",
  "BusinessLicenceRecord": "entityId",
  "ComplianceCheckResult": "entityId",
  "StatutoryObligation": "entityId",
  "GovernorAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-bidder-entity": {
    "objectType": "BidderEntity",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheckResult",
    "primaryKey": "entityId"
  },
  "issue-business-licence": {
    "objectType": "BusinessLicenceRecord",
    "primaryKey": "entityId"
  },
  "discharge-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "GovernorAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
