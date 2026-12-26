// const xhr = new XMLHttpRequest();

class XMLHttpRequestClient {
    get(url) {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open("GET", url, true);
            xhr.responseType = 'json';

            xhr.onload =  () => {
                if (xhr.status >= 200 && xhr.status < 300) {
                    resolve(xhr.response);
                } else {
                    reject(new Error(`HTTP error! Status: ${xhr.status}`));
                }
            };

            xhr.onerror = () => {
                    reject(new Error('Network error!'));
            };

            xhr.send();
        });
    }
}

export default XMLHttpRequestClient;