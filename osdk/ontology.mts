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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-gtin-issuance under ADR-2608130100 and ADR-0093.",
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

export const objBrandOwner = defineObject({
  apiName: "BrandOwner",
  displayName: "Brand Owner",
  pluralDisplayName: "Brand Owners",
  description: "A small manufacturer or brand owner who holds a GS1 company prefix and requires GTIN allocation assistance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    gs1CompanyPrefix: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGtinAllocationRequest = defineObject({
  apiName: "GtinAllocationRequest",
  displayName: "GTIN Allocation Request",
  pluralDisplayName: "GTIN Allocation Requests",
  description: "A request submitted by a brand owner to allocate one or more GTINs within their held GS1 company prefix.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestedGtin: str(),
    gtinLength: int(),
    productDescription: str(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrefixRecord = defineObject({
  apiName: "PrefixRecord",
  displayName: "GS1 Prefix Record",
  pluralDisplayName: "GS1 Prefix Records",
  description: "A validated record of a GS1 company prefix held by a brand owner, including validity and expiry metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prefixValue: str(),
    isValid: bool(),
    expiryDate: ts(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllocationLedgerEntry = defineObject({
  apiName: "AllocationLedgerEntry",
  displayName: "Allocation Ledger Entry",
  pluralDisplayName: "Allocation Ledger Entrys",
  description: "An immutable audit-ledger entry recording a confirmed GTIN allocation within a prefix.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocatedGtin: str(),
    checkDigitValid: bool(),
    allocatedAt: ts(),
    sequenceNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllocationGovernor = defineObject({
  apiName: "AllocationGovernor",
  displayName: "Allocation Governor",
  pluralDisplayName: "Allocation Governors",
  description: "The governance actor that enforces prefix validity, GTIN uniqueness, and check-digit rules before allowing allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorPolicy: str(),
    enforcementEnabled: bool(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllocationAdvisor = defineObject({
  apiName: "AllocationAdvisor",
  displayName: "Allocation Advisor",
  pluralDisplayName: "Allocation Advisors",
  description: "An advisory actor that recommends GTIN allocation strategies and flags potential duplicates or invalid patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisoryMode: str(),
    duplicateThreshold: dbl(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoldsPrefix = defineLink({
  apiName: "holdsPrefix",
  one: {
    object: objBrandOwner,
    metadata: {
      apiName: "prefixRecords",
      displayName: "prefixRecords",
      pluralDisplayName: "prefixRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrefixRecord,
    metadata: {
      apiName: "owner",
      displayName: "owner",
      pluralDisplayName: "owner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubmitsRequest = defineLink({
  apiName: "submitsRequest",
  one: {
    object: objBrandOwner,
    metadata: {
      apiName: "allocationRequests",
      displayName: "allocationRequests",
      pluralDisplayName: "allocationRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGtinAllocationRequest,
    metadata: {
      apiName: "submittingOwner",
      displayName: "submittingOwner",
      pluralDisplayName: "submittingOwner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesLedgerEntry = defineLink({
  apiName: "producesLedgerEntry",
  one: {
    object: objGtinAllocationRequest,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllocationLedgerEntry,
    metadata: {
      apiName: "sourceRequest",
      displayName: "sourceRequest",
      pluralDisplayName: "sourceRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsAllocation = defineLink({
  apiName: "governsAllocation",
  one: {
    object: objAllocationGovernor,
    metadata: {
      apiName: "governedRequests",
      displayName: "governedRequests",
      pluralDisplayName: "governedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGtinAllocationRequest,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisesGovernor = defineLink({
  apiName: "advisesGovernor",
  one: {
    object: objAllocationAdvisor,
    metadata: {
      apiName: "advisedGovernors",
      displayName: "advisedGovernors",
      pluralDisplayName: "advisedGovernors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllocationGovernor,
    metadata: {
      apiName: "advisingActor",
      displayName: "advisingActor",
      pluralDisplayName: "advisingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidatePrefix = defineCreateObjectAction({
  objectType: objPrefixRecord,
  apiName: "validate-prefix",
  displayName: "Validate GS1 Prefix",
  description: "Runs structural and GS1-spec validation on a prefix record, updating isValid and lastVerifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    prefixValue: reqStr(),
    isValid: reqBool(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAllocationRequest = defineCreateObjectAction({
  objectType: objGtinAllocationRequest,
  apiName: "approve-allocation-request",
  displayName: "Approve Allocation Request",
  description: "Approves a pending GTIN allocation request after governor checks pass, transitioning status to approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedGtin: reqStr(),
    gtinLength: reqInt(),
    productDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectAllocationRequest = defineCreateObjectAction({
  objectType: objGtinAllocationRequest,
  apiName: "reject-allocation-request",
  displayName: "Reject Allocation Request",
  description: "Rejects a pending GTIN allocation request with a reason code, transitioning status to rejected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedGtin: reqStr(),
    gtinLength: reqInt(),
    productDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerEntry = defineCreateObjectAction({
  objectType: objAllocationLedgerEntry,
  apiName: "record-ledger-entry",
  displayName: "Record Ledger Entry",
  description: "Appends an immutable audit-ledger entry for a confirmed GTIN allocation, enforcing sequence uniqueness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocatedGtin: reqStr(),
    checkDigitValid: reqBool(),
    allocatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAdvisoryEvaluation = defineCreateObjectAction({
  objectType: objAllocationAdvisor,
  apiName: "run-advisory-evaluation",
  displayName: "Run Advisory Evaluation",
  description: "Triggers the advisor to scan recent allocations and flag potential duplicates or invalid GTIN patterns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advisoryMode: reqStr(),
    duplicateThreshold: reqDbl(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
