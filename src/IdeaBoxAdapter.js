// src/IdeaBoxAdapter.js
// Adapter: gives the app the one method it wants, getSuggestion(), on top of IdeaBox.
export class IdeaBoxAdapter {
  constructor(ideaBox) {
    this.ideaBox = ideaBox;   // the Adaptee
  }

  getSuggestion() {
    const idea = this.ideaBox.pickRandomIdea();
    return `${idea.title} (${idea.minutes} min)`;
  }
}