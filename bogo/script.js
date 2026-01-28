const options = document.querySelectorAll(".option");
const total = document.getElementById("total");

const prices = {
  1: "$10.00 USD",
  2: "$18.00 USD",
  3: "$24.00 USD"
};

options.forEach(option => {
  option.addEventListener("click", () => {

    // 🔹 remove active & hide all dropdowns
    options.forEach(opt => {
      opt.classList.remove("active");
      opt.querySelector("input[type='radio']").checked = false;

      const dropdown = opt.querySelector(".hidden, #options2");
      if (dropdown) dropdown.style.display = "none";
    });

    // 🔹 activate current option
    option.classList.add("active");
    option.querySelector("input[type='radio']").checked = true;

    // 🔹 update price
    const unit = option.dataset.unit;
    total.innerText = prices[unit];

    // 🔹 ONLY option 2 → show dropdown
    if (unit === "2") {
      const dropdown = option.querySelector("#options2");
      dropdown.style.display = "block";
    }
  });
});
