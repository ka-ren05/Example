AFRAME.registerComponent("water-move", {
  schema: {
    speedU: { type: "number", default: 0.01 },
    speedV: { type: "number", default: 0.008 }
  },
  tick: function (t, dt) {
    const mesh = this.el.getObject3D("mesh");
    if (!mesh) return;

    const mat = mesh.material;
    if (!mat || !mat.map) return;

    mat.map.offset.x += this.data.speedU * (dt / 1000);
    mat.map.offset.y += this.data.speedV * (dt / 1000);
    mat.map.needsUpdate = true;
  }
});
