
import * as tc from './src/utils/token-cache.js'
import "dotenv/config";


 const credentials = {
    grant_type: process.env.grant_type,
    client_id: process.env.client_id,
    client_secret: process.env.client_secret,
    audience: process.env.audience,
};
 const token_url = process.env.token_url;


tc.getAccessToken(token_url, credentials);