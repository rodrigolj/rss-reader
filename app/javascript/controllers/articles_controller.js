import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["article"]
  static values = { active: Number }

  initialize() {
    this.activeValue = 0
    this.showCurrentArticle()
  }

  nextArticle() {
    if (this.activeValue < this.articleTargets.length - 1) {
      this.activeValue++
    }
    this.showCurrentArticle()
  }

  previousArticle() {
    if (this.activeValue > 0) {
      this.activeValue--
    }
    this.showCurrentArticle()
  }

  showCurrentArticle() {
    this.articleTargets.forEach((element, index) => {
      element.hidden = index !== this.activeValue
    })
  }
}
