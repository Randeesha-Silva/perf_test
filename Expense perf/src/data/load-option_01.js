const thresholds = {
  "http_reqs{scenario:test_load}": ["rate<200"],
  "http_req_failed{scenario:test_load}": ["rate<0.01"],
  "http_req_duration{scenario:test_load}": ["p(95)<1000"],
  "http_req_waiting{scenario:test_load}": ["p(95)<800"],
};

export const loadOption = [
  {
    scenario: "const_5_rps",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "constant-arrival-rate",
          exec: "base",
          rate: 5,                // 5 requests per second
          timeUnit: "1s",
          duration: "30s",
          preAllocatedVUs: 5,
          maxVUs: 10,
        },
      },
    },
  },
  
];
