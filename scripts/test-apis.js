async function testAPIs() {
  const baseUrl = "http://localhost:3000/api";
  const endpoints = [
    "/services",
    "/testimonials",
    "/trusted-clients",
    "/content?type=statistic",
    "/content?type=why-choose-us",
    "/content?type=office-location",
  ];

  console.log("Testing APIs...");
  for (const endpoint of endpoints) {
    try {
      const res = await fetch(baseUrl + endpoint);
      const data = await res.json();
      console.log(`\nGET ${endpoint}:`);
      console.log(`Status: ${res.status}`);
      console.log(`Count: ${Array.isArray(data) ? data.length : "N/A"}`);
      if (Array.isArray(data) && data.length > 0) {
        console.log(`First item keys: ${Object.keys(data[0]).join(", ")}`);
      } else if (!Array.isArray(data)) {
        console.log(`Response keys: ${Object.keys(data).join(", ")}`);
      }
    } catch (error) {
      console.log(`\nGET ${endpoint}:`);
      console.log(`Error: ${error.message}`);
    }
  }
}

testAPIs();
