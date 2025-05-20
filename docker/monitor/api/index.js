const express = require('express'),
  axios = require('axios');

const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
const PORT = 8001;
const API_URL = 'https://cicd.bssdev.cloud/post/';
const PROMETHEUS_URL = 'http://prometheus:9090/api/v1/query';

app.get('/', (rep, res) => {
  res.status(200).send({ message: "ok"});
})

app.post("/prometheus-noti", (req, res) => {
  try {
    const alerts = req.body.alerts || [];

    alerts.map(alert => {
      axios.post(
        API_URL,
        JSON.stringify({
          "project": "rdsops",
          "message": alert.annotations.description || "error",
          "status": 999,
          "link": alert.labels.server || "bsscommerce.com"
        }),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        });
      return null;
    });
    res.status(200).send({ message: "successfully" });
  } catch (error) {
    res.status(500).send({ message: error });
  }
});

app.get('/storage-check', async (req, res) => {
  try {
    const query = 'node_filesystem_avail_bytes{mountpoint="/"}';
    const response = await axios.get(PROMETHEUS_URL, {
      params: { query },
    });
    if (response.data.status === 'success' && response.data.data.result.length) {
      const availableStorage = parseFloat(response.data.data.result[0].value[1]);
      const availableStorageGB = availableStorage / (1024 ** 3);

      res.json(
        availableStorageGB.toFixed(0)
      );
    } else {
      res.status(404).json({
        error: true,
      });
    }
  } catch (error) {
    res.status(500).json(
      error
    );
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://api:${PORT}`);
});