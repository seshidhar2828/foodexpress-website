// Dynamic greeting based on time
const hour = new Date().getHours();
const greetingEl = document.getElementById("greeting");
if(hour < 12) greetingEl.textContent = "Good Morning! Hungry?";
else if(hour < 18) greetingEl.textContent = "Good Afternoon! Ready for lunch?";
else greetingEl.textContent = "Good Evening! Dinner time?";

// Simple dynamic action
function orderNow(){
    alert("Redirecting to the order page...");
    window.location.href = "#menu";
}
