import {RR0Time} from "../../Time.js"
import {RR0EventType} from "../../Event.js"
import {OrganizationRenderOptions} from "../../../org/render/HTMLOrganizationRenderer.js"
import {Place} from "../../../place/Place.js"
import {OrganizationEvent} from "../OrganizationEvent.js"
import {OccupationRenderOptions} from "../../people/occupation/OccupationEvent.js"
import {Organization} from "../../../org/Organization.js"
import {People} from "../../../people/People.js"
import {PeopleRenderOptions} from "../../../people/render/HTMLPeopleRenderer.js"
import {EventRenderOptions} from "../../EventRenderer.js"


export interface FoundationParentRenderOptions {
  occupation: OccupationRenderOptions
  people: PeopleRenderOptions
  organization: OrganizationRenderOptions
}


export interface FoundationEventRenderOptions extends EventRenderOptions {
  organization: OrganizationRenderOptions
  founders: FoundationParentRenderOptions
}


/**
 * A foundation event rendering algorithm.
 */
export interface FoundationEventRenderer<R> {

  renderFoundation(event: FoundationEvent, options: FoundationEventRenderOptions): R
}


/**
 * A foundation event.
 */
export class FoundationEvent extends OrganizationEvent {

  /**
   * Creates a foundation event.
   *
   * @param org Which organization was founded.
   * @param when When it was founded.
   * @param where Where it was founded.
   * @param founders
   */
  constructor(org: Organization, when?: RR0Time, where?: Place, readonly founders?: (Organization | People)[]) {
    super(RR0EventType.foundation, org, when, where);
  }

  /**
   * Render that foundation event.
   *
   * @param renderer The rendering algorithm.
   * @param options
   */
  render<R>(renderer: FoundationEventRenderer<R>, options: FoundationEventRenderOptions): R {
    return renderer.renderFoundation(this, options)
  }
}
