<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-gtin-issuance — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-iss-v1`
- **Display Name**: GTIN-ISSUANCE Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `gtinIssuanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gtinIssuanceToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `GtinIssuanceSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (GTIN-ISSUANCE).
- `GtinIssuanceConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `GtinIssuanceCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting GTIN-ISSUANCE concepts to external registries.
- `GtinIssuanceReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for GTIN-ISSUANCE.
