const thresholds = {
  "http_reqs{scenario:test_load}": ["rate<200"],
  "http_req_failed{scenario:test_load}": ["rate<0.01"],
  "http_req_duration{scenario:test_load}": ["p(95)<1000"],
  "http_req_waiting{scenario:test_load}": ["p(95)<800"],
};

export const loadOptions = [
  {
    scenario: "const_10",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "30s", target: 10 },
            { duration: "60s", target: 10 },
            { duration: "30s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "const_100",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "30s", target: 100 },
            { duration: "60s", target: 100 },
            { duration: "30s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "const_200",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "30s", target: 200 },
            { duration: "60s", target: 200 },
            { duration: "30s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "const_500",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "30s", target: 500 },
            { duration: "60s", target: 500 },
            { duration: "30s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "const_1000",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "30s", target: 1000 },
            { duration: "60s", target: 1000 },
            { duration: "30s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "steep_200",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "10s", target: 200 },
            { duration: "60s", target: 200 },
            { duration: "10s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "steep_500",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "10s", target: 500 },
            { duration: "60s", target: 500 },
            { duration: "10s", target: 0 },
          ],
        },
      },
    },
  },
  {
    scenario: "steep_1000",
    option: {
      thresholds,
      scenarios: {
        test_load: {
          executor: "ramping-vus",
          exec: "base",
          startVUs: 0,
          stages: [
            { duration: "10s", target: 1000 },
            { duration: "60s", target: 1000 },
            { duration: "10s", target: 0 },
          ],
        },
      },
    },
  },
];
