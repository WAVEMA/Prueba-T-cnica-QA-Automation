import { decryptData } from "./decript-data";

export const logData = (base_url: string, page: any, { onResponse, onRequest }: { onResponse: (url: string, status: number) => void, onRequest: (url: string) => void }) => {
    // Request logs
    page.on('request', async request => {
        const url = request.url();
        if (url.startsWith(base_url)) {
            console.log(`➡️  [Request] ${request.method()} ${url}`);
            try {
                const postData = request.postData();
                if (postData) {
                    console.log(`🗂️  Request Body: ${postData}`);
                    const bodyJson = JSON.parse(postData);
                    if (bodyJson.data) {
                        const decryptedData = decryptData(bodyJson.data);
                        console.log(`🗂️  Decrypted Request Data: ${JSON.stringify(decryptedData)}`);
                    }
                }
            } catch (err) { }
            onRequest(url);
        }
    });

    // Response logs
    page.on('response', async response => {
        const url = response.url();
        const status = response.status();
        if (url.startsWith(base_url)) {
            try {
                console.log(`⬅️  [Response] ${status} ${url}`);
                const ct = response.headers()['content-type'] || '';
                let body = '';
                if (ct.includes('application/json')) {
                    body = await response.text();
                    console.log(`🗂️  JSON Body: ${body}`);
                    const bodyJson = JSON.parse(body);
                    if (bodyJson.response) {
                        const decryptedBody = decryptData(bodyJson.response);
                        console.log(`🗂️  Decrypted Body: ${JSON.stringify(decryptedBody)}`);
                        if (decryptedBody.message?.error?.error) {
                            console.log(`🗂️  Error: ${decryptedBody.message?.error?.error}`);
                        }
                    }
                    if (bodyJson.data) {
                        const decryptedData = decryptData(bodyJson.data);
                        console.log(`🗂️  Decrypted Data: ${JSON.stringify(decryptedData)}`);
                    }
                } else if (ct.includes('text/') || ct.includes('application/javascript')) {
                    body = await response.text();
                    console.log(`🗂️  Text Body: ${body}`);
                } else {
                    console.log(`🗂️  Content-Type not printable: ${ct}`);
                }
            } catch (err) { }
            onResponse(url, status);
        }
    });

    // page.on('console', msg => {
    //     console.log(`🖨️  [Console.${msg.type()}] ${msg.text()}`);
    // });
}