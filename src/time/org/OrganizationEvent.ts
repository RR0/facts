import {RR0Event, RR0EventType} from "../Event.js"
import {RR0Time} from "../Time.js"
import {Organization} from "../../org/Organization.js"
import {Place} from "../../place/Place.js"


/**
 * Something that occurred about some organization.
 */
export abstract class OrganizationEvent extends RR0Event {

  protected constructor(type: RR0EventType, readonly org: Organization, when?: RR0Time, where?: Place) {
    super(type, when, where);
  }
}
