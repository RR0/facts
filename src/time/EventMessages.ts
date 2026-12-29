import {BirthMessage} from "./people/birth/BirthMessage.js"
import {FoundationMessage} from "./org/foundation/FoundationMessage.js"
import {OccupationMessage} from "./people/occupation/OccupationMessage.js"
import {StudyMessage} from "./people/study/StudyMessage.js"


export interface EventMessages {
  default: string
  people: {
    born: BirthMessage
    occupation: OccupationMessage
    study: StudyMessage
  },
  org: {
    foundation: FoundationMessage
  }
}


export interface WithEventMessages {
  event: EventMessages
}
