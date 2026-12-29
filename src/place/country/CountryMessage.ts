import {StatesMessages} from "./StateMessage.js"


export interface CountryMessage {
  name: string
  nationality: {
    male: string
    neutral: string
    female: string
  },
  state: StatesMessages
}
