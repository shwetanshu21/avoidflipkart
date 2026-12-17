# Case library and conversation curation

This game contains **840 playable cases: 120 at each of seven career levels**.
Each level has 20 original situations, each with six separately written developments and evidence records. Developments are self-contained, so the shuffled full-career deck can present them in any order. The response framing varies by development; the underlying complaint, bureaucratic explanation, relevant remedy and absurd corporate action belong to the particular situation.

## Express career

New runs draw two distinct situations per level by seed, for a complete 14-case career. The first case at each rank comes from the curated conversation pool and the second can be any other opening in that rank. The daily shift gives every player the same Express seed until midnight UTC. The separately seeded HR bank supplies three questions per review from nine fictional dilemmas.

`EXPRESS_CASE_IDS` retains the original Express deck below so old saves and unversioned challenge URLs still work. Those 14 originals, another reference conversation and seven new bespoke openings make up 22 individually written first contacts.

| Level | First conversation | Second conversation |
| --- | --- | --- |
| Customer Care | Mouse requiring an airport boarding pass | Flagship phone replaced by lemon soap |
| Senior Support | Pigeon disqualifies an unboxing video | OTP treated as six satisfied customers |
| Team Lead | Complaint transferred around the office | Hold music promoted into management |
| Grievance Officer | Missing incident simultaneously closed | Invoice requested from a no-reply inbox |
| Operations Director | Warehouse exists only in a presentation | Delivery pincode stranded at Silk Board |
| Flipkart CEO | Paid access to unanswered support | CEO caught in the same impossible return rule |
| Walmart CEO | Pickup locker placed in a lake | Returned air fryers orbiting Earth |

The selected IDs are stable, use the same four mechanical choice kinds as the full deck, and retain deterministic shuffled answer order. Visible replies are customer-facing prose. Scoring, choice kinds and action labels are separate data fields for the engine; the conversation interface must not display them before the player responds.

## Creative reference

The supplied text attachment was headed as a 750-case archive, but its contents combine illustrative cases, partial examples and generation matrices rather than 750 fully expanded incident records. It was used as a creative brief. The game does **not** claim to have imported 750 complete records.

`reference-cases.js` contains original adaptations of the most useful premises, with additional authored developments and conversations. It replaces 15 scenario slots in place, preserving the existing case IDs. The source attachment itself is not distributed. Famous quotations, drawing-based compensation jokes and recognisable borrowed form numbers have not been reproduced.

Indian details are part of the incidents: a housing-society watchman witnesses delivery; an OTP is misused as acceptance; a tiffin allowance follows a complaint around the office; a pincode works at checkout but fails in delivery; a letter travels by speed post; a parcel acquires residency at Silk Board. Later levels expand the same fictional bureaucracy into global operations.

## Metadata and incentives

Every case supplies a `customerMessage`, `orderId`, `priorEscalations` and `internalMemo` as well as the existing body, evidence, subject and four replies. Curated first contacts have independently written conversation text and internal memos. Other developments use their authored complaint and evidence with shared stage framing.

The game's deliberate inversion is consistent: ordinary denials and referrals earn corporate points; the most outrageous answer earns the most and reduces management heat further. Actually helping the customer loses corporate points and raises management heat. These are fictional game incentives, not statements about actual company policies.

All customers, incidents, internal documents and policies are fictional. The case text is bundled locally and works without a content service.

## Customer queue editorial check

Review each situation as a customer, not as someone with a staff login. A ticket should name a concrete order, payment, return, or support problem and give the player a reply that actually addresses it. A customer quote can cite something they received or observed. A routing trace or quality report belongs under the separate support note, not in the customer’s message. The evidence label must describe evidence the scenario actually supplies.

The December audit reviewed all 140 scenario families across seven ranks. It split out 7 staff/training, 5 metrics/reporting, 9 corporate/governance, and 9 weak or generic customer families for full six-stage rewrites (180 tickets). Another 19 families (114 tickets) received a concrete first-person complaint and a specific remedy while keeping their original evidence and developments. Elsewhere, actual authored quotes remain quotes; third-person context is a labelled case summary rather than a faux transcript. The workforce and governance premises took the form of visible order symptoms or were dropped. The review covers Full and both Express entry points, including Daily. No case ID, choice ID, seed algorithm or scoring was changed.

## Verification

Run `node --test game/content.test.js`. Tests check counts, stable IDs, six distinct developments per situation, unique evidence, the four choice kinds, shuffled answer positions, correct incentive directions, 14 original Express cases, 56 unique original Express replies, required conversation metadata, readable length limits and the absence of pre-answer scoring hints.
