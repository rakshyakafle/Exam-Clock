class Model {
  constructor() {
    this.state = {
      current_time: new Date(),
      start_time: "",
      end_time: ""
    };
  }

  getReactState() {
    return this.state;
  }

  setReactState(changes) {
    Object.assign(this.state, changes);

    if (this.tellViewToUpdate) {
      this.tellViewToUpdate();
    }

    return this.state;
  }

  setUpdater(updatingfunction) {
    this.tellViewToUpdate = updatingfunction;
  }
}

export default Model;