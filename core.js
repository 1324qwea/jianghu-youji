(function(root){
const initial=()=>({task:{title:'春江花月夜 · 周年共忆',description:'收集一路同行的照片与寄语，一起写下属于我们的江湖。',deadline:'',status:'草稿'},materials:[],draft:null,archive:null,log:[]});
function act(s,role,type,p={}){s=JSON.parse(JSON.stringify(s));const admin=()=>{if(role!=='帮主')throw Error('此操作需要帮主身份')};const invalidate=()=>{s.draft=null;s.archive=null};
if(type==='save'){admin();if(s.task.status!=='草稿')throw Error('仅草稿可修改');if(!p.title?.trim()||!p.description?.trim())throw Error('请填写任务名称与说明');s.task={...s.task,...p};}
else if(type==='publish'){admin();if(s.task.status!=='草稿')throw Error('任务已经发布');if(!s.task.title.trim()||!s.task.description.trim())throw Error('请先填写任务');if(s.task.deadline&&new Date(s.task.deadline)<=new Date())throw Error('截止时间必须在未来');s.task.status='征集中';}
else if(type==='submit'){if(s.task.status!=='征集中'||(s.task.deadline&&Date.now()>=new Date(s.task.deadline).getTime()))throw Error('征集已结束');if(!p.name?.trim()||(!p.text?.trim()&&!p.image))throw Error('昵称必填，寄语和图片至少填写一项');if(!p.consent)throw Error('请先确认素材使用授权');s.materials.push({...p,id:'M'+Date.now()+Math.random().toString(36).slice(2,5),owner:role,status:'待审核'});invalidate();}
else if(type==='review'){admin();const m=s.materials.find(m=>m.id===p.id);if(!m||m.status==='已撤回')throw Error('素材不可审核');if(!['通过','驳回'].includes(p.status))throw Error('无效审核状态');m.status=p.status;invalidate();}
else if(type==='withdraw'){const m=s.materials.find(m=>m.id===p.id);if(!m||m.owner!==role)throw Error('只能撤回自己的投稿');m.status='已撤回';m.consent=false;invalidate();}
else if(type==='close'){admin();if(s.task.status!=='征集中')throw Error('当前不在征集中');s.task.status='已截止';}
else if(type==='generate'){admin();if(s.task.status!=='已截止')throw Error('请先结束征集');const ms=s.materials.filter(m=>m.status==='通过'&&m.consent).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));if(!ms.length)throw Error('至少需要一条已授权且审核通过的素材');s.draft=ms.map(m=>({id:m.id,caption:m.text||'照片故事待补充，请人工确认。',duration:5,date:m.date||'时间待确认'}));s.archive=null;}
else if(type==='edit'){admin();if(!s.draft)throw Error('请先生成草稿');if(p.rows.some(r=>!r.caption.trim()||!Number.isFinite(r.duration)||r.duration<1||r.duration>60))throw Error('文案不能为空，时长需为1至60秒');s.draft=p.rows;s.archive=null;}
else if(type==='archive'){admin();if(!s.draft||!p.confirm)throw Error('请确认事实与授权后归档');s.archive={title:s.task.title,rows:s.draft,credits:[...new Set(s.draft.map(r=>{const m=s.materials.find(m=>m.id===r.id);return m.anonymous?'匿名侠客':m.name}))],time:new Date().toISOString()};}
else throw Error('未知操作');s.log.push({type,time:new Date().toISOString(),role});return s;}
const api={initial,act};if(typeof module!=='undefined')module.exports=api;root.JH=api;
})(globalThis);
