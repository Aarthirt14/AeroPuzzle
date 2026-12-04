import express from 'express';
import {createServer,getServerPort,context,redis,reddit} from '@devvit/web/server';
import {day,puzzle,verify} from './puzzle.mjs';
const app=express();app.use(express.json({limit:'32kb'}));
const route=fn=>async(req,res)=>{try{await fn(req,res);}catch(e){console.error(e);res.status(500).json({error:'Service unavailable. Try again.'});}};
const size=v=>[3,4,5].includes(Number(v))?Number(v):3;
const boardKey=(d,n)=>'daily:'+d+':'+n;
app.post('/api/start',route(async(req,res)=>{const n=size(req.body.n),d=day(),u=context.userId;if(!u)return res.status(401).json({error:'Sign in to compete.'});const id=crypto.randomUUID();await redis.set('run:'+u+':'+id,JSON.stringify({d,n,start:Date.now()}),{expiration:new Date(Date.now()+3600000)});res.json({id,d,n,board:puzzle(d,n)});}));
app.post('/api/finish',route(async(req,res)=>{const u=context.userId,{id,moves}=req.body;if(!u||typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id))return res.status(400).json({error:'Invalid run'});const key='run:'+u+':'+id;const raw=await redis.get(key);if(!raw)return res.status(400).json({error:'Run expired'});const {d,n,start}=JSON.parse(raw);const ms=Date.now()-start;if(d!==day()||!verify(d,n,moves)||ms<500)return res.status(400).json({error:'Invalid solution'});const name=await reddit.getCurrentUsername();if(!name)return res.status(401).json({error:'Sign in required'});const k=boardKey(d,n),old=await redis.zScore(k,name);if(old===undefined||old===null||ms<old)await redis.zAdd(k,{member:name,score:ms});await redis.del(key);res.json({ms});}));
app.get('/api/leaderboard',route(async(req,res)=>{res.json({rows:await redis.zRange(boardKey(day(),size(req.query.n)),0,9,{by:'rank'})});}));
app.post('/internal/menu/create',route(async(req,res)=>{const post=await reddit.submitCustomPost({title:'AeroPuzzle • Daily sliding challenge',entry:'default',textFallback:{text:'Open in Reddit to play AeroPuzzle.'}});res.json({navigateTo:post.url});}));

const rewardBadges=['Comet','Moon','Star','Aurora','Crystal','Nova','Galaxy'];
const rewardKey=()=> 'reward:v1:'+context.userId;
async function rewardState(){const entries=await redis.hGetAll(rewardKey());const items=Object.entries(entries||{}).sort(([a],[b])=>b.localeCompare(a)).map(([date,badge])=>({date,badge}));return {claimed:items.some(x=>x.date===day()),items};}
app.get('/api/rewards',route(async(req,res)=>{if(!context.userId)return res.status(401).json({error:'Sign in to collect rewards.'});res.json(await rewardState());}));
app.post('/api/rewards/claim',route(async(req,res)=>{if(!context.userId)return res.status(401).json({error:'Sign in to collect rewards.'});const d=day();const badge=rewardBadges[Math.floor(Date.now()/86400000)%rewardBadges.length];await redis.hSetNX(rewardKey(),d,badge);res.json(await rewardState());}));
app.post('/api/community/join',route(async(req,res)=>{if(!context.userId)return res.status(401).json({error:'Sign in to join.'});try{await reddit.subscribeToCurrentSubreddit();res.json({ok:true});}catch(e){console.error('Subscribe failed',e);res.status(403).json({error:'In-app joining is not available or was declined.'});}}));

createServer(app).listen(getServerPort());
