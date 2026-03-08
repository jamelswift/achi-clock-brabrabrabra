class AnalogClock {
  constructor(canvasId) {
    this.canvas = document.querySelector(canvasId);
    if (!this.canvas) {
      console.error(`Canvas element with selector "${canvasId}" not found.`);
      return;
    }

    this.ctx = this.canvas.getContext('2d');
    if (!this.ctx) {
      console.error("Canvas 2D context not supported.");
      return;
    }

    this.radius = 150;
    this.currentStyle = 0;
    this.modernColors = {
      ringOuter: "#0a0d0f",
      ringInner: "#0ea5e9",
      tickHour: "#6e0c0c",
      tickMinute: "#fc7d7d",
      numbers: "#0c0d0d",
      hourHand: "#6e0c0c",
      minuteHand: "#0284c7",
      secondHand: "#00d9ff",
      centerDot: "#00d9ff"
    };
    this.updateDimensions();

    // Start the clock
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  updateDimensions() {
    this.cX = this.canvas.width / 2;
    this.cY = this.canvas.height / 2;
  }

  animate() {
    this.clearCanvas();
    this.drawClock();
    requestAnimationFrame(this.animate);
  }

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  changeFace() {
    this.currentStyle = (this.currentStyle + 1) % 2;
  }

  setDefaultFace() {
    this.currentStyle = 0;
  }

  setAnotherFace() {
    this.currentStyle = 1;
  }

  drawClock() {
    const date = new Date();
    const hours = date.getHours() % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();

    // Smooth time values
    const smoothSeconds = seconds + milliseconds / 1000;
    const smoothMinutes = minutes + smoothSeconds / 60;
    const smoothHours = hours + smoothMinutes / 60;

    if (this.currentStyle === 0) {
      this.drawClockBackgroundClassic();
      this.drawHoursHand(smoothHours, "black");
      this.drawMinutesHand(smoothMinutes, "black");
      this.drawSecondsHand(smoothSeconds, "black");
      this.drawCenterDot("black");
      return;
    }

    this.drawClockBackgroundModern();
    this.drawClockBorder();
    this.drawNumbers();
    this.drawHoursHand(smoothHours, this.modernColors.hourHand);
    this.drawMinutesHand(smoothMinutes, this.modernColors.minuteHand);
    this.drawSecondsHand(smoothSeconds, this.modernColors.secondHand);
    this.drawCenterDot(this.modernColors.centerDot);
  }

  drawClockBackgroundClassic() {
    for (let i = 0; i < 60; i++) {
      const angle = i * (Math.PI / 30);
      const isHour = i % 5 === 0;
      const startRadius = isHour ? this.radius - 24 : this.radius - 14;
      const endRadius = this.radius - 4;

      const x1 = this.cX + Math.cos(angle) * startRadius;
      const y1 = this.cY + Math.sin(angle) * startRadius;
      const x2 = this.cX + Math.cos(angle) * endRadius;
      const y2 = this.cY + Math.sin(angle) * endRadius;

      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.strokeStyle = "black";
      this.ctx.lineWidth = isHour ? 4 : 2;
      this.ctx.lineCap = "round";
      this.ctx.stroke();
      this.ctx.closePath();
    }
  }

  drawClockBackgroundModern() {
    for (let i = 0; i < 60; i++) {
      const angle = i * (Math.PI / 30);
      const isHour = i % 5 === 0;
      const startRadius = isHour ? this.radius - 30 : this.radius - 18;
      const endRadius = this.radius - 6;

      const x1 = this.cX + Math.cos(angle) * startRadius;
      const y1 = this.cY + Math.sin(angle) * startRadius;
      const x2 = this.cX + Math.cos(angle) * endRadius;
      const y2 = this.cY + Math.sin(angle) * endRadius;

      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.strokeStyle = isHour ? this.modernColors.tickHour : this.modernColors.tickMinute;
      this.ctx.lineWidth = isHour ? 4 : 1;
      this.ctx.lineCap = "round";
      this.ctx.stroke();
      this.ctx.closePath();
    }
  }

  drawClockBorder() {
    this.ctx.beginPath();
    this.ctx.arc(this.cX, this.cY, this.radius + 10, 0, 2 * Math.PI);
    this.ctx.strokeStyle = this.modernColors.ringOuter;
    this.ctx.lineWidth = 6;
    this.ctx.stroke();
    this.ctx.closePath();

    this.ctx.beginPath();
    this.ctx.arc(this.cX, this.cY, this.radius - 12, 0, 2 * Math.PI);
    this.ctx.strokeStyle = this.modernColors.ringInner;
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
    this.ctx.closePath();
  }

  drawNumbers() {
    this.ctx.font = "bold 22px Arial";
    this.ctx.fillStyle = this.modernColors.numbers;
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";

    for (let num = 1; num <= 12; num++) {
      const angle = (num * Math.PI / 6) - (Math.PI / 2);
      const x = this.cX + Math.cos(angle) * (this.radius - 42);
      const y = this.cY + Math.sin(angle) * (this.radius - 42);
      this.ctx.fillText(String(num), x, y);
    }
  }

  drawArcAtPosition(radius, startAngle, endAngle, counterClockwise, lineWidth) {
    this.ctx.beginPath();
    this.ctx.arc(this.cX, this.cY, radius, startAngle, endAngle, counterClockwise);
    this.ctx.lineWidth = lineWidth;
    this.ctx.strokeStyle = "black";
    this.ctx.stroke();
    this.ctx.closePath();
  }

  drawCenterDot(color) {
    this.ctx.beginPath();
    this.ctx.arc(this.cX, this.cY, 6, 0, 2 * Math.PI);
    this.ctx.fillStyle = color;
    this.ctx.fill();
    this.ctx.closePath();

    if (color !== "black") {
      this.ctx.beginPath();
      this.ctx.arc(this.cX, this.cY, 6, 0, 2 * Math.PI);
      this.ctx.strokeStyle = this.modernColors.tickHour;
      this.ctx.lineWidth = 1;
      this.ctx.stroke();
      this.ctx.closePath();
    }
  }

  drawHand(rotation, length, lineWidth, color) {
    const endX = this.cX + length * Math.sin(rotation);
    const endY = this.cY - length * Math.cos(rotation);

    this.ctx.beginPath();
    this.ctx.moveTo(this.cX, this.cY);
    this.ctx.lineTo(endX, endY);
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.lineCap = "round";
    this.ctx.stroke();
    this.ctx.closePath();
  }

  drawSecondsHand(seconds, color) {
    const rotationFactor = Math.PI / 30;
    const rotation = seconds * rotationFactor;
    const handLength = 0.85 * this.radius;

    this.drawHand(rotation, handLength, 1, color);

    if (color !== "black") {
      const tailLength = 0.22 * this.radius;
      const tailRotation = rotation + Math.PI;
      this.drawHand(tailRotation, tailLength, 1, color);
    }
  }

  drawMinutesHand(minutes, color) {
    const rotationFactor = Math.PI / 30;
    const rotation = minutes * rotationFactor;
    const handLength = 0.75 * this.radius;

    this.drawHand(rotation, handLength, 4, color);
  }

  drawHoursHand(hours, color) {
    const rotationFactor = Math.PI / 6;
    const rotation = hours * rotationFactor;
    const handLength = 0.55 * this.radius;

    this.drawHand(rotation, handLength, 6, color);
  }
}

// Initialize the clock when the DOM is fully loaded
let clockInstance;

document.addEventListener('DOMContentLoaded', () => {
  clockInstance = new AnalogClock('#myClock');
});

// Global function for button
window.changeFace = function() {
  if (clockInstance) {
    clockInstance.changeFace();
  }
};

window.setDefaultFace = function() {
  if (clockInstance) {
    clockInstance.setDefaultFace();
  }
};

window.setAnotherFace = function() {
  if (clockInstance) {
    clockInstance.setAnotherFace();
  }
};
