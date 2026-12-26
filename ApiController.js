class ApiController {
    constructor(httpClient) {
        this.httpClient = httpClient;
    }

    get(url) {
        return this.httpClient.get(url);
    }
}

export default ApiController;