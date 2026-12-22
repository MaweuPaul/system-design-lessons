# Advanced lessons: plan

Lessons 1 to 6 are now on the site. 8 became the ticket sale project. 7 became the overload lesson.

The order is my own, built from the research: storage first, then agreement, then work that spans services, then failure at scale.

| # | Lesson | What it teaches | "Try it yourself" | Main source |
| --- | --- | --- | --- | --- |
| 1 | Splitting the database (sharding) | Choosing a key, uneven shards, questions that touch every shard | Number of shards, how popular one key is | [Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) |
| 2 | Adding a shard without chaos (consistent hashing) | Going from 3 to 4 machines moves about 75% of keys with simple hashing, about 25% with a ring. One very hot key still lands on one machine | Add and remove machines | [Princeton slides](https://www.cs.princeton.edu/courses/archive/fall16/cos418/docs/L12-scaling.pdf) |
| 3 | Agreeing on a leader (consensus) | Majority votes, 3 of 5, why the smaller side of a split must stop | Cut the network, stop machines | [Raft](https://raft.github.io/) |
| 4 | Event streams | Partitions, order only within a partition, repeated delivery after a crash | Partitions and readers | [Kafka design](https://docs.confluent.io/kafka/design/consumer-design.html) |
| 5 | Saving and telling, together (outbox) | Why a save and a message can disagree, and how one local transaction fixes it | Crash at different moments | [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) |
| 6 | An order across many services (saga) | Undo steps, and what happens when an undo fails | Choose which step fails | [Saga pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) |
| 7 | Overload that will not go away | Retries that keep a system down, dropping some work to save the rest | Retries and share of traffic dropped | [Google SRE Book](https://sre.google/sre-book/addressing-cascading-failures/) |
| 8 | Putting it together | Design a ticket sale from everything above | Pick the parts | All of the above |

Before each lesson is written, its main source should be read in full. So far most were only found by search and seen in summary.
