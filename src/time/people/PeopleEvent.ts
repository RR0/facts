import {RR0Event, RR0EventType} from "../Event.js"
import {RR0Time} from "../Time.js"
import {People} from "../../people/People.js"
import {Place} from "../../place/Place.js"


/**
 * Something that occurred about some people.
 */
export abstract class PeopleEvent extends RR0Event {

  protected constructor(type: RR0EventType, readonly who: People, when?: RR0Time, where?: Place) {
    super(type, when, where);
  }
}
