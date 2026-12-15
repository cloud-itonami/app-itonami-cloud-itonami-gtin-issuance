export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-gtin-issuance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-iss-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtinissuance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGtinIssuance" as const;
export const ONTOLOGY_DISPLAY_NAME = "GS1 Prefix & GTIN Allocation Service" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent service that gates GTIN allocation within a GS1 company prefix already held by a brand owner, enforcing prefix validity, GTIN check-digit correctness, and allocation unique" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gtin-issuance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrandOwner": "entityId",
  "GtinAllocationRequest": "entityId",
  "PrefixRecord": "entityId",
  "AllocationLedgerEntry": "entityId",
  "AllocationGovernor": "entityId",
  "AllocationAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-prefix": {
    "objectType": "PrefixRecord",
    "primaryKey": "entityId"
  },
  "approve-allocation-request": {
    "objectType": "GtinAllocationRequest",
    "primaryKey": "entityId"
  },
  "reject-allocation-request": {
    "objectType": "GtinAllocationRequest",
    "primaryKey": "entityId"
  },
  "record-ledger-entry": {
    "objectType": "AllocationLedgerEntry",
    "primaryKey": "entityId"
  },
  "run-advisory-evaluation": {
    "objectType": "AllocationAdvisor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
