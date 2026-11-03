const axios = require('axios');
async function test() {
  try {
    const res = await axios.post('http://localhost:3000/api/translate-batch', {
      texts: [
        "The Atomic Habits",
        "James Clear",
        "An easy and proven way to build good habits and break bad ones. Practical application: read 2 pages a day.",
        "Unknown", "Publisher", "English", "Self-help", "Improve lives", "Habits", "10 chapters", "Everyone", "1% better", "Very important"
      ]
    });
    console.log("Success! Array length: " + res.data.translations.length);
  } catch (e) {
    console.error(e.response ? e.response.data : e.message);
  }
}
test();
