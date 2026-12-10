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
      draft_start_time: event.target.value,
      error: ""
    });
  }

  setEndTime(event) {
    this.model.setReactState({
      draft_end_time: event.target.value,
      error: ""
    });
  }

  applyExamTime() {
    let state = this.model.getReactState();

    let start = state.draft_start_time;
    let end = state.draft_end_time;

    if (!start && !end) {
      this.model.setReactState({
        error: "Please enter an exam time."
      });
      return;
    }

    if (start && end && end <= start) {
      this.model.setReactState({
        error: "Exam finish must be after exam start."
      });
      return;
    }

    this.model.setReactState({
      start_time: start,
      end_time: end,
      current_time: new Date(),
      error: ""
    });
  }

  resetExamTime() {
    this.model.setReactState({
      start_time: "",
      end_time: "",
      draft_start_time: "",
      draft_end_time: "",
      error: ""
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

    return (
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0")
    );
  }

  toggleDarkMode() {
  this.model.setReactState({
    dark_mode: !this.model.getReactState().dark_mode
  });
}

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
}

export default Control;