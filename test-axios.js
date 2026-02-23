const axios = require('axios');
async function test() {
  try {
    const res = await axios.put('http://localhost:3000/api/area/2', {
      encargado: 1,
      update_by: 1,
      state: true
    });
    console.log("Success:", res.data);
  } catch (err) {
    console.log("Error:", err.response ? err.response.data : err.message);
  }
}
test();
