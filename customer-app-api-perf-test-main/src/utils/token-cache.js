import { writeFileSync, existsSync, readFileSync } from "fs";
import path from "path";
import axios from "axios";
import qs from "querystring";

export const getAccessToken = (url, payload) => {
    const { data, isDataAvailable } = readToken();
    const { currentTime, access_token } = data;
    if (isDataAvailable) {
        const dif = Math.floor((Date.now() - currentTime) / (1000 * 60 * 60));
        if (dif > 23) {
            console.log(
                "Info :: Valid token is  not available. Request new token"
            );
            getToken(url, payload);
        } else {
            console.log("Info :: Valid token is available");
            return `Bearer ${access_token}`;
        }
    } else {
        console.log(
            "Info :: Initial run. token.json file is not available. Request token"
        );
        getToken(url, payload);
    }
};

const getToken = (url, payload) => {
    axios
        .post(url, qs.stringify(payload))
        .then((response) => {
            const { access_token, expires_in } = response.data;
            const currentTime = Date.now();
            const token = {
                currentTime,
                expires_in,
                access_token,
            };
            writeToken(token);
        })
        .catch((error) => console.log(error));
};

const writeToken = (token) => {
    const filePath = path.join(process.cwd(), "token.json");
    try {
        writeFileSync(filePath, JSON.stringify(token));
        console.log("Data appended to token.json successfully.");
    } catch (err) {
        console.error("Error appending to token.json :", err);
    }
};

const readToken = () => {
    const filePath = path.join(process.cwd(), "token.json");

    if (existsSync(filePath)) {
        try {
            const data = readFileSync(filePath, "utf8");
            const jsonData = JSON.parse(data);
            return {
                data: jsonData,
                isDataAvailable: true,
            };
        } catch (err) {
            console.error("Error:", err);
        }
    }
    return {
        data: {},
        isDataAvailable: false,
    };
};
