import FetchHttpClient from "./FetchHttpClient.js";
import XmlHttpRequestClient from "./XmlHttpRequestClient.js";
import ApiController from "./ApiController.js";

const BASE_URL = "https://hacker-news.firebaseio.com/v0";

async function run() {
    const fetchController= new ApiController(new FetchHttpClient());
    const topStoriesIds = await fetchController
        .get(`${BASE_URL}/topstories.json`);
    const topTenIds = topStoriesIds.slice(0, 10);
    console.log('Топ-10 новостных статей (fetch): ', topTenIds);

    const xhrController = new ApiController(new XmlHttpRequestClient());
    const storiesPromises = topTenIds.map((id) => xhrController
        .get(`${BASE_URL}/item/${id}.json`));
    const stories = await Promise.all(storiesPromises);

    console.log('Заголовки топ-10 статей (xhr):');
    stories.forEach((story, index) => {
        console.log(`${index + 1}.${story.title} (Score: ${story.score})`)
    })


    }

run().catch((error) => console.error('Response error!', error));