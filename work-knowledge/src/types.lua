-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local work = require("work")

-- A knowledge base that holds one complete build of a board's documents. The
-- id names the base before it exists, so a repeated build step finds it again.
type Generation = { id: string, kb_id: string?, registration: integer }
type State = { revision: integer?, active: Generation?, building: Generation?, retired: { Generation }?,
    token: string?, deleting: boolean? }
type WorkerConfig = { board_id: string, attachment_id: string, plugin: string, start_seq: integer }
type ProjectionRequest = { thread_id: string, projection: { id: string, kind: string, body: { worker_config: WorkerConfig } },
    range: { from_seq: integer, to_seq: integer } }
type ProjectionResult = { last_seq: integer, patch: { token: string? }? }

-- A document write for one item. A missing content removes the item's document.
type Document = { item_id: string, updated_seq: integer, title: string?, content: string? }
type EnsureRequest = { name: string }
type EnsureResult = { kb_id: string }
type WriteRequest = { kb_id: string, board_id: string, documents: { Document } }
type QueryRequest = { kb_id: string, query: string, limit: integer, offset: integer }
type QueryPage = { ids: { string }, next_offset: integer? }
type DropRequest = { name: string, kb_id: string? }

type Match = { items: { work.ItemView }, incomplete: boolean? }
type RelatedRequest = { board_id: string, item_id: string }
type RelatedItem = { id: string, key: string, title: string }
type RelatedResult = { items: { RelatedItem }, incomplete: boolean? }

return {
    Generation = Generation, State = State, WorkerConfig = WorkerConfig, ProjectionRequest = ProjectionRequest,
    ProjectionResult = ProjectionResult, Document = Document, EnsureRequest = EnsureRequest, EnsureResult = EnsureResult,
    WriteRequest = WriteRequest, QueryRequest = QueryRequest, QueryPage = QueryPage, DropRequest = DropRequest,
    Match = Match, RelatedRequest = RelatedRequest, RelatedItem = RelatedItem, RelatedResult = RelatedResult,
}
