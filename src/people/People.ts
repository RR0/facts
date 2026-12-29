import {PeopleRenderOptions} from "./render/HTMLPeopleRenderer.js"
import {Timeline} from "../time/Timeline.js"
import {Country} from "../place/country/Country.js"
import {Gender} from "@rr0/common"


export interface PeopleRenderer<R> {

  render(people: People, options: PeopleRenderOptions): R
}


export class People {

  readonly events = new Timeline()

  constructor(readonly gender: Gender, readonly firstName?: string, readonly lastName?: string, readonly middleName?: string) {
  }

  render<R>(renderer: PeopleRenderer<R>, options: PeopleRenderOptions): R {
    return renderer.render(this, options)
  }

  get birthCountry(): Country | undefined {
    return this.events.get(0)?.where?.country
  }
}
