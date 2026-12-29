import {CountriesMessage} from "./country/CountriesMessage.js"


export interface PlaceMessages {
  country: CountriesMessage
}


export interface WithPlaceMessages {
  place: PlaceMessages
}
