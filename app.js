// ===== MODULE PATTERN =====
const VehicleModule = (() => {
  let speed = 0;
  let engineOn = false;

  return {
    startEngine() {
      engineOn = true;
      return 'Engine started';
    },
    stopEngine() {
      engineOn = false;
      speed = 0;
      return 'Engine stopped';
    },
    accelerate() {
      if (engineOn && speed < 180) speed += 10;
      return speed;
    },
    brake() {
      if (engineOn && speed > 0) speed -= 10;
      return speed;
    },
    getStatus() {
      return { engineOn, speed };
    }
  };
})();

// ===== FACTORY PATTERN =====
function createButton(id, handler) {
  const btn = document.getElementById(id);
  btn.addEventListener('click', handler);
  return btn;
}

// ===== OBSERVER PATTERN =====
const DashboardObserver = (() => {
  const subscribers = [];

  function subscribe(fn) {
    subscribers.push(fn);
  }

  function notify(data) {
    subscribers.forEach(fn => fn(data));
  }

  return { subscribe, notify };
})();

// ===== APP INITIALIZATION =====
const engineStatus = document.getElementById('engineStatus');
const speedDisplay = document.getElementById('speed');
const needle = document.getElementById('needle');

DashboardObserver.subscribe(({ engineOn, speed }) => {
  engineStatus.textContent = engineOn ? 'ON' : 'OFF';
  engineStatus.style.color = engineOn ? '#00ff80' : '#ff3b3b';
  speedDisplay.textContent = speed;

  // Animate needle (0–180 km/h → -90 to +90 degrees)
  const rotation = -90 + (speed / 180) * 180;
  needle.style.transform = `rotate(${rotation}deg)`;
});

// Bind buttons using Factory
createButton('startBtn', () => {
  VehicleModule.startEngine();
  DashboardObserver.notify(VehicleModule.getStatus());
});

createButton('stopBtn', () => {
  VehicleModule.stopEngine();
  DashboardObserver.notify(VehicleModule.getStatus());
});

createButton('accelerateBtn', () => {
  VehicleModule.accelerate();
  DashboardObserver.notify(VehicleModule.getStatus());
});

createButton('brakeBtn', () => {
  VehicleModule.brake();
  DashboardObserver.notify(VehicleModule.getStatus());
});
