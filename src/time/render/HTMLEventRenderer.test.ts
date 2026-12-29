import {People} from "../../people/People.js"
import {City} from "../../place/City.js"
import {DateTime} from "../DateTime.js"
import {HTMLEventRenderer} from "./HTMLEventRenderer.js"
import {HTMLPeopleRenderer, PeopleNameFormat} from "../../people/render/HTMLPeopleRenderer.js"
import {HTMLTimeRenderer} from "./HTMLTimeRenderer.js"
import {HTMLPlaceRenderer} from "../../place/render/HTMLPlaceRenderer.js"
import {HTMLOrganizationRenderer} from "../../org/render/HTMLOrganizationRenderer.js"
import {messages_fr} from "../../lang/Messages_fr.js"
import {TimeRenderFormat} from "../Time.js"
import {HTMLOccupationRenderer} from "../people/occupation/HTMLOccupationRenderer.js"
import {BirthEvent, BirthEventRenderOptions, OccupationFormat} from "../people/birth/BirthEvent.js"
import {HTMLBirthEventRenderer} from "../people/birth/HTMLBirthEventRenderer.js"
import {HTMLFoundationEventRenderer} from "../org/foundation/HTMLFoundationEventRenderer.js"
import {HTMLStudyRenderer} from "../people/study/HTMLStudyRenderer.js"
import {Countries} from "../../place/country/Countries.js"
import {States} from "../../place/state/States.js"
import {grammar_fr, Translation} from "@rr0/lang"
import {Gender} from "@rr0/common"


const hynek = new People(Gender.male, 'Josef', 'Hynek', `Allen`)
const chicago = new City('Chicago', States.illinois)

const translation = new Translation('fr', grammar_fr, messages_fr)
const peopleRenderer = new HTMLPeopleRenderer(translation)
const placeRenderer = new HTMLPlaceRenderer(translation)
const timeRenderer = new HTMLTimeRenderer(translation)
const orgRenderer = new HTMLOrganizationRenderer(translation, placeRenderer)
const occupationRenderer = new HTMLOccupationRenderer(translation, orgRenderer, peopleRenderer);
const birthEventRenderer = new HTMLBirthEventRenderer(translation, peopleRenderer, timeRenderer, placeRenderer, occupationRenderer);
const foundationRenderer = new HTMLFoundationEventRenderer(translation, peopleRenderer, orgRenderer, timeRenderer, placeRenderer, occupationRenderer);
const studyRenderer = new HTMLStudyRenderer(translation, orgRenderer, peopleRenderer);
const renderer = new HTMLEventRenderer(translation, placeRenderer, timeRenderer, occupationRenderer, birthEventRenderer, foundationRenderer, studyRenderer);


test('renders anonymous parents of same nationality', () => {
  const father = new People(Gender.male);
  father.events.add(new BirthEvent(father, undefined, Countries.cs))
  const mother = new People(Gender.female);
  mother.events.add(new BirthEvent(mother, undefined, Countries.cs))
  const birthEvent: BirthEvent = new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), chicago, father, mother)
  const renderOptions: BirthEventRenderOptions = {
    verb: true,
    who: PeopleNameFormat.full,
    time: TimeRenderFormat.fullDate,
    people: PeopleNameFormat.middleAbbreviated,
    parent: {
      people: PeopleNameFormat.full,
      occupation: OccupationFormat.none
    }
  };
  const found = birthEvent.render(renderer, renderOptions)
  expect(found).toBe('Josef A. Hynek naît le dimanche 1 mai 1910 à Chicago (Illinois, États-Unis) de parents tchécoslovaques')
})


test('renders anonymous parents of different nationality', () => {
  const father = new People(Gender.male);
  father.events.add(new BirthEvent(father, undefined, Countries.cs))
  const mother = new People(Gender.female);
  mother.events.add(new BirthEvent(mother, undefined, Countries.us))
  const birthEvent: BirthEvent = new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), chicago, father, mother)
  const renderOptions: BirthEventRenderOptions = {
    verb: true,
    who: PeopleNameFormat.full,
    time: TimeRenderFormat.fullDate,
    people: PeopleNameFormat.middleAbbreviated,
    parent: {
      people: PeopleNameFormat.full,
      occupation: OccupationFormat.none
    }
  };
  const found = birthEvent.render(renderer, renderOptions)
  expect(found).toBe("Josef A. Hynek naît le dimanche 1 mai 1910 à Chicago (Illinois, États-Unis) d'un père tchécoslovaque et d'une mère américaine")
})


test('renders parents of different nationality', () => {
  const father = new People(Gender.male, 'Joseph');
  father.events.add(new BirthEvent(father, undefined, Countries.us))
  const mother = new People(Gender.female, 'Bertha');
  mother.events.add(new BirthEvent(mother, undefined, Countries.cs))
  const bornEvent: BirthEvent = new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), chicago, father, mother)
  const renderOptions: BirthEventRenderOptions = {
    verb: true,
    who: PeopleNameFormat.full,
    time: TimeRenderFormat.fullDate,
    people: PeopleNameFormat.middleAbbreviated,
    parent: {
      people: PeopleNameFormat.full,
      occupation: OccupationFormat.none
    }
  };
  const found = bornEvent.render(renderer, renderOptions)
  expect(found).toBe("Josef A. Hynek naît le dimanche 1 mai 1910 à Chicago (Illinois, États-Unis), fils de Joseph" +
    " (américain) et Bertha (tchécoslovaque)")
})


