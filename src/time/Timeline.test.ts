import {Timeline} from "./Timeline.js"
import {City} from "../place/City.js"
import {People} from "../people/People.js"
import {DateTime} from "./DateTime.js"
import {Army} from "../org/Army.js"
import {BirthEvent} from "./people/birth/BirthEvent.js"
import {OccupationEvent, OccupationRole} from "./people/occupation/OccupationEvent.js"
import {States} from "../place/state/States.js"
import {Gender} from "@rr0/common"


const hynek = new People(Gender.male, `Josef`, 'Hynek', `Allen`)
const chicago = new City('Chicago', States.illinois)
const birthEvent = new BirthEvent(hynek, new DateTime(new Date(1910, 4, 1)), chicago)
const usaf = new Army(Gender.neutral, 'USAF')
const occupationEvent = new OccupationEvent(hynek, OccupationRole.worker, usaf, new DateTime(new Date(1948, 3, 1)))


test('find event type', () => {
  const timeline = new Timeline([birthEvent, occupationEvent])
  const found = timeline.findOfType(BirthEvent)
  expect(found.length).toBe(1)
  expect(found.get(0)).toBe(birthEvent)
})


test('keep events sorted chronologically', () => {
  const timeline = new Timeline([occupationEvent, birthEvent])
  expect(timeline.length).toBe(2)
  expect(timeline.get(0)).toBe(birthEvent)
})


