class Control {
  constructor(model) {
    this.model = model;
  }

  setView(view) {
    this.view = view;
    this.model.setUpdater(this.view.forceUpdate.bind(this.view));
    return this;
  }

  updateClock() {
    this.model.setReactState({
      current_time: new Date()
    });
  }

  startClock() {
    clearInterval(this.timer);
    this.updateClock();

    this.timer = setInterval(() => {
      this.updateClock();
    }, 1000);
  }

  stopClock() {
    clearInterval(this.timer);
  }

  setStartTime(event) {
  this.model.setReactState({
    start_time: event.target.value
  });
}

setEndTime(event) {
  this.model.setReactState({
    end_time: event.target.value
  });
}

  getTimeDifference(time) {
    if (!time) {
      return null;
    }

    let current = this.model.getReactState().current_time;
    let target = new Date(current);

    let [hours, minutes] = time.split(":");

    target.setHours(hours, minutes, 0, 0);

    return (target.getTime() - Math.floor(current.getTime() / 1000) * 1000) / 1000;
  }
  formatTime(seconds) {
  seconds = Math.abs(seconds);

  let hours = Math.floor(seconds / 3600);
  let minutes = Math.floor((seconds % 3600) / 60);
  let secs = seconds % 60;

  return hours + "h " + minutes + "m " + secs + "s";
}
}

export default Control;