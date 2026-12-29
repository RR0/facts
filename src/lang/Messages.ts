import {WithTimeMessages} from "../time/TimeMessages.js"
import {WithEventMessages} from "../time/EventMessages.js"
import {WithPlaceMessages} from "../place/PlaceMessages.js"
import {WithOrgMessages} from "../org/OrgMessages.js"
import {WithPeopleMessages} from "../people/PeopleMessages.js"
import {KeyValue} from "@rr0/common"


export interface Messages extends WithPeopleMessages, WithTimeMessages, WithEventMessages, WithPlaceMessages, WithOrgMessages {
  dict: KeyValue
}
