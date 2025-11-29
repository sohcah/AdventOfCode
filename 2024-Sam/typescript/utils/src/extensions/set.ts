Object.defineProperty(Set.prototype, "array", {
  get: function array() {
    return [...this];
  },
});
