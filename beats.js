// Producers and their beats. One object per beat, separated by commas.
// Upload each MP3 preview to previews/<id>.mp3 and each cover to covers/<id>.jpg, or set the beat's file to the MP3's full address.
// prices are in KSh. Leave out lease or purchase if it is not offered.
// offer:'launch' shows the launch offer on the purchase licence. Remove it when the offer ends.
// bid:true opens the purchase licence to the highest bidder. The purchase price is the minimum bid.
// producer.pay lists how artists pay the producer, one line per method.
// Example:
// {id:'your-beat',title:'Your Beat Title',producer:{name:'Producer Name',email:'producer@example.com',pay:['M-Pesa Paybill 123456, account 000000 (Producer Name)']},prices:{lease:3000,purchase:32000},bid:true},
// The NO LIMIT BEATS previews are used here, so nothing needs re-uploading.
const PREVIEW_HOST='https://meknahat-ken.github.io/nolimit-beats/';
const GSTAR={name:'G STAR',email:'eastlawzrecords@gmail.com',pay:['M-Pesa Paybill 444174, account 00633 (G STAR)']};
const BEATS=[
{id:'ni-genje',title:'NI GENJE',producer:GSTAR,file:PREVIEW_HOST+'previews/ni-genje.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'back2it',title:'BACK2IT',producer:GSTAR,file:PREVIEW_HOST+'back2it.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'bakula',title:'BAKULA',producer:GSTAR,file:PREVIEW_HOST+'bakula.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'flow',title:'FLOW',producer:GSTAR,file:PREVIEW_HOST+'flow.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hash',title:'HASH',producer:GSTAR,file:PREVIEW_HOST+'hash.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hoo-u-r',title:'HOO U R',producer:GSTAR,file:PREVIEW_HOST+'hoo-u-r.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hood-chill-ii',title:'HOOD CHILL II',producer:GSTAR,file:PREVIEW_HOST+'hood-chill-ii.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kikit',title:'KIKIT',producer:GSTAR,file:PREVIEW_HOST+'kikit.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kn00ne-2',title:'KN00NE 2',producer:GSTAR,file:PREVIEW_HOST+'kn00ne-2.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kn00ne',title:'KN00NE',producer:GSTAR,file:PREVIEW_HOST+'kn00ne.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kontrol-e',title:'KONTROL E',producer:GSTAR,file:PREVIEW_HOST+'kontrol-e.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'laorey',title:'LAOREY',producer:GSTAR,file:PREVIEW_HOST+'laorey.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'neutralize',title:'Neutralize',producer:GSTAR,file:PREVIEW_HOST+'neutralize.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-5',title:'Project 5',producer:GSTAR,file:PREVIEW_HOST+'project-5.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-6',title:'Project 6',producer:GSTAR,file:PREVIEW_HOST+'previews/project-6.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-7-boom',title:'Project 7 BOOM',producer:GSTAR,file:PREVIEW_HOST+'previews/project-7-boom.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-10-100',title:'Project 10-100',producer:GSTAR,file:PREVIEW_HOST+'previews/project-10-100.mp3',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'rocka-fellon-ii',title:'Rocka Fellon II',producer:GSTAR,file:PREVIEW_HOST+'rocka-fellon-ii.mp3',prices:{lease:3000,purchase:5000},offer:'launch'}
];
