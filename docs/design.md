# Events that stand for data: facts, second version

Design note, nothing implemented. It describes how a recording (UFO@home) or a biography (rr0.org) could state what happened as
**events with parameters**, and have the raw values those events imply worked out when they are read, instead of writing them.

## What it is for

A recording today states its tracks value by value. The observer of Silly-le-Long (GEIPAN 2015-05-09194) is 2107 keyframes, each a
latitude, a longitude, a height, a heading and a pitch, every 50 to 250 ms, written by a script beside the case's data
(`add_van.py`). What the script was told is a dozen sentences: he drove at about 106 km/h, slowed to under 50 km/h before the bridge,
looked down the road with the lights in view, glanced at them over his shoulder, then leaned to his mirror and watched them there.

Writing those sentences instead of their values gives three things:

- **Editing.** An author writes "glance at the phenomenon for 1.25 s at 69.75 s", not forty keyframes; and changes it by changing a
  parameter.
- **Size.** A score of events with their parameters instead of thousands of values.
- **Consistency.** Every event of a kind is worked out by the same code, so every one of them moves as a person moves: the turn that
  starts from still and arrives a little past (HumanMotion.gaze), the sway at rest (Stance), the walk's bob (Gait), the gears of a
  van (VehicleDrive). Nothing in a file has to ask for it, and fixing the law fixes every case. Today a script that writes values has
  to reproduce those laws itself, and Silly's did, by copying them.

