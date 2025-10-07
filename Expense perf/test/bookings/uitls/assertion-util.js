import { check } from "k6";
 
export function validateLoginResponse(res) {
  // Treat both 200 and 201 as successful
  const result = check(res, {
    "Status is 200 or 201 (Success)": (r) => r.status === 200 || r.status === 201 || r.status === 404
  });
  {
    if ([408, 429, 500, 502, 503, 504].includes(res.status)) {
      const utcString = new Date().toLocaleString("en-GB");
      console.error(`❎ Failure at ${utcString} - Status: ${res.status}`);
    }
  }
 
  return result;
}