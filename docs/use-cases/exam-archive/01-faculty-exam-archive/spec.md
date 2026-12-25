# Technical specification

Resolve filters against a versioned course catalog on the server. Allow a course to belong to multiple departments through explicit mappings. Keep historical mappings when names change. Use the starting year of the semester for indexing. Distinguish repeat sittings within one term.

A curator creates a draft. The moderator checks the source, confirms the sitting has ended, and records clearance. Publish only if the stored revision and state still match. Edits supersede approval. Recheck visibility on every read, including search hits and redirects. Withdrawal blocks the record first, then purges caches, search, sitemap and any derived indexes. Retry failed purges and alert the archive lead.

The catalog source, storage engine, web framework and source access policy remain open.
