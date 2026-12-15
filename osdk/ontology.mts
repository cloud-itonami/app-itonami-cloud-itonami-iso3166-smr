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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-smr under ADR-2608130100 and ADR-0093.",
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

export const objProcurementEngagement = defineObject({
  apiName: "ProcurementEngagement",
  displayName: "Procurement Engagement",
  pluralDisplayName: "Procurement Engagements",
  description: "A public-sector procurement procedure initiated by a contracting body under Legge 96/1999 Art.1, tracking the full lifecycle from notice to award.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractingBodyCode: str(),
    procedureType: str(),
    estimatedValueSmc: dbl(),
    noticePublishedAt: ts(),
    awardDecisionAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBidderEntity = defineObject({
  apiName: "BidderEntity",
  displayName: "Bidder Entity",
  pluralDisplayName: "Bidder Entitys",
  description: "A legal person or natural person participating in a procurement engagement, tracked through registration, licensing, and tax-address obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalFormCode: str(),
    registrationNumber: str(),
    codiceOperatoreEconomico: str(),
    isNonResident: bool(),
    smTaxAddressEstablished: bool(),
    incorporatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessLicenceRecord = defineObject({
  apiName: "BusinessLicenceRecord",
  displayName: "Business Licence Record",
  pluralDisplayName: "Business Licence Records",
  description: "A business-operating licence issued under Legge 129/2010, tracking the sequential two-act model for legal persons per Art.8.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenceNumber: str(),
    licenceCategory: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    industrialLicenceRef: str(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheckResult = defineObject({
  apiName: "ComplianceCheckResult",
  displayName: "Compliance Check Result",
  pluralDisplayName: "Compliance Check Results",
  description: "The outcome of a single governor check (one of the 7-check suite) applied to a bidder entity within a procurement engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkCode: str(),
    checkStatus: str(),
    evidenceRefs: str(),
    evaluatedAt: ts(),
    isFlagshipCheck: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal obligation imposed on a bidder entity by San Marino statute, tracked from identification through discharge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteReference: str(),
    obligationType: str(),
    deadlineAt: ts(),
    isDischarged: bool(),
    dischargedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit-ledger entry recording a governor decision or action taken on a compliance case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    decisionCode: str(),
    rationaleText: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasBidder = defineLink({
  apiName: "engagementHasBidder",
  one: {
    object: objProcurementEngagement,
    metadata: {
      apiName: "bidderEntities",
      displayName: "bidderEntities",
      pluralDisplayName: "bidderEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBidderEntity,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidderHoldsLicence = defineLink({
  apiName: "bidderHoldsLicence",
  one: {
    object: objBidderEntity,
    metadata: {
      apiName: "licenceRecords",
      displayName: "licenceRecords",
      pluralDisplayName: "licenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessLicenceRecord,
    metadata: {
      apiName: "holderEntity",
      displayName: "holderEntity",
      pluralDisplayName: "holderEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementTriggersCheck = defineLink({
  apiName: "engagementTriggersCheck",
  one: {
    object: objProcurementEngagement,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheckResult,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidderCarriesObligation = defineLink({
  apiName: "bidderCarriesObligation",
  one: {
    object: objBidderEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "obligatedEntity",
      displayName: "obligatedEntity",
      pluralDisplayName: "obligatedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckProducesAuditEntry = defineLink({
  apiName: "checkProducesAuditEntry",
  one: {
    object: objComplianceCheckResult,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "sourceCheck",
      displayName: "sourceCheck",
      pluralDisplayName: "sourceCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBidderEntity = defineCreateObjectAction({
  objectType: objBidderEntity,
  apiName: "register-bidder-entity",
  displayName: "Register Bidder Entity",
  description: "Create a new bidder entity record with Registro delle Società registration and Codice Operatore Economico assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalFormCode: reqStr(),
    registrationNumber: reqStr(),
    codiceOperatoreEconomico: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheckResult,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Run a single governor check against a bidder entity within an active procurement engagement and record the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkCode: reqStr(),
    checkStatus: reqStr(),
    evidenceRefs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueBusinessLicence = defineCreateObjectAction({
  objectType: objBusinessLicenceRecord,
  apiName: "issue-business-licence",
  displayName: "Issue Business Licence",
  description: "Issue a business-operating licence under Legge 129/2010 following the sequential two-act model for legal persons.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenceNumber: reqStr(),
    licenceCategory: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDischargeStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "discharge-statutory-obligation",
  displayName: "Discharge Statutory Obligation",
  description: "Mark a statutory obligation as discharged and record the discharge timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteReference: reqStr(),
    obligationType: reqStr(),
    deadlineAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objGovernorAuditEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Seal a governor audit entry in the immutable audit ledger, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    decisionCode: reqStr(),
    rationaleText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