And a fourth, which the format already wants: **provenance in the file.** Silly's speeds are in the script's comments, not in the
recording: nothing in the file says that 106 km/h is the GEIPAN reconstitution's speed without its factor of 1.3 (CR p.51, derived),
nor that "under 50 km/h at the bridge" is T1's own (CR p.8, stated). An event carries its basis like any value
(`{ value, basis, rationale, how }`, see UfoAtHome's Provenance).

## What the first version had, and what is kept

`@rr0/facts` 0.1 (2024) represents biographical facts: `People`, `Organization`, `Place`, `RR0Time`, and typed events
(`BirthEvent`, `OccupationEvent`, `FoundationEvent`, `StudyEvent`), each rendered through a renderer chosen by the caller, in a
language chosen by the caller ("Josef Allen Hynek est né le 1er mai 1910 à Chicago, fils de…").

**Kept: the idea.** A typed event (who, when, where, what kind, with what) is the fact; what is shown of it is a rendering, and a
fact can have several. The first version had one kind of rendering, text. This one adds a second: the values of the tracks.

**Not kept:**

- its own `People`, `Organization`, `Place`: `@rr0/data` (and `@rr0/place`) hold those now, and they are what both rr0.org and
  UFO@home already speak (see below);
- a class per event kind with a `render(renderer)` method (double dispatch): events are data (JSON), and renderers are looked up by
  `eventType`, so that a new kind is a new entry in a registry, not a new class in every renderer;
- the render options tree (`TimelineRenderOptions` and its nested formats): a renderer takes a language and a few named styles;
- Jest, CircleCI, its `tsc` build: the other packages use Vitest and the GitHub Actions publishing of `@rr0/ufoathome`.

## Where the types come from

From `@rr0/data`, which has already taken the event over from the first version: `RR0Data` (id, title, sources, `events`),
`RR0EventJson` (`type: "event"`, `eventType`, `time` as EDTF, `place`), `PeopleJson`, `OrganizationJson`; `Place` from
`@rr0/place`. A case's `case.json` is already a list of such events (`eventType: "sighting"`, `interpretationOf`).

New types this needs, to be defined in `@rr0/data` (they are things RR0 talks about, not only UFO@home):

- **Vehicle**: what an observer travels in or by. Its kind (car, van, truck, motorcycle, aircraft, boat), a model reference, its
  size, and what an event needs of it: where its seats put an eye, where its mirrors are. UFO@home has the start of it, scattered:
  `Sighting.vehicle` (`ObserverVehicle`: kind, windows, noise, headlights), the decor's `vehicle` kind and its models' metadata
  (the van's driver's eye, its mirror glass).
- **Decor kinds**: the vocabulary of what stands round an observer (building, tree, streetlight, bridge, wire, road sign, crop…),
  which UFO@home's `DecorKind` holds today and the model catalogue (`public/models/index.json`) describes.
- Perhaps **Instrument** (eye, phone, camera, binoculars), which UFO@home's `Instruments` holds.

**Browser.** `@rr0/data` used to publish a single entry point that also exported its Node-only services (glob, fs), so a browser
bundle could not import even its types, and UFO@home kept structural copies (`engine/model/People.ts`, converted at the edge in
`engine/interop/rr0Data.ts`). Since `@rr0/data` 7c5e097, its `browser` export condition resolves `import { People } from "@rr0/data"`
in a web application to the model alone (`dist/browser.js`), Node still to everything, with the same import; tree shaking keeps only
what is used. facts, and UFO@home, can depend on it directly once it is published. `@rr0/place` needs the same before its values (not
only its types) are used in a browser.

## An event in a file

An event is an `RR0EventJson` with what it is about and its parameters:

```json
{ "type": "event", "eventType": "drive", "who": "observer", "t": 0, "until": 46200,
  "params": {
    "speedKmh": { "value": 106, "basis": "derived", "rationale": "GEIPAN reconstitution's speed, its 1.3 factor taken out (CR p.51)" },
    "along": "RN2-northeast"
  } }
```

- `who` names an actor of the recording: `observer`, or the id of a decor object, a body, a person of the case (a `PeopleJson` id).
- `t` and `until` are times in the recording (ms from its start), as every track of UFO@home counts; `time` (EDTF) keeps its
  meaning of a calendar time, for biographies and for case events.
- `params` are values like any others: bare, or with their provenance.
- `said` (optional): the words of the account the event is read from, and where (`{ text, source, pages }`), so that a reader can
  check the event against the testimony.

Silly's observer, as events (simplified):

| t (s) | event | parameters | basis |
|---|---|---|---|
| 0 | `drive` | 106 km/h, along the RN2 | derived (GEIPAN reconstitution) |
| 8 to 85 | `slowDown` | to under 50 km/h before the bridge | stated (CR p.8) |
| 0 | `lookAhead` | keep the phenomenon within 25° | assumed |
| 66 to 94 | `glance` | at the phenomenon, 1.25 s every 3.75 s | assumed (order stated, CR p.9) |
| 94 | `lean` | towards the left mirror, 5 s | stated ("se baisser", CR p.9) |
| 94 | `watch` | the left mirror, with glances | stated (CR p.9) |

## Working the values out (expansion)

When a recording is read, each event is **expanded** by the expander of its `eventType` into samples of the channels it acts on:

- **channels**: the place (lat, lng, height), the look (heading, pitch, roll), the eye's place in a vehicle (the lean), a decor
  object's placement, its lights, a body's lights…;
- **context**: what an expander may read besides its parameters: the route a `drive` follows (the roads the recording already
  carries), a target's place at each instant (the phenomenon, a mirror of the vehicle), the state the previous event left;
- **laws**: the shared motion of a person and of a machine (UFO@home's HumanMotion, Stance, Gait, VehicleDrive), which every expander
  goes through and none restates.

Composition, from strongest to weakest:

1. **raw values** the file states (keyframes, as today): they win where they are, so that every recording written so far reads as it
   did, and an author can still pin one instant;
2. **events**: on each channel, the latest event that acts on it at that instant;
3. **defaults**: what a person does when nothing is said: stands, or keeps going as they were; looks ahead along their motion.

Expansion is deterministic (same file, same values: a seeded randomness where an expander needs any), so a frozen recording stays
frozen, and a file can be **exported expanded** (raw keyframes only) for a reader that predates an event kind.

The motion code moves out of the recording into the expanders: Silly's `add_van.py` (gaze schedule, minimum-jerk then settling
turns, keep-in-view, lean, shoulder twist, van placed round the eye) is the first draft of `drive`, `lookAhead`, `glance`, `lean`
and `watch`.

## Text (the first version's rendering)

Each `eventType` also has messages in each language, as the first version had: "T1 jette un coup d'œil au phénomène", "il ralentit
à moins de 50 km/h". They give the recording's description, the labels of the timeline and its milestones, and on rr0.org the
sentences of a biography. Reading events out of a free description (UFO@home's narrative drafting) is the other direction, and out of
scope here.

## The editor

A lane of events per actor on the timeline, beside the raw keyframes that remain (shown as such). An event is added from a list of
the kinds that act on that actor, its parameters edited in the forms UFO@home already has (ParameterForm, with provenance as in
WitnessErrorView and rr0-input-position). The chips show the expanded values with the event's provenance (the speed chip: "106 km/h,
derived").

## Where the code lives

- **`@rr0/facts`** (this package, rewritten): the vocabulary. Event kinds, the schema of their parameters, their validation, their
  text rendering and messages. Pure, browser-safe, depending on `@rr0/data` (its browser entry).
- **UFO@home's engine**: the expanders, which need its tracks, its scene's routes and its motion laws. Registered by `eventType`.
- **rr0.org (cms)**: the text rendering of the biographical kinds (`birth`, `death`, `book`… which `@rr0/data`'s `RR0EventType`
  already lists), through facts.

Biographical events and observation events are the same thing at two scales: a birth in a life, a glance in a minute.

## Compatibility

The recording format gets a version (UFO@home's `version` field, see its format-version note): a file with `events` needs a reader
that knows them; an older reader can be given the expanded export. Raw keyframes never stop being valid.

## First step

Steps 1 to 3 done on 2026-11-03 (UFO@home, `src/engine/events`, Silly-le-Long's `events_silly.py`): the expansion gives add_van.py's 2107
poses within 7 mm, 0.03 degree of heading and 0.1 of pitch, and the van within 1.1 cm. What the step taught: the phenomenon's direction is
the place the observer stated (its shapes' middle is off by up to 2 degrees, its lights not being symmetric), its height its largest shape's
(its body, not its lights).

1. `@rr0/data`'s browser entry: done (7c5e097), published in 0.3.53.
2. In UFO@home, the expanders of `drive`, `slowDown`, `lookAhead`, `glance`, `lean`, `watch`, and the composition with raw values.
3. Silly-le-Long rewritten as events, both speed hypotheses differing by one parameter, its output compared with today's 2107
   keyframes (the same within a few centimetres and a few tenths of a degree).
4. Then facts' vocabulary and text rendering extracted from what step 2 proved, rather than designed ahead of it.

## Open questions

- Event times: always relative to the recording (`t`), or also anchored to other events ("until the bridge", "2 s after B")? Anchors
  would let an event follow when another moves.
- A `drive` along a road: the road from the recording's frozen roads, or a route stated in the event?
- Granularity: where does an event stop being worth it (a single head turn written as an event, or only behaviours like `glance`
  that repeat)?
- Events of other actors: a decor vehicle that `drive`s, a body that `hover`s then `leave`s; the interpretation's bodies already have
  generative parameters (a lantern's flicker and turbulence) that are events in all but name.
