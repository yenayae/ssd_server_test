const api = "http://localhost:3000"; // Adjust to match your actual endpoint
const inputField = document.getElementById("inputField");
const submitButton = document.getElementById("submitButton");
const resultDiv = document.getElementById("result");

function callCreatePage() {
  console.log("callCreatePage called");

  const apiUrl = `${api}/pages/createPage`;
  const inputValue = "testPage";

  // Example payload structure — adjust to match your backend schema
  const payload = {
    pageId: inputValue,
    pageName: inputValue,
    parentFolder: "pages/resources/ssd_curricula/" + inputValue + "/files",
    tabs: [],
  };

  fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((data) => {
      resultDiv.innerText = JSON.stringify(data, null, 2);
    })
    .catch((error) => {
      console.error("Error:", error);
      resultDiv.innerText = "An error occurred. Please try again.";
    });
}

function callGetPage() {
  console.log("callGetPage called");
  const apiUrl = `${api}/pages/testPage`;
  const inputValue = "testPage";

  fetch(`${apiUrl}?pageId=${inputValue}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((data) => {
      resultDiv.innerText = JSON.stringify(data, null, 2);
    });
}
