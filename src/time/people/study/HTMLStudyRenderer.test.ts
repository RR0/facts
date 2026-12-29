import {HTMLOrganizationRenderer, OrganizationDescriptionOptions} from "../../../org/render/HTMLOrganizationRenderer.js"
import {StudyEvent, StudyRenderOptions} from "./StudyEvent.js"
import {People} from "../../../people/People.js"
import {DateTime} from "../../DateTime.js"
import {TimeRenderFormat} from "../../Time.js"
import {HTMLStudyRenderer} from "./HTMLStudyRenderer.js"
import {BeforeTime} from "../../BeforeTime.js"
import {messages_fr} from "../../../lang/Messages_fr.js"
import {HTMLPlaceRenderer} from "../../../place/render/HTMLPlaceRenderer.js"
import {School, SchoolType} from "../../../org/School.js"
import {Countries} from "../../../place/country/Countries.js"
import {HTMLPeopleRenderer, PeopleNameFormat} from "../../../people/render/HTMLPeopleRenderer.js"
import {grammar_fr, Translation} from "@rr0/lang"
import {Gender} from "@rr0/common"


const translation = new Translation('fr', grammar_fr, messages_fr)
const peopleRenderer = new HTMLPeopleRenderer(translation)
const organizationRenderer = new HTMLOrganizationRenderer(translation, new HTMLPlaceRenderer(translation))

const hynek = new People(Gender.male)
const birthdate = new Date(1910, 4, 1)


test('renders a study for an anonymous school', () => {
  const school = new School(SchoolType.primary, undefined, undefined)
  const renderOptions: StudyRenderOptions = {
    who: PeopleNameFormat.pronoun,
    time: TimeRenderFormat.fullDate,
    verb: true,
    type: true,
    org: {
      name: {short: true, long: true},
      origin: true,
      description: OrganizationDescriptionOptions.inline,
      types: {army: {}, company: {products: true}}
    },
    role: false
  }

  const studyEvent = new StudyEvent(hynek, school, new BeforeTime(new DateTime(birthdate)), Countries.cs)

  const renderer = new HTMLStudyRenderer(translation, organizationRenderer, peopleRenderer)
  const found = studyEvent.render(renderer, renderOptions)

  expect(found).toBe("il étudie à l'école")
})


test('renders a study for a named high school', () => {
  translation.add('craneTech', 'Lycée technique Crane')
  const school = new School(SchoolType.highSchool, 'craneTech', undefined)
  const renderOptions: StudyRenderOptions = {
    who: PeopleNameFormat.pronoun,
    time: TimeRenderFormat.fullDate,
    verb: true,
    type: true,
    org: {
      name: {short: true, long: true},
      origin: true,
      description: OrganizationDescriptionOptions.inline,
      types: {army: {}, company: {products: true}}
    },
    role: false
  }

  const studyEvent = new StudyEvent(hynek, school, new BeforeTime(new DateTime(birthdate)), Countries.cs)

  const renderer = new HTMLStudyRenderer(translation, organizationRenderer, peopleRenderer)
  const found = studyEvent.render(renderer, renderOptions)

  expect(found).toBe('il étudie au Lycée technique Crane')
})

