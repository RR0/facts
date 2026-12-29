import {RR0Event} from "../Event.js"
import {PlaceRenderer} from "../../place/Place.js"
import {TimeRenderer} from "../Time.js"
import {OccupationEvent, OccupationEventRenderer, OccupationRenderOptions} from "../people/occupation/OccupationEvent.js"
import {BirthEvent, BirthEventRenderer, BirthEventRenderOptions} from "../people/birth/BirthEvent.js"
import {WithEventMessages} from "../EventMessages.js"
import {FoundationEvent, FoundationEventRenderer, FoundationEventRenderOptions} from "../org/foundation/FoundationEvent.js"
import {StudyEvent, StudyEventRenderer, StudyRenderOptions} from "../people/study/StudyEvent.js"
import {Translation} from "@rr0/lang"
import {EventRenderer, EventRenderOptions} from "../EventRenderer.js"
import {HTML, HTMLRenderer} from "../../HTMLRenderer.js"


/**
 * Renders events as HTML.
 */
export class HTMLEventRenderer extends HTMLRenderer implements EventRenderer<HTML> {
  constructor(
    translation: Translation<WithEventMessages>,
    private placeRenderer: PlaceRenderer<HTML>,
    private timeRenderer: TimeRenderer<HTML>,
    private occupationRenderer: OccupationEventRenderer<HTML>,
    private birthEventRenderer: BirthEventRenderer<HTML>,
    private foundationRenderer: FoundationEventRenderer<HTML>,
    private studyRenderer: StudyEventRenderer<HTML>,
  ) {
    super(translation)
  }

  render(event: RR0Event, options: EventRenderOptions): HTML {
    return this.translation.translate(this.translation.messages.event.default, {
      when: event.when ? event.when.render(this.timeRenderer, options.time) : '',
      where: event.where ? event.where.render(this.placeRenderer) : '',
      type: event.type
    })
  }

  renderBirth(birth: BirthEvent, options: BirthEventRenderOptions): HTML {
    return this.birthEventRenderer.renderBirth(birth, options)
  }

  renderOccupation(event: OccupationEvent, options: OccupationRenderOptions): HTML {
    return this.occupationRenderer.renderOccupation(event, options)
  }

  renderFoundation(event: FoundationEvent, options: FoundationEventRenderOptions): HTML {
    return this.foundationRenderer.renderFoundation(event, options);
  }

  renderStudy(event: StudyEvent, options: StudyRenderOptions): HTML {
    return this.studyRenderer.renderStudy(event, options);
  }
}
