async function test() {
  try {
    const res = await fetch('http://localhost:3000/api/translate-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
      texts: [
        "The Atomic Habits",
        "",
        "Hello"
      ]
      })
    });
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error(e);
  }
}
test();
