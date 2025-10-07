const thresholds = {
  "http_reqs{scenario:test_load}": ["rate<=80"],
  "http_req_failed{scenario:test_load}": ["rate<0.02"],
  "http_req_duration{scenario:test_load}": ["p(95)<1500"],
  "http_req_waiting{scenario:test_load}": ["p(95)<1200"],
  "checks{scenario:test_load}": ["rate>0.95"],
};


export const spikesOptions = [
  {
    scenario: "spikes_10",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,

          stages: [
            { duration: "15s", target: 5 },
            { duration: "15s", target: 10 },
            { duration: "30s", target: 10 },

            { duration: "2s", target: 2 },
            { duration: "2s", target: 10 },

            { duration: "30s", target: 10 },

            { duration: "2s", target: 2 },
            { duration: "2s", target: 10 },
            { duration: "30s", target: 10 },
            { duration: "30s", target: 0 },
          ]
          ,
        },
      },
    },
  },
  {
    scenario: "spikes_80",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,

          stages: [
            { duration: "15s", target: 10 },
            { duration: "30s", target: 10 },
            { duration: "2s", target: 80 },
            { duration: "2s", target: 10 },

            { duration: "30s", target: 10 },

            { duration: "2s", target: 80 },
            { duration: "2s", target: 10 },

            { duration: "30s", target: 10 },
            { duration: "30s", target: 0 },
          ]
          ,
        },
      },
    },
  },

];
