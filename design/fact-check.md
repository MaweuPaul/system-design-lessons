# Fact check (22 December 2026)

## Confirmed on the source page
| Claim | Source |
| --- | --- |
| A repeated request with the same key returns the saved result | [Stripe](https://docs.stripe.com/api/idempotent_requests) |
| Without an index the whole table is read; the database skips the index when a full read is quicker | [PostgreSQL](https://www.postgresql.org/docs/current/indexes-intro.html) |
| A multi-column index works best when you search by its first columns | [PostgreSQL](https://www.postgresql.org/docs/current/indexes-multicolumn.html) |
| Change the database first, then delete the cached copy | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) |
| A shared cache can leak personal pages | [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) |
| A new secure connection takes two round trips (TLS 1.3) or three (TLS 1.2) | [MDN](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) |
| Edge servers fetch on first request and reuse open connections to the origin | [web.dev](https://web.dev/articles/content-delivery-networks) |
| Read copies lag behind, can be promoted, and unsent changes can be lost | [AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html), [PostgreSQL](https://www.postgresql.org/docs/current/warm-standby.html) |
| Token bucket; let people in if the counter is down; 429 with a waiting time | [Stripe](https://stripe.com/blog/rate-limiters), [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429) |
| Breaker states; add randomness to retries; repeats multiply across layers | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker), [Amazon](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) |
| What makes a good shard key, and that changing it is costly | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) |
| Events stay after reading; same key, same partition; one reader per partition in a group; repeats can happen | [Confluent](https://docs.confluent.io/kafka/introduction.html), [delivery](https://docs.confluent.io/kafka/design/delivery-semantics.html) |
| Outbox saves both together; messages can go out twice | [microservices.io](https://microservices.io/patterns/data/transactional-outbox.html) |
| Saga undo steps, point of no return, repeatable steps after it | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) |
| Majority sizes, 3 or 5 servers, random election delays, the newer election wins | [HashiCorp](https://developer.hashicorp.com/consul/docs/concept/consensus), [Raft paper](https://raft.github.io/raft.pdf) |
| Successful microservices mostly began as monoliths; remote calls are slow and can fail | [Fowler](https://martinfowler.com/bliki/MonolithFirst.html), [trade-offs](https://martinfowler.com/articles/microservice-trade-offs.html) |
| Moving piece by piece behind a front door | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) |
| Slow password hashes, salts, Argon2id; visit passes that are random, renewed at login, HttpOnly and Secure; permission checked on every request; MFA as the best defence against most password attacks | [OWASP cheat sheets](https://cheatsheetseries.owasp.org/) |
| Four golden signals; averages hide slow requests; alerts on symptoms; error budgets; 100% is not a sensible target | [Google SRE book](https://sre.google/sre-book/monitoring-distributed-systems/) |
| What logs, metrics and traces are | [OpenTelemetry](https://opentelemetry.io/docs/concepts/observability-primer/) |
| Strengths of relational, document, key-value, graph, time-series and search stores | [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models) |
| A 301 may be stored by default, a 302 may not; the Location header | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) |
| WebSockets start as an HTTP request; server-sent events are one-way and reconnect; heartbeats | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) |
| Reconnect after a random wait, then wait longer each time | [RFC 6455, 7.2.3](https://www.rfc-editor.org/rfc/rfc6455#section-7.2.3) |
| Ready-made timelines, 800 entries, only ids, inactive users skipped. A 2013 second-hand summary; merging star accounts was described there as a direction, not a finished system | [High Scalability](https://highscalability.com/the-architecture-twitter-uses-to-deal-with-150m-active-users/) |
| The second change to a row waits, then checks its condition again | [PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html) |
| Checkout sessions last at least 30 minutes and can be ended early | [Stripe](https://docs.stripe.com/payments/checkout/managing-limited-inventory) |
| GET only reads; GET, PUT and DELETE are idempotent, POST is not; status code groups | [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) |
| Pages that continue from an object's id | [Stripe](https://docs.stripe.com/api/pagination) |
| Buckets and keys; presigned links; uploads in parts, any order, one part resent alone | [AWS S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) |
| Blue-green; expand, migrate, contract; rolling updates without downtime | [Fowler](https://martinfowler.com/bliki/ParallelChange.html), [Kubernetes](https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/) |
| Refuse early and cheaply; check deadlines; short queues; least important first; simpler answers | [Google SRE](https://sre.google/sre-book/handling-overload/) |
| UUIDs are 128 bits and need no central office; version 4 is random and hard on indexes; version 7 starts with the time | [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562.html) |
| CAP: choose only during a partition, "2 of 3" is misleading, both sides are merged afterwards | [Brewer, InfoQ](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) |
| Video in short pieces and several qualities, chosen by the player; playlists; cacheable over HTTP | [MDN](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Audio_and_video_delivery/Live_streaming_web_audio_and_video), [RFC 8216](https://www.rfc-editor.org/rfc/rfc8216.html) |
| Hexagon neighbours are equally far away; H3 comes from Uber; finding things within a distance | [Uber](https://www.uber.com/blog/h3/), [Redis](https://redis.io/docs/latest/commands/geosearch/) |
| Names become addresses: root, then .com, then the site's own name servers; answers are kept for a set time | [AWS](https://aws.amazon.com/route53/what-is-dns/), [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name) |
| A job being worked on is hidden and comes back if not deleted; repeats happen; failing jobs move to a dead-letter queue; order is not guaranteed with several workers | [AWS SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html), [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers) |
| Containers are isolated, share the host's kernel and start faster than virtual machines; images do not change | [Docker](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) |
| Failed containers are restarted; the number of copies follows the load | [Kubernetes](https://kubernetes.io/docs/concepts/overview/) (read partly as a summary) |
| Word list per word; tidying words; misspellings by trigrams; rarer words count more | [PostgreSQL](https://www.postgresql.org/docs/current/textsearch-indexes.html), [trigrams](https://www.postgresql.org/docs/current/pgtrgm.html), [Lucene](https://lucene.apache.org/core/9_0_0/core/org/apache/lucene/search/similarities/TFIDFSimilarity.html) |
| Deadlocks are noticed and one side is stopped; lock in the same order; check for conflicts before saving, for example with a version column | [PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html), [Microsoft](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) |
| Recovery point and recovery time; any moment since the last full backup; copies also copy mistakes; test your backups | [AWS](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html), [PostgreSQL](https://www.postgresql.org/docs/current/continuous-archiving.html), [Google SRE](https://sre.google/sre-book/data-integrity/) |
| Push works with the app closed; addresses go stale and should be removed; messages can expire or be replaced | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Push_API), [Firebase](https://firebase.google.com/docs/cloud-messaging/manage-tokens), [RFC 8030](https://www.rfc-editor.org/rfc/rfc8030.html) |
| Operational transformation (used in Google Docs); CRDTs merge without a central server, also after being offline; changes shown locally first | [Wikipedia](https://en.wikipedia.org/wiki/Operational_transformation), [crdt.tech](https://crdt.tech/), [Figma](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/) |
| Kafka: append-only files, sendfile, committed when all in-sync copies have it, minimum in-sync copies, readers pull, one number per lane, repeats skipped by sender id and counter, log compaction, 3 or 5 controllers | [Kafka design](https://kafka.apache.org/41/design/design/), [controllers](https://kafka.apache.org/41/operations/kraft/) |
| Redis: mostly single threaded, KEYS blocks, lifetimes checked on use and by sampling, pictures or a diary each second, asynchronous copies | [latency](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/), [persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/), [replication](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/), [EXPIRE](https://redis.io/docs/latest/commands/expire/), [eviction](https://redis.io/docs/latest/develop/reference/eviction/) |
| Reading never blocks writing; old versions stay until vacuum; the diary is written first | [MVCC](https://www.postgresql.org/docs/current/mvcc-intro.html), [vacuum](https://www.postgresql.org/docs/current/routine-vacuuming.html), [WAL](https://www.postgresql.org/docs/current/wal-intro.html) |
| Memory table, commit log, sorted unchanging files, Bloom filters ("not here" or "perhaps"), merging, tombstones | [Cassandra](https://cassandra.apache.org/doc/latest/cassandra/architecture/storage-engine.html), [Bloom filters](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/bloom_filters.html), [compaction](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/compaction/overview.html), [RocksDB](https://github.com/facebook/rocksdb/wiki/RocksDB-Overview) |
| Two of three for reads and writes always overlap; hints for absent machines; gossip; last write wins | [Cassandra](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html), [hints](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/hints.html) |
| Lamport counters; 24-hour leap smear; Spanner waits out the uncertainty, usually a few milliseconds; monotonic clocks never go back | [Wikipedia](https://en.wikipedia.org/wiki/Lamport_timestamp), [Google](https://developers.google.com/time/smear), [Spanner](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) |
| Map, sort, reduce; failed parts run again; work goes to where the data is; Spark can keep results in memory | [Hadoop](https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html), [HDFS](https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html), [Spark](https://spark.apache.org/docs/latest/rdd-programming-guide.html) |
| Tokens, one at a time with some chance, KV cache, continuous batching, whole conversation sent each time, looking up documents first | [tokens](https://huggingface.co/docs/transformers/tokenizer_summary), [cache](https://huggingface.co/docs/transformers/cache_explanation), [batching](https://huggingface.co/blog/continuous_batching), [Claude Docs](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), [AWS](https://aws.amazon.com/what-is/retrieval-augmented-generation/) |

## Worked out by calculation
- 10,000 GB at 100 MB a second takes 100,000 seconds, nearly 28 hours.
- Copying back 500 GB at 100 MB a second takes about 83 minutes.
- 62^7 is 3.52 trillion codes: 965 years at 10 million a day. 62^6 lasts 15.6 years.
- 99.9% over 30 days leaves 43.2 minutes.
- 99 requests of 50 ms and one of 5,000 ms average 99.5 ms.
- Going from 3 to 4 machines moves 75% of items with remainders (simulated: 74.7%) and about 25% with a ring (simulated: 23.9%). From 100 to 101 with remainders: 99%.
- Waiting lines use the standard single-line formula for random arrivals: 10 ms at 50% busy, 190 ms at 95%.

## Left out because it could not be confirmed
- The size of each part in Twitter's Snowflake numbers, and Amazon S3's durability figure.

## Not checked line by line
- The waiting room lesson: the AWS page describing one was gone, so the idea is explained as common practice, without a source.
- Every timing, price and visitor count is an invented example, and the site says so.
- The machine cards and tips also contain common engineering advice that was not matched to a source sentence by sentence.
- Capacities, prices and times in the "Build it yourself" exercises are invented for practice, and the page says so.
