document.addEventListener("DOMContentLoaded", () => {
  const radios = document.querySelectorAll('input[name="unit-option"]');
  const boxes = document.querySelectorAll(".option-box");
  const details = document.querySelectorAll(".details-content");

  const update = () => {
    boxes.forEach(b => b.classList.remove("active"));
    details.forEach(d => d.classList.remove("open"));
    const checked = document.querySelector('input[name="unit-option"]:checked');
    if (!checked) return;
    const v = checked.value;
    document.querySelector(`.option-box[data-unit="${v}"]`)?.classList.add("active");
    document.querySelector(`.details-content[data-content="${v}"]`)?.classList.add("open");
  };

  radios.forEach(r => r.addEventListener("change", update));

  boxes.forEach(b => {
    b.addEventListener("click", e => {
      if (["SELECT", "OPTION", "INPUT", "LABEL"].includes(e.target.tagName)) return;
      const r = b.querySelector('input[name="unit-option"]');
      if (r && !r.checked) {
        r.checked = true;
        update();
      }
    });
  });

  update();
});
