# @rr0/facts

[![npm](https://img.shields.io/npm/v/@rr0/facts)](https://www.npmjs.com/package/@rr0/facts)

Represent biographical facts (births, studies, occupations, foundations of organizations…) as objects, and render them
as HTML sentences in English or French.

> **Status: experimental.** To represent people, organizations, places and events in a project, prefer
> [`@rr0/data`](https://www.npmjs.com/package/@rr0/data), which is maintained and holds the model that this package started,
> and [`@rr0/cms`](https://www.npmjs.com/package/@rr0/cms) to render them as HTML.
>
> A second version, where events stand for the data they imply, is described in a
> [design note](https://github.com/RR0/facts/blob/main/docs/design.md). It is not implemented yet.

## Installation

```shell
npm install @rr0/facts @rr0/lang @rr0/common
```

This is an ES module, with its TypeScript declarations included.

## Design

A fact is an `Event` about someone or some organization: a `BirthEvent`, a `StudyEvent`, an `OccupationEvent`, a
`FoundationEvent`. Events are made of business objects (`People`, `Organization`, `City`, `Country`, `DateTime`…).

A renderer (`HTMLDocRenderer` for a whole biography, or one renderer per type of object) turns them into text, using:

- a `Translation` from [`@rr0/lang`](https://www.npmjs.com/package/@rr0/lang), which holds the language, its grammar and its messages;
- options that tell what to render, and how.

## Usage

```ts
import { Gender } from "@rr0/common"
import { grammar_en, Translation } from "@rr0/lang"
import {
  BirthEvent, City, DateTime, HTMLDocRenderer, messages_en, OrganizationDescriptionOptions, People, PeopleNameFormat, States,
  TimeRenderFormat
} from "@rr0/facts"

const hynek = new People(Gender.male, "Josef", "Hynek", "Allen")
const father = new People(Gender.male, "Joseph")
const mother = new People(Gender.female, "Bertha")
hynek.events.add(new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), new City("Chicago", States.illinois), father, mother))

const who = PeopleNameFormat.full
const time = TimeRenderFormat.fullDate
const org = {
  origin: true,
  name: { short: true, long: true },
  description: OrganizationDescriptionOptions.inline,
  types: { army: {}, company: { products: true } }
}
const occupation = { who, time, org, verb: false, type: true, role: true }
const options = {
  title: { name: who.name },
  events: {
    birth: { verb: true, who, time, people: PeopleNameFormat.lastName, parent: { people: who, occupation } },
    occupation,
    foundation: {
      verb: true, who, time, organization: org,
      founders: { occupation, organization: org, people: PeopleNameFormat.lastName }
    },
    study: { who, org, time, role: false, type: false, verb: true }
  }
}

const renderer = new HTMLDocRenderer(new Translation("en", grammar_en, messages_en))
console.log(renderer.render(hynek, options))
```

displays:

```html
<h1>Josef Allen Hynek</h1><p>Hynek was born on Sunday, May 1, 1910 at Chicago (Illinois, USA), son of Joseph and Bertha.</p>
```

Use `grammar_fr` and `messages_fr` to render the same facts in French.

See [`HTMLDocRenderer.test.ts`](https://github.com/RR0/facts/blob/main/src/HTMLDocRenderer.test.ts) for a
longer example, with studies and occupations.

## License

[MIT](LICENSE)
