

const thresholds = {
  "http_reqs{scenario:test_load}": ["rate<=80"],             
  "http_req_failed{scenario:test_load}": ["rate<0.02"], 
  "http_req_duration{scenario:test_load}": ["p(95)<1500"], 
  "http_req_waiting{scenario:test_load}": ["p(95)<1200"], 
  "checks{scenario:test_load}": ["rate>0.95"],   
};


export const stressOptions = [
  {
    scenario: "stress_80",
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
            { duration: "15s", target: 20 },
            { duration: "30s", target: 20 },
            { duration: "15s", target: 30 },
            { duration: "30s", target: 30 },
            { duration: "15s", target: 40 },
            { duration: "30s", target: 40 },
            { duration: "15s", target: 50 },
            { duration: "30s", target: 50 },
            { duration: "15s", target: 60 },
            { duration: "30s", target: 60 },
            { duration: "15s", target: 70 },
            { duration: "30s", target: 70 },
            { duration: "15s", target: 80 },
            { duration: "30s", target: 80 },
            
          ],
        },
      },
    },
  },
  
];
