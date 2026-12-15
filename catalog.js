// Keys are permanent. Keep each key paired with its guide item across future edits.
const itemKeys={
 ambassador:['mission','terms questions','meet contact','products list','nat barber curated cliove','prospects introduce','channel handoff'],
 accounts:['mission','lead','systems','experience order','nat barber curated cliove','lookup log review','plan','observe reflect','practice followup','shadow','team learning','events']
};
for(const role of Object.keys(itemKeys))itemKeys[role]=itemKeys[role].map(row=>row.split(' '));
globalThis.bloomKeys=itemKeys;
const pilotAPI='https://root-bloom-pilot.virtualecommerceinc.workers.dev';
