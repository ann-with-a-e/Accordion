import {App} from "@slack/bolt";
import {config} from "dotenv";
config();
const app= new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
const mssg=[
    (user:string)=>`hai! <@${user}>!! hyd?`,
    (user:string)=>`Dear <@${user}>, I am a nigerian price who has fallen upon some difficult times. I'd greatly appreciate it if you donated be 689264929 quintillion dollars. I will double the amount. Thank you.`,
    (user:string)=>`<@${user}> are you team Peeta or team Gale?? there's o̶n̶l̶y̶ on̶e̶  no wrong answer!`,
    (user:string)=>`random question, <@${user}> if I wanted to gift someone bubble wrap, wuld I have to wrap it in gift wrap?`,
    (user:string)=>`hi <@${user}>, I'm here to deliver your amazon parcel? *sound of your parcel breaking in 5273 ways* Have a great day!`,
    (user:string)=>`-.- . . .--. / .-. . .--. .-.. -.-- .. -. --. / .-- .. - .... / .-- .- ..-. ..-. .-.. . / - --- / -.-. .-. . .- - . / -- .- -..- .. -- ..- -- / -.-. --- -. ..-. ..- ... .. --- -. <@${user}>`,
    (user:string)=>`hai! <@${user}>!! ngl ran out of ideas for welcome messages. rec me one? hint- use </recwelcome>!`,
];
let prev=-1;
function rng(userId: string): string {
    let rand: number;
    do{
        rand=Math.floor(Math.random()*mssg.length);
    }
    while (rand===prev && mssg.length>1);
    prev=rand;
    return mssg[rand](userId);
}
(async()=>{
    app.event('member_joined_channel', async({event, say})=>{
        if (event.channel === process.env.CHANNEL_ID){
            const sendmssg=rng(event.user)
            await say(sendmssg)
        }
    })
    app.command('/recwelcome',async({command,ack,respond})=>{
        await ack();
        const txt= command.text.trim();
        if (!txt||!txt.includes('{user}')) {
            await respond(
                "Include `{user}` where you'd like to ping them!! Like: `/recwelcome hiya {user}` "
            );
            return;

        }
        mssg.push((user:string)=>txt.replace(/{user}/g,`<@${user}>`));
        await respond("Okie! I've added the mssg :yay: ");
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info("Woa, this works?");
})();

