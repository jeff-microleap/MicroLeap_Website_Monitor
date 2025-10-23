import axios from "axios";
import cron from 'node-cron';

const sites =[
    {name: "MicroLeap", url:'https://www.microleapasia.com'},
   
]

async function checkWebsite(site){
    try {
        const start = Date.now()
        const res = await axios.get(site.url);
        const ms = Date.now() - start;
        console.log(`${site.name} is UP. Status: ${res.status}. Response time: ${ms} ms`);
    } catch (err) {
        console.log(`${site.name} is DOWN. Error: ${err.message}`);
    }
}

cron.schedule("*/10 * * * * *", () => {
  console.log(`\n🕒 Running checks at ${new Date().toLocaleString()}`);
  sites.forEach(checkWebsite);
});