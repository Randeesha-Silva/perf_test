import { sleep } from "k6";
import { BASEURL } from "../../src/config/config.js";
import { get } from "../../src/utils/http.js";
import { validateLoginResponse } from '../bookings/uitls/assertion-util.js';
import { getTestOption } from '../../src/data/options.js';
import {departureIds } from '../../src/data/shared_data.js';
export const options = {
  ...getTestOption(),
};

const jsonData = JSON.parse(open("../../token.json")); // Read token.json file to get token object

// Build auth header
export function setup() {
    const { access_token } = jsonData;
    return {
        auth: {
            headers: {
                 Authorization: `Bearer ${access_token}`,
                "x-api-key": `${__ENV.X_API_KEY}`,
                "Content-Type": "application/json",
            },
        },
    };
}

export function base(data) {
    const headers = data.auth;
    const depId = departureIds[__VU % departureIds.length];
    const departuresurl = `${BASEURL}/departures/${depId}`;
    const res = get(departuresurl, headers);
      validateLoginResponse(res);
    sleep(3);
    
}

