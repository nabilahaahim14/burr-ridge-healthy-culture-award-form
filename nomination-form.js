document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("burrRidgeNominationForm");
  const responseDiv = document.getElementById("formStatusMessage");

  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submitNominationBtn");
    submitBtn.innerText = "Submitting...";
    submitBtn.disabled = true;

    const payload = {
      nomineeName: document.getElementById("nomineeName").value,
      department: document.getElementById("department").value,
      reason: document.getElementById("reason").value,
      nominatorName: document.getElementById("nominatorName").value || "Anonymous"
    };

    try {
      // Replace with your API route or Formspree endpoint URL
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        responseDiv.className = "status-success";
        responseDiv.innerHTML = "<strong>Thank you!</strong> Your nomination has been submitted to the Department Head.";
        form.reset();
      } else {
        throw new Error("Network response was not ok");
      }
    } catch (err) {
      responseDiv.className = "status-error";
      responseDiv.innerHTML = "An error occurred while submitting. Please try again or contact support.";
    } finally {
      submitBtn.innerText = "Submit Nomination";
      submitBtn.disabled = false;
    }
  });
});
