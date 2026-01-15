function donate() {
  const donors = JSON.parse(localStorage.getItem("donors")) || [];
  donors.push({
    name: name.value,
    email: email.value,
    amount: amount.value,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("donors", JSON.stringify(donors));
  alert("Demo Donation Successful ❤️");
}
