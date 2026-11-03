async function test() {
  try {
    const res = await fetch('http://localhost:3000/api/translate-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
      texts: [
        "The Atomic Habits",
        "James Clear",
        "An easy and proven way to build good habits and break bad ones.",
        "Unknown", "Publisher", "English", "Self-help", "Improve lives", "Habits", "10 chapters", "Everyone", "1% better", "Very important"
      ]
      })
    });
    const data = await res.json();
    console.log("Success! Array length: " + (data.translations ? data.translations.length : data.error));
  } catch (e) {
    console.error(e);
  }
}
test();
