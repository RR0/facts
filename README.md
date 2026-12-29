# @rr0/facts

[![npm](https://img.shields.io/npm/v/@rr0/facts)](https://www.npmjs.com/package/@rr0/facts)

Represent biographical facts (births, studies, occupations, foundations of organizations…) as objects, and render them
as HTML sentences in English or French.

> **Status: experimental, and not usable from npm.** The published version (0.1.11) cannot be imported, neither by Node
> nor by a bundler: its modules refer to each other through paths that only its own build knows
> (`Cannot find package 'user'`).
>
> To represent people, organizations, places and events, use:
> - [`@rr0/data`](https://www.npmjs.com/package/@rr0/data), which is maintained and holds the model that this package started;
> - [`@rr0/cms`](https://www.npmjs.com/package/@rr0/cms) to render them as HTML.
>
> A second version, where events stand for the data they imply, is described in a
> [design note](https://github.com/RR0/facts/blob/main/docs/design.md). It is not implemented yet.

## Design

A fact is an `Event` about someone or some organization: a `BirthEvent`, a `StudyEvent`, an `OccupationEvent`, a
`FoundationEvent`. Events are made of business objects (`People`, `Organization`, `City`, `Country`, `DateTime`…).

A renderer (`HTMLDocRenderer` for a whole biography, or one renderer per type of object) turns them into text, using:

- a `Translation` from [`@rr0/lang`](https://www.npmjs.com/package/@rr0/lang), which holds the language, its grammar and its messages;
- options that tell what to render, and how.

For instance, these facts:

```ts
const hynek = new People(Gender.male, "Josef", "Hynek", "Allen")
const chicago = new City("Chicago", States.illinois)
const father = new People(Gender.male, "Joseph")
const mother = new People(Gender.female, "Bertha")
hynek.events.add(new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), chicago, father, mother))
```

are meant to be rendered as "Hynek was born on Sunday, May 1, 1910 at Chicago (Illinois, USA), son of Joseph and Bertha"
in English, or "Hynek naît le dimanche 1 mai 1910 à Chicago (Illinois, États-Unis), fils de Joseph et Bertha" in French.

See [`HTMLDocRenderer.test.ts`](https://github.com/RR0/facts/blob/main/src/HTMLDocRenderer.test.ts) for a complete
example, with its rendering options.

## License

[MIT](LICENSE)
