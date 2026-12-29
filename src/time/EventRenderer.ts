import {BirthEventRenderer} from "./people/birth/BirthEvent.js"
import {OccupationEventRenderer} from "./people/occupation/OccupationEvent.js"
import {FoundationEventRenderer} from "./org/foundation/FoundationEvent.js"
import {StudyEventRenderer} from "./people/study/StudyEvent.js"
import {RR0Event} from "./Event.js"
import {PeopleRenderOptions} from "../people/render/HTMLPeopleRenderer.js"
import {TimeRenderOptions} from "./Time.js"

export interface EventRenderOptions {
  who: PeopleRenderOptions
  time: TimeRenderOptions
  verb: boolean
}

export interface EventRenderer<R> extends BirthEventRenderer<R>, OccupationEventRenderer<R>, FoundationEventRenderer<R>, StudyEventRenderer<R> {
  /**
   * Render an event.
   */
  render(event: RR0Event, options: EventRenderOptions): R
}
